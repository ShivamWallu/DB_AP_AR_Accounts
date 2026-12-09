import json
import threading
from datetime import datetime, date, timedelta
from typing import Dict, Any, List, Tuple, Optional
from urllib.parse import unquote

import requests
from sqlalchemy.orm import Session

from app.config import (
    TCS_ION_BASE_URL,
    TCS_ION_SERVICE_KEY,
    TCS_ION_USER_TOKEN,
    TCS_ION_DAYBOOK_API_KEY,
    TCS_ION_AP_API_KEY,
    TCS_ION_AR_API_KEY,
    TCS_ION_DEFAULT_ACC_SITE_ID,
    TCS_ION_DEFAULT_TRAN_SITE_ID,
    TCS_ION_TIMEOUT_SECONDS,
    TCS_ION_MAX_DAYS_PER_SYNC,
)
from app.excel_parser import (
    DAYBOOK_COLUMNS_44,
    parse_date_only,
    compute_validation_status,
    compute_hash,
    format_cell_value,
)
from app.models import (
    ImportBatch,
    DayBookRecord,
    APRecord,
    ARRecord,
    ApiSyncLog,
    User,
)
from app.services.audit_service import log_activity
from app.services.upload_service import generate_next_batch_code

# Global lock to prevent concurrent duplicate requests to TCS iON DB
_tcs_sync_lock = threading.Lock()

# Explicit mapping for Day Book API keys that do not match simple underscore->space
DAYBOOK_API_KEY_OVERRIDES = {
    "inter_unit_y_/_n": "Inter Unit Y / N",
    "source_/_target": "Source / Target",
    "discount_in_foreign_currency_gstamount": "Discount in Foreign Currency",
    "discount_in_domestic_currency_gstamount": "Discount in Domestic Currency",
}

_DAYBOOK_COL_LOOKUP = {col.lower(): col for col in DAYBOOK_COLUMNS_44}


def _clean_param(val: str) -> str:
    """Decode percent-encoded Postman tokens once so requests.post does not double-encode them."""
    if not val:
        return ""
    stripped = val.strip()
    return unquote(stripped) if "%" in stripped else stripped


def _clean_value(val: Any) -> Any:
    """Normalize API JSON values to match Excel parser output (clean floats, empty strings -> None)."""
    if val is None:
        return None
    if isinstance(val, bool):
        return str(val)
    if isinstance(val, int):
        return val
    if isinstance(val, float):
        if val.is_integer():
            return int(val)
        return round(val, 4)
    s = str(val).strip()
    if not s or s.lower() in ("nan", "none", "null"):
        return None
    return s


def _to_float(val: Any) -> Optional[float]:
    cleaned = _clean_value(val)
    if cleaned is None:
        return None
    try:
        return float(cleaned)
    except (ValueError, TypeError):
        return None


def _normalize_date_str(val: Any) -> Optional[str]:
    """Convert API date strings (e.g. '20-10-2026' or '01/11/2026') to standardized DD/MM/YYYY."""
    cleaned = _clean_value(val)
    if cleaned is None:
        return None
    parsed = parse_date_only(cleaned)
    if parsed:
        return parsed.strftime("%d/%m/%Y")
    return str(cleaned)


def _expand_date_range(from_date: date, to_date: date) -> List[date]:
    days = []
    cur = from_date
    while cur <= to_date:
        days.append(cur)
        cur += timedelta(days=1)
    return days


def group_contiguous_dates(dates: List[date]) -> List[Tuple[date, date]]:
    """Group sorted dates into minimal contiguous (start, end) ranges to minimize TCS API calls."""
    if not dates:
        return []
    sorted_dates = sorted(set(dates))
    ranges: List[Tuple[date, date]] = []
    start = sorted_dates[0]
    end = sorted_dates[0]
    for d in sorted_dates[1:]:
        if d == end + timedelta(days=1):
            end = d
        else:
            ranges.append((start, end))
            start = d
            end = d
    ranges.append((start, end))
    return ranges


