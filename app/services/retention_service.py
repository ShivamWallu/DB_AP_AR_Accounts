import csv
import io
import json
import os
import re
import threading
import zipfile
from datetime import datetime, date
from pathlib import Path
from typing import Dict, Any, List, Optional, Tuple

from sqlalchemy import text
from sqlalchemy.orm import Session

from app.config import (
    BACKUPS_DIR,
    RETENTION_LIVE_MONTHS,
    RETENTION_ARCHIVE_MONTHS,
)
from app.excel_parser import parse_date_only
from app.models import (
    DayBookRecord,
    APRecord,
    ARRecord,
    AuditLog,
    ImportBatch,
    VoucherVerification,
    ApiSyncLog,
)
from app.services.audit_service import log_activity

_retention_lock = threading.Lock()
_ARCHIVE_NAME_RE = re.compile(r"^archive_(\d{4})_(\d{2})\.zip$")


def _subtract_months(year: int, month: int, months_back: int) -> Tuple[int, int]:
    """Return (year, month) after subtracting months_back calendar months."""
    total_months = year * 12 + (month - 1) - months_back
    new_year = total_months // 12
    new_month = (total_months % 12) + 1
    return new_year, new_month


def compute_cutoffs(reference_date: Optional[date] = None) -> Dict[str, str]:
    """
    Compute live rolling window & 24-month archive cutoffs in 'YYYY-MM' format.
    - live_min_month: oldest month kept live in SQLite (current + last 2 completed months).
    - archive_min_month: oldest month kept as a .zip in backups/ (24 months from current).
    """
    ref = reference_date or date.today()
    live_y, live_m = _subtract_months(ref.year, ref.month, max(RETENTION_LIVE_MONTHS - 1, 0))
    arch_y, arch_m = _subtract_months(ref.year, ref.month, RETENTION_ARCHIVE_MONTHS)
    return {
        "current_month": f"{ref.year:04d}-{ref.month:02d}",
        "live_min_month": f"{live_y:04d}-{live_m:02d}",
        "archive_min_month": f"{arch_y:04d}-{arch_m:02d}",
    }


def _month_from_date_str(val: Optional[str], fallback_dt: Optional[datetime] = None) -> str:
    parsed = parse_date_only(val) if val else None
    if parsed:
        return f"{parsed.year:04d}-{parsed.month:02d}"
    if fallback_dt:
        return f"{fallback_dt.year:04d}-{fallback_dt.month:02d}"
    now = datetime.utcnow()
    return f"{now.year:04d}-{now.month:02d}"


def _extract_raw_vdate(raw_json_str: Optional[str]) -> Optional[str]:
    if not raw_json_str:
        return None
    try:
        d = json.loads(raw_json_str)
        return d.get("Voucher Date") or d.get("Voucher_Date")
    except Exception:
        return None


def _build_verif_lookup(db: Session) -> Dict[str, Dict[str, Any]]:
    lookup: Dict[str, Dict[str, Any]] = {}
    for v in db.query(VoucherVerification).all():
        info = {
            "verified_by": v.verified_by,
            "verified_by_username": v.verified_by_username or "",
            "verified_at": f"{v.date_str or ''} {v.timestamp_str or ''}".strip(),
        }
        if v.voucher_number:
            lookup[f"vno:{v.voucher_number.strip()}"] = info
        if v.record_id is not None:
            lookup[f"id:{v.dataset_type}:{v.record_id}"] = info
    return lookup


def _get_verif(lookup: Dict[str, Dict[str, Any]], dataset: str, rec_id: int, v_no: Optional[str]) -> Dict[str, str]:
    if v_no and f"vno:{v_no.strip()}" in lookup:
        return lookup[f"vno:{v_no.strip()}"]
    if f"id:{dataset}:{rec_id}" in lookup:
        return lookup[f"id:{dataset}:{rec_id}"]
    return {"verified_by": "", "verified_by_username": "", "verified_at": ""}


