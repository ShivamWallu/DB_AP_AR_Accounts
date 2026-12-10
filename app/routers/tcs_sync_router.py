from datetime import datetime, date
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Request
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.config import (
    TCS_ION_SERVICE_KEY,
    TCS_ION_USER_TOKEN,
    TCS_ION_DAYBOOK_API_KEY,
    TCS_ION_AP_API_KEY,
    TCS_ION_AR_API_KEY,
    TCS_ION_DEFAULT_ACC_SITE_ID,
    TCS_ION_DEFAULT_TRAN_SITE_ID,
    TCS_ION_MAX_DAYS_PER_SYNC,
)
from app.database import get_db
from app.models import User, ApiSyncLog, DayBookRecord, APRecord, ARRecord
from app.excel_parser import parse_date_only
from app.services.query_service import _extract_raw_voucher_date
from app.auth import require_admin, get_current_user
from app.services.tcs_api_service import check_sync_plan, sync_from_tcs_api

router = APIRouter(prefix="/api/tcs-sync", tags=["TCS iON API Sync"])


class TCSSyncRequest(BaseModel):
    from_date: str
    to_date: str
    acc_site_id: Optional[str] = TCS_ION_DEFAULT_ACC_SITE_ID
    tran_site_id: Optional[str] = TCS_ION_DEFAULT_TRAN_SITE_ID
    force_resync: bool = False


class TCSEnsureDateRequest(BaseModel):
    target_date: str
    dataset: Optional[str] = None
    acc_site_id: Optional[str] = TCS_ION_DEFAULT_ACC_SITE_ID
    tran_site_id: Optional[str] = TCS_ION_DEFAULT_TRAN_SITE_ID


def _parse_iso_date(val: str, field_name: str) -> date:
    try:
        return datetime.strptime(val.strip(), "%Y-%m-%d").date()
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid {field_name} format '{val}'. Expected YYYY-MM-DD."
        )


@router.get("/config-status")
def get_tcs_config_status(current_user: User = Depends(require_admin)):
    """Check whether TCS iON API credentials are configured in .env (without exposing secrets)."""
    configured = bool(
        TCS_ION_SERVICE_KEY
        and TCS_ION_USER_TOKEN
        and TCS_ION_DAYBOOK_API_KEY
        and TCS_ION_AP_API_KEY
        and TCS_ION_AR_API_KEY
    )
    return {
        "configured": configured,
        "has_service_key": bool(TCS_ION_SERVICE_KEY),
        "has_user_token": bool(TCS_ION_USER_TOKEN),
        "has_daybook_key": bool(TCS_ION_DAYBOOK_API_KEY),
        "has_ap_key": bool(TCS_ION_AP_API_KEY),
        "has_ar_key": bool(TCS_ION_AR_API_KEY),
        "default_acc_site_id": TCS_ION_DEFAULT_ACC_SITE_ID,
        "default_tran_site_id": TCS_ION_DEFAULT_TRAN_SITE_ID,
        "max_days_per_sync": TCS_ION_MAX_DAYS_PER_SYNC,
    }