def check_sync_plan(
    db: Session,
    from_date: date,
    to_date: date,
    acc_site_id: str = TCS_ION_DEFAULT_ACC_SITE_ID,
    tran_site_id: str = TCS_ION_DEFAULT_TRAN_SITE_ID,
    force_resync: bool = False,
    datasets_filter: Optional[List[str]] = None,
    recheck_empty: bool = False,
) -> Dict[str, Any]:
    """
    Inspect local api_sync_logs to determine which dates are already cached in our DB
    and which minimal date ranges actually need to be fetched from TCS iON.
    Makes ZERO network calls to TCS.
    """
    if from_date > to_date:
        raise ValueError("from_date cannot be after to_date")
    if to_date > date.today():
        raise ValueError("Future dates cannot be synced from TCS iON.")

    all_days = _expand_date_range(from_date, to_date)
    if len(all_days) > TCS_ION_MAX_DAYS_PER_SYNC:
        raise ValueError(
            f"Date range too large ({len(all_days)} days). Maximum {TCS_ION_MAX_DAYS_PER_SYNC} days allowed per sync to protect TCS database."
        )

    day_strs = [d.strftime("%Y-%m-%d") for d in all_days]
    all_datasets = ["Day Book", "AP", "AR"]
    datasets = [ds for ds in all_datasets if not datasets_filter or ds in datasets_filter]

    existing_logs = (
        db.query(ApiSyncLog)
        .filter(
            ApiSyncLog.sync_date.in_(day_strs),
            ApiSyncLog.acc_site_id == str(acc_site_id),
            ApiSyncLog.tran_site_id == str(tran_site_id),
            ApiSyncLog.status == "Success",
        )
        .all()
    )
    table_counts = {
        "Day Book": db.query(DayBookRecord.id).limit(1).count(),
        "AP": db.query(APRecord.id).limit(1).count(),
        "AR": db.query(ARRecord.id).limit(1).count(),
    }
    synced_map: Dict[str, set] = {ds: set() for ds in all_datasets}
    for log in existing_logs:
        if log.dataset_type in synced_map:
            # If recheck_empty=True and previous sync logged 0 rows, allow re-checking TCS API
            if recheck_empty and (log.records_fetched or 0) == 0:
                continue
            # If log says records were fetched but local table is empty, force re-sync
            if (log.records_fetched or 0) > 0 and table_counts.get(log.dataset_type, 0) == 0:
                continue
            synced_map[log.dataset_type].add(log.sync_date)

    plan_by_dataset = {
        ds: {"already_synced_dates": [], "pending_dates": [], "fetch_ranges": []}
        for ds in all_datasets
    }
    total_api_calls_needed = 0
    for ds in datasets:
        if force_resync:
            pending = list(all_days)
            already_synced = []
        else:
            already_synced = [d.strftime("%Y-%m-%d") for d in all_days if d.strftime("%Y-%m-%d") in synced_map[ds]]
            pending = [d for d in all_days if d.strftime("%Y-%m-%d") not in synced_map[ds]]

        ranges = group_contiguous_dates(pending)
        total_api_calls_needed += len(ranges)
        plan_by_dataset[ds] = {
            "already_synced_dates": already_synced,
            "pending_dates": [d.strftime("%Y-%m-%d") for d in pending],
            "fetch_ranges": [
                {"from_date": r[0].strftime("%Y-%m-%d"), "to_date": r[1].strftime("%Y-%m-%d")}
                for r in ranges
            ],
        }

    return {
        "from_date": from_date.strftime("%Y-%m-%d"),
        "to_date": to_date.strftime("%Y-%m-%d"),
        "total_days": len(all_days),
        "acc_site_id": str(acc_site_id),
        "tran_site_id": str(tran_site_id),
        "force_resync": force_resync,
        "total_api_calls_needed": total_api_calls_needed,
        "all_already_synced": total_api_calls_needed == 0,
        "datasets": plan_by_dataset,
    }


def _extract_rows(payload: Any, dataset_type: str) -> List[Dict[str, Any]]:
    """Extract list of record dicts from TCS iON API response wrappers."""
    if payload is None:
        return []
    if isinstance(payload, dict):
        if dataset_type == "Day Book" and isinstance(payload.get("day_book"), list):
            return payload["day_book"]
        for key in ("day_book", "data", "records", "rows", "result"):
            if isinstance(payload.get(key), list):
                return payload[key]
        return []
    if isinstance(payload, list):
        if len(payload) == 0:
            return []
        first = payload[0]
        if isinstance(first, dict) and dataset_type == "Day Book" and "day_book" in first:
            rows: List[Dict[str, Any]] = []
            for item in payload:
                if isinstance(item, dict) and isinstance(item.get("day_book"), list):
                    rows.extend(item["day_book"])
            return rows
        return [item for item in payload if isinstance(item, dict)]
    return []