def _dicts_to_csv_bytes(rows: List[Dict[str, Any]]) -> bytes:
    buf = io.StringIO()
    buf.write("\ufeff")
    if not rows:
        return buf.getvalue().encode("utf-8")
    fieldnames = list(rows[0].keys())
    writer = csv.DictWriter(buf, fieldnames=fieldnames, extrasaction="ignore")
    writer.writeheader()
    for r in rows:
        writer.writerow({k: ("" if v is None else v) for k, v in r.items()})
    return buf.getvalue().encode("utf-8")


def _serialize_daybook(r: DayBookRecord, verif: Dict[str, str]) -> Dict[str, Any]:
    return {
        "id": r.id,
        "batch_id": r.batch_id,
        "transaction_site": r.transaction_site,
        "voucher_number": r.voucher_number,
        "voucher_date": r.voucher_date,
        "voucher_type": r.voucher_type,
        "voucher_status": r.voucher_status,
        "party_code": r.party_code,
        "party_description": r.party_description,
        "account_description": r.account_description,
        "narration": r.narration,
        "created_by": r.created_by,
        "approved_by": r.approved_by,
        "created_date_raw": r.created_date_raw,
        "approved_date_raw": r.approved_date_raw,
        "validation_status": r.validation_status,
        "verified_by": verif["verified_by"],
        "verified_by_username": verif["verified_by_username"],
        "verified_at": verif["verified_at"],
        "source_file": r.source_file,
        "raw_data_json": r.raw_data_json,
    }


def _serialize_ap(r: APRecord, verif: Dict[str, str]) -> Dict[str, Any]:
    return {
        "id": r.id,
        "batch_id": r.batch_id,
        "accounting_site_code": r.accounting_site_code,
        "voucher_number": r.voucher_number,
        "voucher_date": _extract_raw_vdate(r.raw_data_json) or r.invoice_date,
        "voucher_type": r.voucher_type,
        "voucher_sub_type": r.voucher_sub_type,
        "party_code": r.party_code,
        "party_description": r.party_description,
        "party_gst_tin": r.party_gst_tin,
        "invoice_number": r.invoice_number,
        "invoice_date": r.invoice_date,
        "due_date": r.due_date,
        "item_service_description": r.item_service_description,
        "item_service_expense_account_desc": r.item_service_expense_account_desc,
        "booked_item_quantity": r.booked_item_quantity,
        "item_service_rate": r.item_service_rate,
        "item_service_detail_amount": r.item_service_detail_amount,
        "total_tax_amount": r.total_tax_amount,
        "total_voucher_amount": r.total_voucher_amount,
        "total_tds": r.total_tds,
        "header_narration": r.header_narration,
        "detail_narration": r.detail_narration,
        "verified_by": verif["verified_by"],
        "verified_by_username": verif["verified_by_username"],
        "verified_at": verif["verified_at"],
        "source_file": r.source_file,
        "raw_data_json": r.raw_data_json,
    }


def _serialize_ar(r: ARRecord, verif: Dict[str, str]) -> Dict[str, Any]:
    return {
        "id": r.id,
        "batch_id": r.batch_id,
        "accounting_site_code": r.accounting_site_code,
        "voucher_number": r.voucher_number,
        "voucher_date": _extract_raw_vdate(r.raw_data_json),
        "voucher_type": r.voucher_type,
        "voucher_sub_type": r.voucher_sub_type,
        "item_service_description": r.item_service_description,
        "item_quantity": r.item_quantity,
        "item_service_rate": r.item_service_rate,
        "item_service_amount": r.item_service_amount,
        "item_service_charges": r.item_service_charges,
        "item_amount_net_off_discount": r.item_amount_net_off_discount,
        "item_service_taxes": r.item_service_taxes,
        "net_amount": r.net_amount,
        "total_cgst": r.total_cgst,
        "total_sgst": r.total_sgst,
        "total_igst": r.total_igst,
        "narration_remarks": r.narration_remarks,
        "verified_by": verif["verified_by"],
        "verified_by_username": verif["verified_by_username"],
        "verified_at": verif["verified_at"],
        "source_file": r.source_file,
        "raw_data_json": r.raw_data_json,
    }


