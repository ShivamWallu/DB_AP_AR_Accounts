from datetime import datetime
from typing import Dict, Any, Optional
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from app.excel_parser import parse_date_only, format_date_dd_mmm_yyyy
from app.models import DayBookRecord, APRecord, ARRecord, ImportBatch, ApiSyncLog, VoucherVerification
from app.services.query_service import (
    _extract_raw_voucher_date,
    _matches_date_range,
    query_master_360,
)


def _normalize_vtype_label(val: Any) -> Optional[str]:
    if not val:
        return None
    s = str(val).strip()
    if not s or s.lower() in ("none", "-", "—", "null", "undefined"):
        return None
    if s.lower() in ("salesreturn", "sales return"):
        return "Sales Return"
    return s


def get_dashboard_data(
    db: Session,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
) -> Dict[str, Any]:
    """Calculate real-time Executive Dashboard stats strictly scoped to the Active Date (or all data if omitted)."""
    d_from = parse_date_only(date_from) if (date_from and str(date_from).strip()) else None
    d_to = parse_date_only(date_to) if (date_to and str(date_to).strip()) else None

    site_counts: Dict[str, int] = {}
    vtype_counts: Dict[str, int] = {}
    vsubtype_counts: Dict[str, int] = {}

    # 1. Day Book records (filtered by date if provided)
    db_rows = db.query(
        DayBookRecord.transaction_site,
        DayBookRecord.voucher_type,
        DayBookRecord.voucher_date,
        DayBookRecord.validation_status,
    ).all()
    total_db = 0
    back_date_count = 0
    late_approval_count = 0
    for site_val, vt_val, v_dt, val_status in db_rows:
        if (d_from or d_to) and not _matches_date_range(v_dt, d_from, d_to):
            continue
        total_db += 1
        vs_lower = str(val_status or "").lower()
        if "back date" in vs_lower:
            back_date_count += 1
        if "late approval" in vs_lower:
            late_approval_count += 1
        if site_val and str(site_val).strip():
            s_clean = str(site_val).strip()
            site_counts[s_clean] = site_counts.get(s_clean, 0) + 1
        nvt = _normalize_vtype_label(vt_val)
        if nvt:
            vtype_counts[nvt] = vtype_counts.get(nvt, 0) + 1

    # 2. AP records (filtered by date if provided)
    ap_rows = db.query(
        APRecord.accounting_site_code,
        APRecord.voucher_type,
        APRecord.voucher_sub_type,
        APRecord.invoice_date,
        APRecord.raw_data_json,
        APRecord.total_voucher_amount,
        APRecord.total_tax_amount,
    ).all()
    total_ap = 0
    ap_sum = 0.0
    ap_tax = 0.0
    for site_val, vt_val, vst_val, inv_dt, raw_j, tot_amt, tax_amt in ap_rows:
        eff_dt = _extract_raw_voucher_date(raw_j) or inv_dt
        if (d_from or d_to) and not _matches_date_range(eff_dt, d_from, d_to):
            continue
        total_ap += 1
        ap_sum += float(tot_amt or 0.0)
        ap_tax += float(tax_amt or 0.0)
        if site_val and str(site_val).strip():
            s_clean = str(site_val).strip()
            site_counts[s_clean] = site_counts.get(s_clean, 0) + 1
        nvt = _normalize_vtype_label(vt_val)
        if nvt:
            vtype_counts[nvt] = vtype_counts.get(nvt, 0) + 1
        if vst_val and str(vst_val).strip():
            vst_clean = str(vst_val).strip()
            vsubtype_counts[vst_clean] = vsubtype_counts.get(vst_clean, 0) + 1

    # 3. AR records (filtered by date if provided)
    ar_rows = db.query(
        ARRecord.accounting_site_code,
        ARRecord.voucher_type,
        ARRecord.voucher_sub_type,
        ARRecord.raw_data_json,
        ARRecord.net_amount,
        ARRecord.total_cgst,
        ARRecord.total_sgst,
        ARRecord.total_igst,
    ).all()
    total_ar = 0
    ar_sum = 0.0
    ar_tax = 0.0
    for site_val, vt_val, vst_val, raw_j, net_amt, cgst, sgst, igst in ar_rows:
        eff_dt = _extract_raw_voucher_date(raw_j)
        if (d_from or d_to) and not _matches_date_range(eff_dt, d_from, d_to):
            continue
        total_ar += 1
        ar_sum += float(net_amt or 0.0)
        ar_tax += float(cgst or 0.0) + float(sgst or 0.0) + float(igst or 0.0)
        if site_val and str(site_val).strip():
            s_clean = str(site_val).strip()
            site_counts[s_clean] = site_counts.get(s_clean, 0) + 1
        nvt = _normalize_vtype_label(vt_val)
        if nvt:
            vtype_counts[nvt] = vtype_counts.get(nvt, 0) + 1
        if vst_val and str(vst_val).strip():
            vst_clean = str(vst_val).strip()
            vsubtype_counts[vst_clean] = vsubtype_counts.get(vst_clean, 0) + 1

    total_taxes = round(ap_tax + ar_tax, 2)

    # 4. Consolidated Ledger & Verification Progress for Active Date (lightweight, single-pass)
    # Count unique consolidated lines directly without re-scanning all raw_data_json columns
    verif_rows = db.query(VoucherVerification.voucher_number, VoucherVerification.record_id).all()
    verified_vnos = {str(v[0]).strip() for v in verif_rows if v[0]}
    verified_rids = {str(v[1]) for v in verif_rows if v[1] is not None}

    # Fetch only lightweight keys (id, voucher_number, batch_id) for date-matching rows
    db_keys_q = db.query(DayBookRecord.id, DayBookRecord.voucher_number, DayBookRecord.batch_id, DayBookRecord.voucher_date).all()
    ap_keys_q = db.query(APRecord.id, APRecord.voucher_number, APRecord.batch_id, APRecord.invoice_date, APRecord.raw_data_json).all()
    ar_keys_q = db.query(ARRecord.id, ARRecord.voucher_number, ARRecord.batch_id, ARRecord.raw_data_json).all()

    matched_db = [r for r in db_keys_q if not (d_from or d_to) or _matches_date_range(r[3], d_from, d_to)]
    ap_by_vb = {}
    ap_by_v = {}
    for aid, vno, bid, _, _ in ap_keys_q:
        if vno:
            ap_by_vb.setdefault((vno, bid), []).append(aid)
            ap_by_v.setdefault(vno, []).append(aid)
    ar_by_vb = {}
    ar_by_v = {}
    for rid, vno, bid, _ in ar_keys_q:
        if vno:
            ar_by_vb.setdefault((vno, bid), []).append(rid)
            ar_by_v.setdefault(vno, []).append(rid)

    matched_ap_ids = set()
    matched_ar_ids = set()
    consolidated_keys = []

    for db_id, vno, bid, _ in matched_db:
        aps = (ap_by_vb.get((vno, bid)) or ap_by_v.get(vno, [])) if vno else []
        ars = (ar_by_vb.get((vno, bid)) or ar_by_v.get(vno, [])) if vno else []
        if ars and not aps:
            for rid in ars:
                matched_ar_ids.add(rid)
                consolidated_keys.append((vno or "", str(db_id)))
        elif aps and not ars:
            for aid in aps:
                matched_ap_ids.add(aid)
                consolidated_keys.append((vno or "", str(db_id)))
        elif aps and ars:
            for aid in aps:
                matched_ap_ids.add(aid)
            for rid in ars:
                matched_ar_ids.add(rid)
            for _ in range(max(len(aps), len(ars))):
                consolidated_keys.append((vno or "", str(db_id)))
        else:
            consolidated_keys.append((vno or "", str(db_id)))

    for aid, vno, _, inv_dt, raw_j in ap_keys_q:
        if aid not in matched_ap_ids:
            eff_dt = _extract_raw_voucher_date(raw_j) or inv_dt
            if not (d_from or d_to) or _matches_date_range(eff_dt, d_from, d_to):
                consolidated_keys.append((vno or "", f"ap_{aid}"))

    for rid, vno, _, raw_j in ar_keys_q:
        if rid not in matched_ar_ids:
            eff_dt = _extract_raw_voucher_date(raw_j)
            if not (d_from or d_to) or _matches_date_range(eff_dt, d_from, d_to):
                consolidated_keys.append((vno or "", f"ar_{rid}"))

    total_consolidated = len(consolidated_keys)
    verified_count = sum(
        1 for vno, rid in consolidated_keys
        if (vno and vno.strip() in verified_vnos) or (rid and rid in verified_rids)
    )
    pending_verify_count = max(0, total_consolidated - verified_count)
    verification_pct = round((verified_count / total_consolidated) * 100, 1) if total_consolidated > 0 else 0.0

    # 5. Last API Sync timestamp (prefer ApiSyncLog for active date, fallback to latest batch)
    last_sync_date_str = None
    last_sync_time_str = None
    if d_from:
        iso_str = d_from.strftime("%Y-%m-%d")
        sync_log = (
            db.query(ApiSyncLog)
            .filter(ApiSyncLog.sync_date == iso_str, ApiSyncLog.status == "Success")
            .order_by(desc(ApiSyncLog.synced_at))
            .first()
        )
        if sync_log and sync_log.synced_at:
            last_sync_date_str = sync_log.synced_at.strftime("%d/%b/%Y")
            last_sync_time_str = sync_log.synced_at.strftime("%I:%M %p")

    last_batch = db.query(ImportBatch).order_by(desc(ImportBatch.id)).first()
    if not last_sync_date_str and last_batch:
        last_sync_date_str = format_date_dd_mmm_yyyy(last_batch.upload_date_str) or last_batch.upload_date_str
        last_sync_time_str = last_batch.upload_time_str

    total_batches = db.query(func.count(ImportBatch.id)).scalar() or 0
    site_distribution = [{"site": k, "count": v} for k, v in sorted(site_counts.items(), key=lambda x: x[1], reverse=True)[:10]]
    vtype_distribution = [{"voucher_type": k, "count": v} for k, v in sorted(vtype_counts.items(), key=lambda x: x[1], reverse=True)[:10]]
    vsubtype_distribution = [{"voucher_subtype": k, "count": v} for k, v in sorted(vsubtype_counts.items(), key=lambda x: x[1], reverse=True)[:10]]

    return {
        "total_daybook_records": total_db,
        "total_ap_records": total_ap,
        "total_ar_records": total_ar,
        "total_historical_records": total_db + total_ap + total_ar,
        "today_imported_records": total_consolidated,
        "total_consolidated_records": total_consolidated,
        "verified_count": verified_count,
        "pending_verify_count": pending_verify_count,
        "verification_pct": verification_pct,
        "audit_alerts_count": back_date_count + late_approval_count,
        "back_date_count": back_date_count,
        "late_approval_count": late_approval_count,
        "active_date_display": format_date_dd_mmm_yyyy(date_from) if date_from else None,
        "last_upload_date": last_sync_date_str,
        "last_upload_time": last_sync_time_str,
        "last_batch_status": last_batch.status if last_batch else "Synced",
        "last_batch_code": last_batch.batch_code if last_batch else None,
        "total_batches": total_batches,
        "ap_total_amount": round(ap_sum, 2),
        "ar_total_amount": round(ar_sum, 2),
        "total_tax_collected_or_paid": total_taxes,
        "site_distribution": site_distribution,
        "voucher_type_distribution": vtype_distribution,
        "voucher_subtype_distribution": vsubtype_distribution,
    }