def normalize_daybook_api_rows(api_rows: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Normalize Day Book API JSON rows into the exact 44-column Excel schema + DayBookRecord dict."""
    records: List[Dict[str, Any]] = []
    for row in api_rows:
        raw_row: Dict[str, Any] = {}
        extra_fields: Dict[str, Any] = {}

        for k, v in row.items():
            k_clean = str(k).strip()
            k_lower = k_clean.lower()
            if k_lower in DAYBOOK_API_KEY_OVERRIDES:
                target_key = DAYBOOK_API_KEY_OVERRIDES[k_lower]
            else:
                space_key = k_clean.replace("_", " ")
                target_key = _DAYBOOK_COL_LOOKUP.get(space_key.lower(), space_key)

            cleaned_val = _clean_value(v)
            if target_key in _DAYBOOK_COL_LOOKUP.values():
                raw_row[target_key] = cleaned_val
            else:
                extra_fields[target_key] = cleaned_val

        # Ensure all 44 columns exist in canonical order
        ordered_raw: Dict[str, Any] = {}
        for col in DAYBOOK_COLUMNS_44:
            ordered_raw[col] = raw_row.get(col)
        for ek, ev in extra_fields.items():
            ordered_raw[ek] = ev

        v_no = ordered_raw.get("Voucher Number")
        if not v_no or str(v_no).strip().lower() == "total":
            continue

        # Standardize dates to DD/MM/YYYY
        raw_v_date = ordered_raw.get("Voucher Date")
        raw_c_date = ordered_raw.get("Created Date")
        raw_a_date = ordered_raw.get("Approved Date")
        val_status = compute_validation_status(raw_v_date, raw_c_date, raw_a_date)

        for dt_col in ("Voucher Date", "Created Date", "Approved Date"):
            if ordered_raw.get(dt_col):
                ordered_raw[dt_col] = _normalize_date_str(ordered_raw[dt_col])

        vtype_val = ordered_raw.get("Voucher Type")
        if vtype_val and str(vtype_val).strip().lower() in ("salesreturn", "sales return"):
            vtype_val = "Sales Return"
            ordered_raw["Voucher Type"] = vtype_val

        # Compute hash over the 44 canonical columns so it matches Excel deduplication
        canonical_44 = {col: ordered_raw.get(col) for col in DAYBOOK_COLUMNS_44}

        records.append({
            "transaction_site": str(ordered_raw["Transaction Site"]) if ordered_raw.get("Transaction Site") else None,
            "voucher_number": str(v_no),
            "voucher_date": str(ordered_raw["Voucher Date"]) if ordered_raw.get("Voucher Date") else None,
            "voucher_type": str(vtype_val) if vtype_val else None,
            "voucher_status": str(ordered_raw["Voucher Status"]) if ordered_raw.get("Voucher Status") else None,
            "party_code": str(ordered_raw["Party Code"]) if ordered_raw.get("Party Code") else None,
            "party_description": str(ordered_raw["Party Description"]) if ordered_raw.get("Party Description") else None,
            "account_description": str(ordered_raw["Account Description"]) if ordered_raw.get("Account Description") else None,
            "narration": str(ordered_raw["Narration"]) if ordered_raw.get("Narration") else None,
            "created_by": str(ordered_raw["Created By"]) if ordered_raw.get("Created By") else None,
            "approved_by": str(ordered_raw["Approved By"]) if ordered_raw.get("Approved By") else None,
            "created_date_raw": str(ordered_raw["Created Date"]) if ordered_raw.get("Created Date") else None,
            "approved_date_raw": str(ordered_raw["Approved Date"]) if ordered_raw.get("Approved Date") else None,
            "validation_status": val_status,
            "raw_data_json": json.dumps(ordered_raw, default=str),
            "row_hash": compute_hash(canonical_44),
        })
    return records


def normalize_ap_api_rows(api_rows: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Normalize AP API JSON rows (stripping trailing spaces on keys) into APRecord dicts."""
    records: List[Dict[str, Any]] = []
    for row in api_rows:
        raw_row = {str(k).strip(): _clean_value(v) for k, v in row.items()}
        v_no = raw_row.get("Voucher Number")
        if not v_no or str(v_no).strip().lower() == "total":
            continue

        vtype_val = raw_row.get("Voucher Type")
        if vtype_val and str(vtype_val).strip().lower() in ("salesreturn", "sales return"):
            vtype_val = "Sales Return"
            raw_row["Voucher Type"] = vtype_val

        for dt_col in ("Voucher Date", "Invoice Date", "Due Date"):
            if raw_row.get(dt_col):
                raw_row[dt_col] = _normalize_date_str(raw_row[dt_col])

        records.append({
            "accounting_site_code": str(raw_row["Accounting Site Code"]) if raw_row.get("Accounting Site Code") else None,
            "voucher_number": str(v_no),
            "voucher_type": str(vtype_val) if vtype_val else None,
            "voucher_sub_type": str(raw_row["Voucher Sub Type"]) if raw_row.get("Voucher Sub Type") else None,
            "party_code": str(raw_row["Party Code"]) if raw_row.get("Party Code") else None,
            "party_description": str(raw_row["Party Description"]) if raw_row.get("Party Description") else None,
            "party_gst_tin": str(raw_row["Party GST TIN"]) if raw_row.get("Party GST TIN") else None,
            "invoice_number": str(raw_row["Invoice Number"]) if raw_row.get("Invoice Number") else None,
            "invoice_date": str(raw_row["Invoice Date"]) if raw_row.get("Invoice Date") else None,
            "due_date": str(raw_row["Due Date"]) if raw_row.get("Due Date") else None,
            "item_service_description": str(raw_row["Item/Service Description"]) if raw_row.get("Item/Service Description") else None,
            "item_service_expense_account_desc": str(raw_row["Item/Service Expense Account Description"]) if raw_row.get("Item/Service Expense Account Description") else None,
            "booked_item_quantity": _to_float(raw_row.get("Booked Item Quantity")),
            "item_service_rate": _to_float(raw_row.get("Item/Service Rate")),
            "item_service_detail_amount": _to_float(raw_row.get("Item/Service Detail Amount")),
            "total_tax_amount": _to_float(raw_row.get("Total Tax Amount")),
            "total_voucher_amount": _to_float(raw_row.get("Total Voucher Amount")),
            "total_tds": _to_float(raw_row.get("Total TDS")),
            "header_narration": str(raw_row["Header Narration"]) if raw_row.get("Header Narration") else None,
            "detail_narration": str(raw_row["Detail Narration"]) if raw_row.get("Detail Narration") else None,
            "raw_data_json": json.dumps(raw_row, default=str),
            "row_hash": compute_hash(raw_row),
        })
    return records


def normalize_ar_api_rows(api_rows: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Normalize AR API JSON rows (stripping trailing spaces & float artifacts) into ARRecord dicts."""
    records: List[Dict[str, Any]] = []
    for row in api_rows:
        raw_row = {str(k).strip(): _clean_value(v) for k, v in row.items()}
        v_no = raw_row.get("Voucher Number")
        if not v_no or str(v_no).strip().lower() == "total":
            continue

        vtype_val = raw_row.get("Voucher Type")
        if vtype_val and str(vtype_val).strip().lower() in ("salesreturn", "sales return"):
            vtype_val = "Sales Return"
            raw_row["Voucher Type"] = vtype_val

        if raw_row.get("Voucher Date"):
            raw_row["Voucher Date"] = _normalize_date_str(raw_row["Voucher Date"])

        records.append({
            "accounting_site_code": str(raw_row["Accounting Site Code"]) if raw_row.get("Accounting Site Code") else None,
            "voucher_number": str(v_no),
            "voucher_type": str(vtype_val) if vtype_val else None,
            "voucher_sub_type": str(raw_row["Voucher Sub Type"]) if raw_row.get("Voucher Sub Type") else None,
            "item_service_description": str(raw_row["Item/Service Description"]) if raw_row.get("Item/Service Description") else None,
            "item_quantity": _to_float(raw_row.get("Item Qty")),
            "item_service_rate": _to_float(raw_row.get("Item/Service Rate")),
            "item_service_amount": _to_float(raw_row.get("Item/Service Amount")),
            "item_service_charges": _to_float(raw_row.get("Item/Service Charges")),
            "item_amount_net_off_discount": _to_float(raw_row.get("Item Amount Net Off Discount")),
            "item_service_taxes": _to_float(raw_row.get("Item/Service Taxes")),
            "net_amount": _to_float(raw_row.get("Net Amount")),
            "total_cgst": _to_float(raw_row.get("Total CGST")),
            "total_sgst": _to_float(raw_row.get("Total SGST")),
            "total_igst": _to_float(raw_row.get("Total IGST")),
            "narration_remarks": str(raw_row["Narration/Remarks"]) if raw_row.get("Narration/Remarks") else None,
            "raw_data_json": json.dumps(raw_row, default=str),
            "row_hash": compute_hash(raw_row),
        })
    return records


def _fetch_tcs_endpoint(
    dataset_type: str,
    from_date: date,
    to_date: date,
    acc_site_id: str,
    tran_site_id: str,
) -> List[Dict[str, Any]]:
    """Execute POST request to TCS iON WebService for a single dataset and date range."""
    api_key_map = {
        "Day Book": TCS_ION_DAYBOOK_API_KEY,
        "AP": TCS_ION_AP_API_KEY,
        "AR": TCS_ION_AR_API_KEY,
    }
    api_key = _clean_param(api_key_map.get(dataset_type, ""))
    service_key = _clean_param(TCS_ION_SERVICE_KEY)
    user_token = _clean_param(TCS_ION_USER_TOKEN)

    if not api_key or not service_key or not user_token:
        raise ValueError(
            f"TCS iON API credentials for '{dataset_type}' are not configured in .env "
            f"(TCS_ION_SERVICE_KEY, TCS_ION_USER_TOKEN, TCS_ION_*_API_KEY)."
        )

    params: Dict[str, str] = {
        "isContentBody": "1",
        "apiKey": api_key,
        "servicekey": service_key,
        "u": user_token,
        "accSiteId": str(acc_site_id),
    }

    if dataset_type == "Day Book":
        params["tranSiteID"] = str(tran_site_id)
        params["fromDateBinding"] = from_date.strftime("%Y-%m-%d")
        params["toDateBinding"] = to_date.strftime("%Y-%m-%d")
    else:
        params["tranSiteId"] = str(tran_site_id)
        params["callReport"] = "detail"
        params["fromDate"] = from_date.strftime("%Y-%m-%d")
        params["toDate"] = to_date.strftime("%Y-%m-%d")

    resp = requests.post(
        TCS_ION_BASE_URL,
        params=params,
        timeout=TCS_ION_TIMEOUT_SECONDS,
    )
    resp.raise_for_status()
    body_text = (resp.text or "").lstrip("\ufeff").strip()
    if not body_text:
        return []
    try:
        payload = resp.json()
    except ValueError:
        raise ValueError(f"TCS iON '{dataset_type}' returned non-JSON response: {body_text[:200]}")
    return _extract_rows(payload, dataset_type)


def sync_from_tcs_api(
    db: Session,
    from_date: date,
    to_date: date,
    current_user: User,
    acc_site_id: str = TCS_ION_DEFAULT_ACC_SITE_ID,
    tran_site_id: str = TCS_ION_DEFAULT_TRAN_SITE_ID,
    force_resync: bool = False,
    ip_address: Optional[str] = None,
    datasets_filter: Optional[List[str]] = None,
    recheck_empty: bool = False,
) -> Dict[str, Any]:
    """
    Sync Day Book, AP, and AR from TCS iON APIs for the requested date range.
    - Checks api_sync_logs first so already-synced dates are NEVER re-fetched from TCS.
    - Groups missing dates into minimal contiguous ranges.
    - Deduplicates records by row_hash against existing local DB rows.
    """
    if not _tcs_sync_lock.acquire(blocking=False):
        raise RuntimeError("A TCS iON API sync is already in progress. Please wait for it to finish.")

    try:
        plan = check_sync_plan(
            db, from_date, to_date, acc_site_id, tran_site_id,
            force_resync=force_resync, datasets_filter=datasets_filter,
            recheck_empty=recheck_empty,
        )
        if plan["all_already_synced"]:
            return {
                "status": "Skipped",
                "message": (
                    f"All dates from {plan['from_date']} to {plan['to_date']} are already synced in local database. "
                    "0 requests sent to TCS iON."
                ),
                "batch_code": None,
                "api_calls_made": 0,
                "dates_skipped": plan["total_days"],
                "new_records": 0,
                "duplicate_records": 0,
                "plan": plan,
            }

        now = datetime.now()
        batch_code = generate_next_batch_code(db)
        date_str = now.strftime("%d-%b-%Y")
        time_str = now.strftime("%I:%M:%S %p")
        range_label = (
            plan["from_date"]
            if plan["from_date"] == plan["to_date"]
            else f"{plan['from_date']} to {plan['to_date']}"
        )

        batch = ImportBatch(
            batch_code=batch_code,
            upload_timestamp=now,
            upload_date_str=date_str,
            upload_time_str=time_str,
            daybook_filename=f"TCS_API_DayBook_{range_label}",
            ap_filename=f"TCS_API_AP_{range_label}",
            ar_filename=f"TCS_API_AR_{range_label}",
            voucher_date_range=range_label,
            created_by_user=current_user.username,
            status="Processing",
        )
        db.add(batch)
        db.flush()

        api_calls_made = 0
        total_rows = 0
        total_new = 0
        total_duplicates = 0
        dataset_summary: Dict[str, Any] = {}
        dataset_errors: Dict[str, str] = {}

        # Existing hashes for deduplication
        existing_db_hashes = {h for (h,) in db.query(DayBookRecord.row_hash).all()}
        existing_ap_hashes = {h for (h,) in db.query(APRecord.row_hash).all()}
        existing_ar_hashes = {h for (h,) in db.query(ARRecord.row_hash).all()}

        # 1. Day Book (uses fromDateBinding & toDateBinding)
        db_ranges = plan["datasets"]["Day Book"]["fetch_ranges"]
        db_fetched_rows = []
        if db_ranges:
            try:
                for rng in db_ranges:
                    r_from = datetime.strptime(rng["from_date"], "%Y-%m-%d").date()
                    r_to = datetime.strptime(rng["to_date"], "%Y-%m-%d").date()
                    raw_api_rows = _fetch_tcs_endpoint("Day Book", r_from, r_to, acc_site_id, tran_site_id)
                    api_calls_made += 1
                    db_fetched_rows.extend(normalize_daybook_api_rows(raw_api_rows))
            except Exception as ex:
                dataset_errors["Day Book"] = str(ex)

        db_new_objs = []
        db_dups = 0
        for rec in db_fetched_rows:
            if rec["row_hash"] in existing_db_hashes:
                db_dups += 1
                continue
            existing_db_hashes.add(rec["row_hash"])
            db_new_objs.append(
                DayBookRecord(
                    batch_id=batch.id,
                    transaction_site=rec["transaction_site"],
                    voucher_number=rec["voucher_number"],
                    voucher_date=rec["voucher_date"],
                    voucher_type=rec["voucher_type"],
                    voucher_status=rec["voucher_status"],
                    party_code=rec["party_code"],
                    party_description=rec["party_description"],
                    account_description=rec["account_description"],
                    narration=rec["narration"],
                    created_by=rec["created_by"],
                    approved_by=rec["approved_by"],
                    created_date_raw=rec["created_date_raw"],
                    approved_date_raw=rec["approved_date_raw"],
                    validation_status=rec["validation_status"],
                    row_hash=rec["row_hash"],
                    raw_data_json=rec["raw_data_json"],
                    source_file=f"TCS_API_DayBook_{range_label}",
                    upload_timestamp=now,
                )
            )
        if db_new_objs:
            db.add_all(db_new_objs)
        batch.daybook_rows = len(db_new_objs)
        total_rows += len(db_fetched_rows)
        total_new += len(db_new_objs)
        total_duplicates += db_dups
        dataset_summary["Day Book"] = {
            "fetched": len(db_fetched_rows),
            "inserted": len(db_new_objs),
            "duplicates_skipped": db_dups,
        }

        # 2. AP (uses fromDate & toDate)
        ap_ranges = plan["datasets"]["AP"]["fetch_ranges"]
        ap_fetched_rows = []
        if ap_ranges:
            try:
                for rng in ap_ranges:
                    r_from = datetime.strptime(rng["from_date"], "%Y-%m-%d").date()
                    r_to = datetime.strptime(rng["to_date"], "%Y-%m-%d").date()
                    raw_api_rows = _fetch_tcs_endpoint("AP", r_from, r_to, acc_site_id, tran_site_id)
                    api_calls_made += 1
                    ap_fetched_rows.extend(normalize_ap_api_rows(raw_api_rows))
            except Exception as ex:
                dataset_errors["AP"] = str(ex)

        ap_new_objs = []
        ap_dups = 0
        for rec in ap_fetched_rows:
            if rec["row_hash"] in existing_ap_hashes:
                ap_dups += 1
                continue
            existing_ap_hashes.add(rec["row_hash"])
            ap_new_objs.append(
                APRecord(
                    batch_id=batch.id,
                    accounting_site_code=rec["accounting_site_code"],
                    voucher_number=rec["voucher_number"],
                    voucher_type=rec["voucher_type"],
                    voucher_sub_type=rec["voucher_sub_type"],
                    party_code=rec["party_code"],
                    party_description=rec["party_description"],
                    party_gst_tin=rec["party_gst_tin"],
                    invoice_number=rec["invoice_number"],
                    invoice_date=rec["invoice_date"],
                    due_date=rec["due_date"],
                    item_service_description=rec["item_service_description"],
                    item_service_expense_account_desc=rec["item_service_expense_account_desc"],
                    booked_item_quantity=rec["booked_item_quantity"],
                    item_service_rate=rec["item_service_rate"],
                    item_service_detail_amount=rec["item_service_detail_amount"],
                    total_tax_amount=rec["total_tax_amount"],
                    total_voucher_amount=rec["total_voucher_amount"],
                    total_tds=rec["total_tds"],
                    header_narration=rec["header_narration"],
                    detail_narration=rec["detail_narration"],
                    row_hash=rec["row_hash"],
                    raw_data_json=rec["raw_data_json"],
                    source_file=f"TCS_API_AP_{range_label}",
                    upload_timestamp=now,
                )
            )
        if ap_new_objs:
            db.add_all(ap_new_objs)
        batch.ap_rows = len(ap_new_objs)
        total_rows += len(ap_fetched_rows)
        total_new += len(ap_new_objs)
        total_duplicates += ap_dups
        dataset_summary["AP"] = {
            "fetched": len(ap_fetched_rows),
            "inserted": len(ap_new_objs),
            "duplicates_skipped": ap_dups,
        }

        # 3. AR (uses fromDate & toDate)
        ar_ranges = plan["datasets"]["AR"]["fetch_ranges"]
        ar_fetched_rows = []
        if ar_ranges:
            try:
                for rng in ar_ranges:
                    r_from = datetime.strptime(rng["from_date"], "%Y-%m-%d").date()
                    r_to = datetime.strptime(rng["to_date"], "%Y-%m-%d").date()
                    raw_api_rows = _fetch_tcs_endpoint("AR", r_from, r_to, acc_site_id, tran_site_id)
                    api_calls_made += 1
                    ar_fetched_rows.extend(normalize_ar_api_rows(raw_api_rows))
            except Exception as ex:
                dataset_errors["AR"] = str(ex)

        ar_new_objs = []
        ar_dups = 0
        for rec in ar_fetched_rows:
            if rec["row_hash"] in existing_ar_hashes:
                ar_dups += 1
                continue
            existing_ar_hashes.add(rec["row_hash"])
            ar_new_objs.append(
                ARRecord(
                    batch_id=batch.id,
                    accounting_site_code=rec["accounting_site_code"],
                    voucher_number=rec["voucher_number"],
                    voucher_type=rec["voucher_type"],
                    voucher_sub_type=rec["voucher_sub_type"],
                    item_service_description=rec["item_service_description"],
                    item_quantity=rec["item_quantity"],
                    item_service_rate=rec["item_service_rate"],
                    item_service_amount=rec["item_service_amount"],
                    item_service_charges=rec["item_service_charges"],
                    item_amount_net_off_discount=rec["item_amount_net_off_discount"],
                    item_service_taxes=rec["item_service_taxes"],
                    net_amount=rec["net_amount"],
                    total_cgst=rec["total_cgst"],
                    total_sgst=rec["total_sgst"],
                    total_igst=rec["total_igst"],
                    narration_remarks=rec["narration_remarks"],
                    row_hash=rec["row_hash"],
                    raw_data_json=rec["raw_data_json"],
                    source_file=f"TCS_API_AR_{range_label}",
                    upload_timestamp=now,
                )
            )
        if ar_new_objs:
            db.add_all(ar_new_objs)
        batch.ar_rows = len(ar_new_objs)
        total_rows += len(ar_fetched_rows)
        total_new += len(ar_new_objs)
        total_duplicates += ar_dups
        dataset_summary["AR"] = {
            "fetched": len(ar_fetched_rows),
            "inserted": len(ar_new_objs),
            "duplicates_skipped": ar_dups,
        }

        # If every pending dataset failed, abort without marking anything Success
        pending_datasets = [ds for ds in ("Day Book", "AP", "AR") if plan["datasets"][ds]["fetch_ranges"]]
        if pending_datasets and len(dataset_errors) == len(pending_datasets):
            err_summary = "; ".join(f"{k}: {v}" for k, v in dataset_errors.items())
            raise ValueError(err_summary)

        batch.total_rows = total_rows
        batch.new_records = total_new
        batch.duplicate_records = total_duplicates
        batch.status = "Completed" if not dataset_errors else "Partial"

        # Record synced dates in api_sync_logs (only mark Success for datasets without errors)
        for ds in ("Day Book", "AP", "AR"):
            ds_summary = dataset_summary[ds]
            ds_err = dataset_errors.get(ds)
            ds_status = "Failed" if ds_err else "Success"
            for d_str in plan["datasets"][ds]["pending_dates"]:
                existing_log = (
                    db.query(ApiSyncLog)
                    .filter(
                        ApiSyncLog.sync_date == d_str,
                        ApiSyncLog.dataset_type == ds,
                        ApiSyncLog.acc_site_id == str(acc_site_id),
                        ApiSyncLog.tran_site_id == str(tran_site_id),
                    )
                    .first()
                )
                if existing_log:
                    existing_log.batch_id = batch.id
                    existing_log.records_fetched = ds_summary["fetched"]
                    existing_log.new_records = ds_summary["inserted"]
                    existing_log.duplicate_records = ds_summary["duplicates_skipped"]
                    existing_log.status = ds_status
                    existing_log.error_message = ds_err
                    existing_log.synced_by = current_user.username
                    existing_log.synced_at = now
                else:
                    db.add(
                        ApiSyncLog(
                            sync_date=d_str,
                            dataset_type=ds,
                            acc_site_id=str(acc_site_id),
                            tran_site_id=str(tran_site_id),
                            batch_id=batch.id,
                            records_fetched=ds_summary["fetched"],
                            new_records=ds_summary["inserted"],
                            duplicate_records=ds_summary["duplicates_skipped"],
                            status=ds_status,
                            error_message=ds_err,
                            synced_by=current_user.username,
                            synced_at=now,
                        )
                    )

        db.commit()
        db.refresh(batch)

        log_activity(
            db,
            username=current_user.username,
            role=current_user.role,
            action="TCS API Sync Completed",
            status="Success",
            details=(
                f"Batch {batch.batch_code} synced via TCS iON API ({range_label}): "
                f"{total_new} new, {total_duplicates} duplicates skipped, {api_calls_made} API calls."
            ),
            ip_address=ip_address,
            batch_id=batch.id,
        )

        return {
            "status": "Completed",
            "message": (
                f"Synced {range_label} via TCS iON API ({api_calls_made} API calls). "
                f"Inserted {total_new} new records ({total_duplicates} duplicates skipped)."
            ),
            "batch_code": batch.batch_code,
            "batch_id": batch.id,
            "api_calls_made": api_calls_made,
            "new_records": total_new,
            "duplicate_records": total_duplicates,
            "datasets": dataset_summary,
            "warnings": dataset_errors,
            "plan": plan,
        }
    except Exception as e:
        db.rollback()
        log_activity(
            db,
            username=current_user.username,
            role=current_user.role,
            action="TCS API Sync Failed",
            status="Failed",
            details=str(e),
            ip_address=ip_address,
        )
        raise
    finally:
        _tcs_sync_lock.release()