@router.get("/check-plan")
def get_sync_plan(
    from_date: str = Query(..., description="YYYY-MM-DD"),
    to_date: str = Query(..., description="YYYY-MM-DD"),
    acc_site_id: str = Query(TCS_ION_DEFAULT_ACC_SITE_ID),
    tran_site_id: str = Query(TCS_ION_DEFAULT_TRAN_SITE_ID),
    force_resync: bool = Query(False),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    """
    Check local DB sync ledger to see which dates are already synced and which need fetching.
    Makes ZERO requests to TCS iON.
    """
    d_from = _parse_iso_date(from_date, "from_date")
    d_to = _parse_iso_date(to_date, "to_date")
    try:
        return check_sync_plan(db, d_from, d_to, acc_site_id, tran_site_id, force_resync=force_resync)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/sync")
def trigger_tcs_sync(
    payload: TCSSyncRequest,
    req: Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    """
    Fetch missing dates for Day Book, AP, and AR from TCS iON APIs and import into a new batch.
    Already-synced dates are automatically skipped unless force_resync=true.
    """
    d_from = _parse_iso_date(payload.from_date, "from_date")
    d_to = _parse_iso_date(payload.to_date, "to_date")
    ip = req.client.host if req and req.client else None

    try:
        return sync_from_tcs_api(
            db=db,
            from_date=d_from,
            to_date=d_to,
            current_user=current_user,
            acc_site_id=payload.acc_site_id or TCS_ION_DEFAULT_ACC_SITE_ID,
            tran_site_id=payload.tran_site_id or TCS_ION_DEFAULT_TRAN_SITE_ID,
            force_resync=payload.force_resync,
            ip_address=ip,
        )
    except RuntimeError as e:
        raise HTTPException(status_code=409, detail=str(e))
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"TCS iON API sync failed: {str(e)}")


@router.post("/ensure-date")
def ensure_date_synced(
    payload: TCSEnsureDateRequest,
    req: Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    SQLite Cache-First + TCS iON API Fallback for any selected date:
    1. Checks SQLite api_sync_logs for Day Book, AP, and AR on target_date.
    2. If all 3 are already cached, returns immediately with 0 external API calls.
    3. If any dataset is missing/incomplete, fetches only missing datasets from TCS iON
       using YYYY-MM-DD (fromDateBinding/toDateBinding for Day Book, fromDate/toDate for AP/AR)
       and stores them in SQLite before returning.
    """
    d_target = _parse_iso_date(payload.target_date, "target_date")
    ip = req.client.host if req and req.client else None
    ds_filter = [payload.dataset] if payload.dataset in ("Day Book", "AP", "AR") else None
    try:
        return sync_from_tcs_api(
            db=db,
            from_date=d_target,
            to_date=d_target,
            current_user=current_user,
            acc_site_id=payload.acc_site_id or TCS_ION_DEFAULT_ACC_SITE_ID,
            tran_site_id=payload.tran_site_id or TCS_ION_DEFAULT_TRAN_SITE_ID,
            force_resync=False,
            ip_address=ip,
            datasets_filter=ds_filter,
            recheck_empty=True,
        )
    except RuntimeError as e:
        return {"status": "InProgress", "message": str(e), "api_calls_made": 0}
    except ValueError as e:
        return {"status": "Unavailable", "message": str(e), "api_calls_made": 0}
    except Exception as e:
        return {"status": "Unavailable", "message": f"TCS API sync failed: {str(e)}", "api_calls_made": 0}


@router.post("/ensure-today")
def ensure_today_synced(
    req: Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Ensure today's date (Day Book + AP + AR) is synced from TCS iON API.
    If today's date is already in api_sync_logs, returns immediately with 0 TCS API calls.
    """
    today = date.today()
    ip = req.client.host if req and req.client else None
    try:
        return sync_from_tcs_api(
            db=db,
            from_date=today,
            to_date=today,
            current_user=current_user,
            acc_site_id=TCS_ION_DEFAULT_ACC_SITE_ID,
            tran_site_id=TCS_ION_DEFAULT_TRAN_SITE_ID,
            force_resync=False,
            ip_address=ip,
        )
    except RuntimeError as e:
        return {"status": "InProgress", "message": str(e), "api_calls_made": 0}
    except Exception as e:
        return {"status": "Unavailable", "message": f"Auto-sync skipped: {str(e)}", "api_calls_made": 0}


@router.get("/default-date")
def get_default_view_date(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Return today's date if synced with records, otherwise the latest synced date with records.
    Ensures tables show 1 specific date by default instead of combining all historical dates.
    """
    today_str = date.today().strftime("%Y-%m-%d")
    today_has_data = (
        db.query(ApiSyncLog)
        .filter(
            ApiSyncLog.sync_date == today_str,
            ApiSyncLog.status == "Success",
            ApiSyncLog.records_fetched > 0,
        )
        .first()
    )
    if today_has_data:
        return {"default_date": today_str}

    latest_log = (
        db.query(ApiSyncLog)
        .filter(ApiSyncLog.status == "Success", ApiSyncLog.records_fetched > 0)
        .order_by(desc(ApiSyncLog.synced_at), desc(ApiSyncLog.sync_date))
        .first()
    )
    return {"default_date": latest_log.sync_date if latest_log else today_str}


@router.get("/history")
def get_tcs_sync_history(
    page: int = Query(1, ge=1),
    page_size: int = Query(15, ge=1, le=200),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    """
    List paginated synced dates (1 row per sync_date combining Day Book + AP + AR),
    including who synced it, exact timestamp, and total_sync_hits (1 sync session = 1 hit).
    """
    all_logs = (
        db.query(ApiSyncLog)
        .order_by(desc(ApiSyncLog.synced_at), desc(ApiSyncLog.sync_date))
        .all()
    )

    # Count 1 hit per distinct sync batch (where all 3 APIs are fetched together as 1 sync)
    distinct_batches = {l.batch_id for l in all_logs if l.batch_id is not None}
    total_sync_hits = len(distinct_batches)

    # Compute exact per-date record counts so Sync History matches Register tabs 1:1
    db_date_counts: dict = {}
    for (v_dt,) in db.query(DayBookRecord.voucher_date).all():
        p = parse_date_only(v_dt)
        if p:
            iso = p.strftime("%Y-%m-%d")
            db_date_counts[iso] = db_date_counts.get(iso, 0) + 1

    ap_date_counts: dict = {}
    for inv_dt, raw_j in db.query(APRecord.invoice_date, APRecord.raw_data_json).all():
        eff = _extract_raw_voucher_date(raw_j) or inv_dt
        p = parse_date_only(eff)
        if p:
            iso = p.strftime("%Y-%m-%d")
            ap_date_counts[iso] = ap_date_counts.get(iso, 0) + 1

    ar_date_counts: dict = {}
    for (raw_j,) in db.query(ARRecord.raw_data_json).all():
        eff = _extract_raw_voucher_date(raw_j)
        p = parse_date_only(eff)
        if p:
            iso = p.strftime("%Y-%m-%d")
            ar_date_counts[iso] = ar_date_counts.get(iso, 0) + 1

    # Group by (sync_date, acc_site_id, tran_site_id) -> 1 clean row per date
    grouped: dict = {}
    for l in all_logs:
        key = (l.sync_date, l.acc_site_id, l.tran_site_id)
        if key not in grouped:
            grouped[key] = {
                "sync_date": l.sync_date,
                "acc_site_id": l.acc_site_id,
                "tran_site_id": l.tran_site_id,
                "daybook_count": db_date_counts.get(l.sync_date, 0),
                "ap_count": ap_date_counts.get(l.sync_date, 0),
                "ar_count": ar_date_counts.get(l.sync_date, 0),
                "duplicates_skipped": 0,
                "status": l.status,
                "synced_by": l.synced_by,
                "synced_at": l.synced_at,
                "batch_id": l.batch_id,
            }
        entry = grouped[key]
        if l.synced_at and (not entry["synced_at"] or l.synced_at > entry["synced_at"]):
            entry["synced_at"] = l.synced_at
            entry["synced_by"] = l.synced_by

    rows = list(grouped.values())
    total = len(rows)
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1
    offset = (page - 1) * page_size
    page_rows = rows[offset:offset + page_size]

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "total_sync_hits": total_sync_hits,
        "items": [
            {
                "sync_date": r["sync_date"],
                "acc_site_id": r["acc_site_id"],
                "tran_site_id": r["tran_site_id"],
                "daybook_count": r["daybook_count"],
                "ap_count": r["ap_count"],
                "ar_count": r["ar_count"],
                "duplicates_skipped": r["duplicates_skipped"],
                "status": r["status"],
                "synced_by": r["synced_by"],
                "synced_at": r["synced_at"].strftime("%d-%b-%Y %I:%M:%S %p") if r["synced_at"] else "—",
            }
            for r in page_rows
        ],
    }