def _serialize_audit(a: AuditLog) -> Dict[str, Any]:
    return {
        "id": a.id,
        "user_username": a.user_username,
        "user_role": a.user_role,
        "action": a.action,
        "status": a.status,
        "details": a.details,
        "ip_address": a.ip_address,
        "batch_id": a.batch_id,
        "timestamp": a.timestamp.isoformat() if a.timestamp else None,
    }


def _build_consolidated_rows(
    db_rows: List[Dict[str, Any]],
    ap_rows: List[Dict[str, Any]],
    ar_rows: List[Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """Build unified Consolidated Ledger rows for the archived month."""
    consolidated: List[Dict[str, Any]] = []
    ap_by_vno: Dict[str, List[Dict[str, Any]]] = {}
    ar_by_vno: Dict[str, List[Dict[str, Any]]] = {}
    for ap in ap_rows:
        if ap.get("voucher_number"):
            ap_by_vno.setdefault(ap["voucher_number"], []).append(ap)
    for ar in ar_rows:
        if ar.get("voucher_number"):
            ar_by_vno.setdefault(ar["voucher_number"], []).append(ar)

    matched_ap_ids = set()
    matched_ar_ids = set()

    for dbr in db_rows:
        vno = dbr.get("voucher_number")
        aps = ap_by_vno.get(vno, []) if vno else []
        ars = ar_by_vno.get(vno, []) if vno else []
        if aps:
            for ap in aps:
                matched_ap_ids.add(ap["id"])
                consolidated.append({
                    "register": "DayBook + AP",
                    "site": dbr["transaction_site"],
                    "voucher_number": vno,
                    "voucher_date": dbr["voucher_date"],
                    "voucher_type": ap["voucher_type"] or dbr["voucher_type"],
                    "status": dbr["voucher_status"],
                    "party_code": ap["party_code"] or dbr["party_code"],
                    "party_description": ap["party_description"] or dbr["party_description"],
                    "item_description": ap["item_service_description"],
                    "quantity": ap["booked_item_quantity"],
                    "rate": ap["item_service_rate"],
                    "total_amount": ap["total_voucher_amount"],
                    "tax_amount": ap["total_tax_amount"],
                    "narration": dbr["narration"] or ap["header_narration"],
                    "created_by": dbr["created_by"],
                    "approved_by": dbr["approved_by"],
                    "verified_by": dbr["verified_by"] or ap["verified_by"],
                    "verified_at": dbr["verified_at"] or ap["verified_at"],
                    "raw_data_json": ap["raw_data_json"],
                })
        elif ars:
            for ar in ars:
                matched_ar_ids.add(ar["id"])
                ar_tax = (ar.get("total_cgst") or 0) + (ar.get("total_sgst") or 0) + (ar.get("total_igst") or 0)
                consolidated.append({
                    "register": "DayBook + AR",
                    "site": dbr["transaction_site"],
                    "voucher_number": vno,
                    "voucher_date": dbr["voucher_date"],
                    "voucher_type": ar["voucher_type"] or dbr["voucher_type"],
                    "status": dbr["voucher_status"],
                    "party_code": dbr["party_code"],
                    "party_description": dbr["party_description"],
                    "item_description": ar["item_service_description"],
                    "quantity": ar["item_quantity"],
                    "rate": ar["item_service_rate"],
                    "total_amount": ar["net_amount"],
                    "tax_amount": ar_tax,
                    "narration": dbr["narration"] or ar["narration_remarks"],
                    "created_by": dbr["created_by"],
                    "approved_by": dbr["approved_by"],
                    "verified_by": dbr["verified_by"] or ar["verified_by"],
                    "verified_at": dbr["verified_at"] or ar["verified_at"],
                    "raw_data_json": ar["raw_data_json"],
                })
        else:
            consolidated.append({
                "register": "Day Book Only",
                "site": dbr["transaction_site"],
                "voucher_number": vno,
                "voucher_date": dbr["voucher_date"],
                "voucher_type": dbr["voucher_type"],
                "status": dbr["voucher_status"],
                "party_code": dbr["party_code"],
                "party_description": dbr["party_description"],
                "item_description": dbr["account_description"],
                "quantity": None,
                "rate": None,
                "total_amount": None,
                "tax_amount": 0,
                "narration": dbr["narration"],
                "created_by": dbr["created_by"],
                "approved_by": dbr["approved_by"],
                "verified_by": dbr["verified_by"],
                "verified_at": dbr["verified_at"],
                "raw_data_json": dbr["raw_data_json"],
            })

    for ap in ap_rows:
        if ap["id"] not in matched_ap_ids:
            consolidated.append({
                "register": "AP Register Only",
                "site": ap["accounting_site_code"],
                "voucher_number": ap["voucher_number"],
                "voucher_date": ap["voucher_date"],
                "voucher_type": ap["voucher_type"],
                "status": "Reconciled (AP)",
                "party_code": ap["party_code"],
                "party_description": ap["party_description"],
                "item_description": ap["item_service_description"],
                "quantity": ap["booked_item_quantity"],
                "rate": ap["item_service_rate"],
                "total_amount": ap["total_voucher_amount"],
                "tax_amount": ap["total_tax_amount"],
                "narration": ap["header_narration"] or ap["detail_narration"],
                "created_by": "",
                "approved_by": "",
                "verified_by": ap["verified_by"],
                "verified_at": ap["verified_at"],
                "raw_data_json": ap["raw_data_json"],
            })

    for ar in ar_rows:
        if ar["id"] not in matched_ar_ids:
            ar_tax = (ar.get("total_cgst") or 0) + (ar.get("total_sgst") or 0) + (ar.get("total_igst") or 0)
            consolidated.append({
                "register": "AR Register Only",
                "site": ar["accounting_site_code"],
                "voucher_number": ar["voucher_number"],
                "voucher_date": ar["voucher_date"],
                "voucher_type": ar["voucher_type"],
                "status": "Reconciled (AR)",
                "party_code": "",
                "party_description": ar["voucher_sub_type"],
                "item_description": ar["item_service_description"],
                "quantity": ar["item_quantity"],
                "rate": ar["item_service_rate"],
                "total_amount": ar["net_amount"],
                "tax_amount": ar_tax,
                "narration": ar["narration_remarks"],
                "created_by": "",
                "approved_by": "",
                "verified_by": ar["verified_by"],
                "verified_at": ar["verified_at"],
                "raw_data_json": ar["raw_data_json"],
            })

    return consolidated


def _merge_existing_json(zip_path: Path, entry_name: str, new_rows: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """If an archive already exists for this month, merge existing JSON rows with new rows idempotently."""
    if not zip_path.exists():
        return new_rows
    try:
        with zipfile.ZipFile(zip_path, "r") as zf:
            if entry_name not in zf.namelist():
                return new_rows
            existing = json.loads(zf.read(entry_name).decode("utf-8"))
            if not isinstance(existing, list):
                return new_rows
            seen_ids = {r.get("id") for r in existing if r.get("id") is not None}
            merged = list(existing)
            for r in new_rows:
                if r.get("id") is None or r.get("id") not in seen_ids:
                    merged.append(r)
            return merged
    except Exception:
        return new_rows


def _write_and_verify_zip(
    zip_path: Path,
    month_key: str,
    db_rows: List[Dict[str, Any]],
    ap_rows: List[Dict[str, Any]],
    ar_rows: List[Dict[str, Any]],
    audit_rows: List[Dict[str, Any]],
) -> None:
    """Write monthly CSV+JSON archive to a temp file, verify with testzip(), then atomically rename."""
    zip_path.parent.mkdir(exist_ok=True, parents=True)

    merged_db = _merge_existing_json(zip_path, "daybook.json", db_rows)
    merged_ap = _merge_existing_json(zip_path, "ap.json", ap_rows)
    merged_ar = _merge_existing_json(zip_path, "ar.json", ar_rows)
    merged_audit = _merge_existing_json(zip_path, "audit_logs.json", audit_rows)
    consolidated = _build_consolidated_rows(merged_db, merged_ap, merged_ar)

    manifest = {
        "month": month_key,
        "archived_at_utc": datetime.utcnow().isoformat(),
        "counts": {
            "daybook": len(merged_db),
            "ap": len(merged_ap),
            "ar": len(merged_ar),
            "consolidated_ledger": len(consolidated),
            "audit_logs": len(merged_audit),
        },
    }

    tmp_path = zip_path.with_suffix(".zip.tmp")
    with zipfile.ZipFile(tmp_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("manifest.json", json.dumps(manifest, indent=2, default=str))
        zf.writestr("daybook.json", json.dumps(merged_db, indent=2, default=str))
        zf.writestr("daybook.csv", _dicts_to_csv_bytes(merged_db))
        zf.writestr("ap.json", json.dumps(merged_ap, indent=2, default=str))
        zf.writestr("ap.csv", _dicts_to_csv_bytes(merged_ap))
        zf.writestr("ar.json", json.dumps(merged_ar, indent=2, default=str))
        zf.writestr("ar.csv", _dicts_to_csv_bytes(merged_ar))
        zf.writestr("consolidated_ledger.json", json.dumps(consolidated, indent=2, default=str))
        zf.writestr("consolidated_ledger.csv", _dicts_to_csv_bytes(consolidated))
        zf.writestr("audit_logs.json", json.dumps(merged_audit, indent=2, default=str))
        zf.writestr("audit_logs.csv", _dicts_to_csv_bytes(merged_audit))

    # Mandatory ZIP integrity check before deleting any SQLite rows
    with zipfile.ZipFile(tmp_path, "r") as zf_check:
        bad_file = zf_check.testzip()
        if bad_file is not None:
            tmp_path.unlink(missing_ok=True)
            raise RuntimeError(f"ZIP integrity verification failed on entry '{bad_file}' for {month_key}")

    os.replace(tmp_path, zip_path)


def _run_sqlite_vacuum_and_optimize(db: Session) -> None:
    """Safely reclaim disk space and update SQLite query planner statistics."""
    try:
        bind = db.get_bind()
        if bind and "sqlite" in str(bind.url):
            db.execute(text("PRAGMA wal_checkpoint(TRUNCATE)"))
            raw_conn = bind.raw_connection()
            try:
                raw_conn.execute("VACUUM")
                raw_conn.execute("PRAGMA optimize")
            finally:
                raw_conn.close()
    except Exception as e:
        print(f"Retention VACUUM/optimize note: {e}")


def list_backup_archives() -> List[Dict[str, Any]]:
    """List all monthly .zip archives in backups/."""
    BACKUPS_DIR.mkdir(exist_ok=True, parents=True)
    archives = []
    for p in sorted(BACKUPS_DIR.glob("archive_*.zip"), reverse=True):
        m = _ARCHIVE_NAME_RE.match(p.name)
        month_key = f"{m.group(1)}-{m.group(2)}" if m else "unknown"
        stat = p.stat()
        archives.append({
            "filename": p.name,
            "month": month_key,
            "size_bytes": stat.st_size,
            "size_kb": round(stat.st_size / 1024.0, 2),
            "modified_at": datetime.fromtimestamp(stat.st_mtime).isoformat(),
        })
    return archives


def run_retention_lifecycle(
    db: Session,
    dry_run: bool = True,
    reference_date: Optional[date] = None,
    triggered_by: str = "System",
    backups_dir: Optional[Path] = None,
) -> Dict[str, Any]:
    """
    Execute (or preview with dry_run=True) the 24-month retention & archival lifecycle:
    1. Keep current + last 2 completed months live in SQLite.
    2. Archive older months into verified backups/archive_YYYY_MM.zip (CSV+JSON) and delete from SQLite + VACUUM.
    3. Delete any .zip archive in backups/ older than 24 months and log in audit_logs.
    """
    if not _retention_lock.acquire(blocking=False):
        raise RuntimeError("Retention archival job is already running.")

    try:
        target_dir = backups_dir or BACKUPS_DIR
        target_dir.mkdir(exist_ok=True, parents=True)
        cutoffs = compute_cutoffs(reference_date)
        live_min = cutoffs["live_min_month"]
        archive_min = cutoffs["archive_min_month"]

        verif_lookup = _build_verif_lookup(db)

        # 1. Bucket all records older than live_min by YYYY-MM
        buckets: Dict[str, Dict[str, Any]] = {}

        def _ensure_bucket(m_key: str) -> Dict[str, Any]:
            if m_key not in buckets:
                buckets[m_key] = {
                    "db_objs": [], "ap_objs": [], "ar_objs": [], "audit_objs": [],
                    "db_rows": [], "ap_rows": [], "ar_rows": [], "audit_rows": [],
                    "vnos": set(),
                }
            return buckets[m_key]

        for r in db.query(DayBookRecord).all():
            m_key = _month_from_date_str(r.voucher_date, r.upload_timestamp)
            if m_key < live_min:
                b = _ensure_bucket(m_key)
                verif = _get_verif(verif_lookup, "daybook", r.id, r.voucher_number)
                b["db_objs"].append(r)
                b["db_rows"].append(_serialize_daybook(r, verif))
                if r.voucher_number:
                    b["vnos"].add(r.voucher_number)

        for r in db.query(APRecord).all():
            v_dt = _extract_raw_vdate(r.raw_data_json) or r.invoice_date
            m_key = _month_from_date_str(v_dt, r.upload_timestamp)
            if m_key < live_min:
                b = _ensure_bucket(m_key)
                verif = _get_verif(verif_lookup, "ap", r.id, r.voucher_number)
                b["ap_objs"].append(r)
                b["ap_rows"].append(_serialize_ap(r, verif))
                if r.voucher_number:
                    b["vnos"].add(r.voucher_number)

        for r in db.query(ARRecord).all():
            v_dt = _extract_raw_vdate(r.raw_data_json)
            m_key = _month_from_date_str(v_dt, r.upload_timestamp)
            if m_key < live_min:
                b = _ensure_bucket(m_key)
                verif = _get_verif(verif_lookup, "ar", r.id, r.voucher_number)
                b["ar_objs"].append(r)
                b["ar_rows"].append(_serialize_ar(r, verif))
                if r.voucher_number:
                    b["vnos"].add(r.voucher_number)

        for a in db.query(AuditLog).all():
            if a.timestamp:
                m_key = f"{a.timestamp.year:04d}-{a.timestamp.month:02d}"
                if m_key in buckets and m_key < live_min:
                    buckets[m_key]["audit_objs"].append(a)
                    buckets[m_key]["audit_rows"].append(_serialize_audit(a))

        archived_months = []
        total_deleted_rows = 0

        for m_key in sorted(buckets.keys()):
            b = buckets[m_key]
            y_str, m_str = m_key.split("-")
            zip_filename = f"archive_{y_str}_{m_str}.zip"
            zip_path = target_dir / zip_filename

            summary = {
                "month": m_key,
                "zip_file": str(zip_path),
                "daybook_rows": len(b["db_rows"]),
                "ap_rows": len(b["ap_rows"]),
                "ar_rows": len(b["ar_rows"]),
                "audit_logs": len(b["audit_rows"]),
                "status": "Preview (Dry Run)" if dry_run else "Archived & Cleaned",
            }

            if not dry_run:
                # Write & verify ZIP integrity before touching SQLite
                _write_and_verify_zip(
                    zip_path, m_key, b["db_rows"], b["ap_rows"], b["ar_rows"], b["audit_rows"]
                )

                # Delete archived rows from SQLite
                for obj in b["db_objs"]:
                    db.delete(obj)
                for obj in b["ap_objs"]:
                    db.delete(obj)
                for obj in b["ar_objs"]:
                    db.delete(obj)
                for obj in b["audit_objs"]:
                    db.delete(obj)

                # Mark ApiSyncLog entries for this month as Archived (never re-hit TCS!)
                db.query(ApiSyncLog).filter(
                    ApiSyncLog.sync_date.like(f"{m_key}-%")
                ).update({"status": "Archived"}, synchronize_session=False)

                db.flush()

                # Clean orphaned VoucherVerification rows whose vouchers no longer exist live
                if b["vnos"]:
                    live_vnos = (
                        {v[0] for v in db.query(DayBookRecord.voucher_number).filter(DayBookRecord.voucher_number.in_(b["vnos"])).all()}
                        | {v[0] for v in db.query(APRecord.voucher_number).filter(APRecord.voucher_number.in_(b["vnos"])).all()}
                        | {v[0] for v in db.query(ARRecord.voucher_number).filter(ARRecord.voucher_number.in_(b["vnos"])).all()}
                    )
                    orphan_vnos = b["vnos"] - live_vnos
                    if orphan_vnos:
                        db.query(VoucherVerification).filter(
                            VoucherVerification.voucher_number.in_(orphan_vnos)
                        ).delete(synchronize_session=False)

                total_deleted_rows += len(b["db_objs"]) + len(b["ap_objs"]) + len(b["ar_objs"])

                log_activity(
                    db=db,
                    username=triggered_by,
                    role="System",
                    action="Monthly ZIP Archival",
                    status="Success",
                    details=(
                        f"Archived {m_key} to {zip_filename} "
                        f"(DayBook={len(b['db_rows'])}, AP={len(b['ap_rows'])}, AR={len(b['ar_rows'])}, Audit={len(b['audit_rows'])})."
                    ),
                )

            archived_months.append(summary)

        # Clean empty ImportBatch rows after live deletion
        if not dry_run and archived_months:
            for batch in db.query(ImportBatch).all():
                has_children = (
                    db.query(DayBookRecord.id).filter(DayBookRecord.batch_id == batch.id).first()
                    or db.query(APRecord.id).filter(APRecord.batch_id == batch.id).first()
                    or db.query(ARRecord.id).filter(ARRecord.batch_id == batch.id).first()
                )
                if not has_children:
                    db.delete(batch)
            db.commit()
            _run_sqlite_vacuum_and_optimize(db)

        # 2. 24-Month Auto-Delete Rule for old .zip archives in backups/
        deleted_archives = []
        for p in sorted(target_dir.glob("archive_*.zip")):
            m = _ARCHIVE_NAME_RE.match(p.name)
            if not m:
                continue
            zip_month = f"{m.group(1)}-{m.group(2)}"
            if zip_month < archive_min:
                info = {
                    "filename": p.name,
                    "month": zip_month,
                    "size_bytes": p.stat().st_size,
                    "status": "Would Delete (Dry Run)" if dry_run else "Deleted (>24 Months)",
                }
                if not dry_run:
                    p.unlink(missing_ok=True)
                    log_activity(
                        db=db,
                        username=triggered_by,
                        role="System",
                        action="24-Month Archive Auto-Deleted",
                        status="Success",
                        details=f"Deleted expired archive {p.name} (older than {archive_min}).",
                    )
                deleted_archives.append(info)

        if not dry_run and deleted_archives:
            db.commit()

        return {
            "dry_run": dry_run,
            "cutoffs": cutoffs,
            "months_to_archive": archived_months,
            "archives_to_delete": deleted_archives,
            "total_records_affected": sum(
                m["daybook_rows"] + m["ap_rows"] + m["ar_rows"] for m in archived_months
            ),
            "total_deleted_from_sqlite": total_deleted_rows,
        }
    finally:
        _retention_lock.release()

