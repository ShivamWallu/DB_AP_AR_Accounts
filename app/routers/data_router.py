import asyncio
import json
import threading
from datetime import datetime, date
from typing import Optional, List, Dict, Any
import jwt
from fastapi import APIRouter, Depends, Query, HTTPException, Request, status
from fastapi.responses import StreamingResponse
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.config import SECRET_KEY, ALGORITHM
from app.database import get_db
from app.models import User, ImportBatch, VoucherVerification, ApiSyncLog
from app.schemas import (
    PaginatedResponse, DayBookRecordResponse, APRecordResponse, ARRecordResponse,
    FilterOptionsResponse, ToggleVerificationRequest, VerificationListResponse
)
from app.auth import get_current_user
from app.excel_parser import format_date_dd_mmm_yyyy
from app.services.query_service import (
    query_daybook, query_ap, query_ar, query_master_360, get_filter_options,
    get_cross_referenced_voucher, get_daybook_dashboard_stats
)
from app.services.audit_service import log_activity

router = APIRouter(prefix="/api/data", tags=["Data Management"])

# Thread-safe SSE subscriber registry for real-time multi-user verification broadcast
_sse_subscribers: List[tuple] = []  # List of (asyncio.AbstractEventLoop, asyncio.Queue)
_sse_lock = threading.Lock()
_sse_shutdown_event = threading.Event()


def close_all_sse_streams() -> None:
    """Signal all open SSE streams to close immediately on server shutdown/reload."""
    _sse_shutdown_event.set()
    with _sse_lock:
        subs = list(_sse_subscribers)
    for loop, q in subs:
        try:
            loop.call_soon_threadsafe(q.put_nowait, None)
        except Exception:
            pass


def _broadcast_verification_event(event_payload: Dict[str, Any]) -> None:
    """Broadcast verification state change instantaneously to all connected SSE clients."""
    msg = f"data: {json.dumps(event_payload, default=str)}\n\n"
    with _sse_lock:
        subs = list(_sse_subscribers)
    for loop, q in subs:
        try:
            loop.call_soon_threadsafe(q.put_nowait, msg)
        except Exception:
            pass

@router.get("/filters", response_model=FilterOptionsResponse)
def get_filters(
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_filter_options(db, date_from=date_from, date_to=date_to)

def _resolve_batch_id(db: Session, batch_id: Optional[str], dataset_type: Optional[str] = None) -> Optional[int]:
    """
    Smart Batch Resolution:
    - Since Batch dropdown is removed and data comes from TCS APIs (potentially across multiple syncs),
      omitted/'all' returns None so all synced registers link cleanly across sync sessions.
    - If specific numeric ID -> returns integer ID.
    """
    if not batch_id or not str(batch_id).strip():
        return None
    if str(batch_id).strip().lower() in ("all", "all_batches", "0", "-1"):
        return None
    try:
        return int(batch_id)
    except (ValueError, TypeError):
        return None

def _resolve_date_range(db: Session, date_from: Optional[str], date_to: Optional[str]) -> tuple:
    """
    Always enforce date-wise viewing: if both date_from and date_to are omitted,
    default to today (if synced with data) or the latest synced date in ApiSyncLog.
    Prevents ever dumping the entire multi-year DB into memory at once.
    """
    if (date_from and date_from.strip()) or (date_to and date_to.strip()):
        return date_from, date_to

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
        return today_str, today_str

    latest_log = (
        db.query(ApiSyncLog)
        .filter(ApiSyncLog.status == "Success", ApiSyncLog.records_fetched > 0)
        .order_by(ApiSyncLog.synced_at.desc(), ApiSyncLog.sync_date.desc())
        .first()
    )
    if latest_log:
        return latest_log.sync_date, latest_log.sync_date
    return None, None


@router.get("/master")
def get_master_360_records(
    page: int = Query(1, ge=1),
    page_size: int = Query(15, ge=1, le=1000000),
    search: Optional[str] = None,
    site: Optional[str] = None,
    voucher_type: Optional[str] = None,
    register_type: Optional[str] = None,
    approved_by: Optional[str] = None,
    batch_id: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    verify_status: Optional[str] = None,
    sort_by: str = "id",
    sort_order: str = "desc",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b_id = None if ((date_from or date_to) and not batch_id) else _resolve_batch_id(db, batch_id)
    eff_from, eff_to = _resolve_date_range(db, date_from, date_to)
    total, records = query_master_360(
        db, page=page, page_size=page_size, search=search,
        site=site, voucher_type=voucher_type, register_type=register_type,
        approved_by=approved_by, batch_id=b_id, date_from=eff_from, date_to=eff_to,
        verify_status=verify_status, sort_by=sort_by, sort_order=sort_order
    )
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "items": records
    }

@router.get("/daybook/stats")
def get_daybook_stats(
    batch_id: Optional[str] = None,
    site: Optional[str] = None,
    voucher_type: Optional[str] = None,
    approved_by: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    search: Optional[str] = None,
    voucher_status: Optional[str] = None,
    party_code: Optional[str] = None,
    created_date: Optional[str] = None,
    approved_date: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b_id = None if ((date_from or date_to) and not batch_id) else _resolve_batch_id(db, batch_id, "daybook")
    eff_from, eff_to = _resolve_date_range(db, date_from, date_to)
    return get_daybook_dashboard_stats(
        db, batch_id=b_id, site=site, voucher_type=voucher_type,
        approved_by=approved_by, date_from=eff_from, date_to=eff_to,
        search=search, voucher_status=voucher_status, party_code=party_code,
        created_date=created_date, approved_date=approved_date
    )

@router.get("/daybook", response_model=PaginatedResponse)
def get_daybook_records(
    page: int = Query(1, ge=1),
    page_size: int = Query(15, ge=1, le=1000000),
    search: Optional[str] = None,
    site: Optional[str] = None,
    voucher_type: Optional[str] = None,
    approved_by: Optional[str] = None,
    batch_id: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    verify_status: Optional[str] = None,
    validation_status: Optional[str] = None,
    voucher_status: Optional[str] = None,
    party_code: Optional[str] = None,
    created_date: Optional[str] = None,
    approved_date: Optional[str] = None,
    sort_by: str = "id",
    sort_order: str = "asc",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b_id = None if ((date_from or date_to) and not batch_id) else _resolve_batch_id(db, batch_id, "daybook")
    eff_from, eff_to = _resolve_date_range(db, date_from, date_to)
    total, records = query_daybook(
        db, page=page, page_size=page_size, search=search,
        site=site, voucher_type=voucher_type, approved_by=approved_by, batch_id=b_id,
        date_from=eff_from, date_to=eff_to, verify_status=verify_status,
        validation_status=validation_status, voucher_status=voucher_status,
        party_code=party_code, created_date=created_date, approved_date=approved_date,
        sort_by=sort_by, sort_order=sort_order
    )
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1

    items = []
    for r in records:
        raw_dict = json.loads(r.raw_data_json) if r.raw_data_json else {}
        item = {**raw_dict}
        item["id"] = r.id
        item["batch_id"] = r.batch_id
        item["validation_status"] = r.validation_status or "Pending / Check Dates"
        # Standard snake_case compatibility aliases
        item["transaction_site"] = r.transaction_site or item.get("Transaction Site")
        item["voucher_number"] = r.voucher_number or item.get("Voucher Number")
        item["voucher_date"] = format_date_dd_mmm_yyyy(r.voucher_date or item.get("Voucher Date"))
        item["voucher_type"] = r.voucher_type or item.get("Voucher Type")
        item["voucher_status"] = r.voucher_status or item.get("Voucher Status")
        item["party_code"] = r.party_code or item.get("Party Code")
        item["party_description"] = r.party_description or item.get("Party Description")
        item["account_description"] = r.account_description or item.get("Account Description")
        item["narration"] = r.narration or item.get("Narration")
        item["created_by"] = r.created_by or item.get("Created By")
        item["approved_by"] = r.approved_by or item.get("Approved By")
        item["created_date_raw"] = format_date_dd_mmm_yyyy(r.created_date_raw or item.get("Created Date"))
        item["approved_date_raw"] = format_date_dd_mmm_yyyy(r.approved_date_raw or item.get("Approved Date"))
        item["created_date"] = format_date_dd_mmm_yyyy(r.created_date_raw or item.get("Created Date"))
        item["approved_date"] = format_date_dd_mmm_yyyy(r.approved_date_raw or item.get("Approved Date"))
        items.append(item)

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "items": items
    }

@router.get("/ap", response_model=PaginatedResponse)
def get_ap_records(
    page: int = Query(1, ge=1),
    page_size: int = Query(15, ge=1, le=1000000),
    search: Optional[str] = None,
    site: Optional[str] = None,
    voucher_type: Optional[str] = None,
    voucher_subtype: Optional[str] = None,
    approved_by: Optional[str] = None,
    batch_id: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    verify_status: Optional[str] = None,
    sort_by: str = "id",
    sort_order: str = "desc",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b_id = None if ((date_from or date_to) and not batch_id) else _resolve_batch_id(db, batch_id, "ap")
    eff_from, eff_to = _resolve_date_range(db, date_from, date_to)
    total, records = query_ap(
        db, page=page, page_size=page_size, search=search,
        site=site, voucher_type=voucher_type, voucher_subtype=voucher_subtype,
        approved_by=approved_by, batch_id=b_id, date_from=eff_from, date_to=eff_to,
        verify_status=verify_status, sort_by=sort_by, sort_order=sort_order
    )
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1
    items = [APRecordResponse(**r) for r in records]

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "items": items
    }

@router.get("/ar", response_model=PaginatedResponse)
def get_ar_records(
    page: int = Query(1, ge=1),
    page_size: int = Query(15, ge=1, le=1000000),
    search: Optional[str] = None,
    site: Optional[str] = None,
    voucher_type: Optional[str] = None,
    voucher_subtype: Optional[str] = None,
    approved_by: Optional[str] = None,
    batch_id: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    verify_status: Optional[str] = None,
    sort_by: str = "id",
    sort_order: str = "desc",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    b_id = None if ((date_from or date_to) and not batch_id) else _resolve_batch_id(db, batch_id, "ar")
    eff_from, eff_to = _resolve_date_range(db, date_from, date_to)
    total, records = query_ar(
        db, page=page, page_size=page_size, search=search,
        site=site, voucher_type=voucher_type, voucher_subtype=voucher_subtype,
        approved_by=approved_by, batch_id=b_id, date_from=eff_from, date_to=eff_to,
        verify_status=verify_status, sort_by=sort_by, sort_order=sort_order
    )
    total_pages = (total + page_size - 1) // page_size if total > 0 else 1
    items = [ARRecordResponse(**r) for r in records]

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "items": items
    }

@router.get("/cross-reference/{voucher_no:path}")
def cross_reference(
    voucher_no: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_cross_referenced_voucher(db, voucher_no)


def _format_verifier_name(name: Optional[str], role: Optional[str] = None) -> str:
    clean = (name or "").strip()
    if clean.lower() in ("system administrator", "administrator", "system admin"):
        return "Admin"
    if not clean and (role or "").strip().lower() == "admin":
        return "Admin"
    return clean or "Authorized Verifier"


@router.get("/verifications/stream")
async def stream_verifications(
    request: Request,
    token: str = Query(..., description="JWT access token for EventSource"),
    db: Session = Depends(get_db),
):
    """Server-Sent Events (SSE) stream pushing real-time verification changes to all active users."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: Optional[str] = payload.get("sub")
        if not username:
            raise HTTPException(status_code=401, detail="Invalid token")
        user = db.query(User).filter(User.username == username).first()
        if not user or not user.is_active:
            raise HTTPException(status_code=401, detail="Unauthorized")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    loop = asyncio.get_running_loop()
    queue: asyncio.Queue = asyncio.Queue(maxsize=200)
    entry = (loop, queue)
    with _sse_lock:
        _sse_subscribers.append(entry)

    async def event_generator():
        last_ping = asyncio.get_event_loop().time()
        try:
            yield f"data: {json.dumps({'type': 'connected'})}\n\n"
            while not _sse_shutdown_event.is_set():
                if await request.is_disconnected():
                    break
                try:
                    msg = await asyncio.wait_for(queue.get(), timeout=1.0)
                    if msg is None:
                        break
                    yield msg
                except asyncio.TimeoutError:
                    now_t = asyncio.get_event_loop().time()
                    if now_t - last_ping >= 15.0:
                        last_ping = now_t
                        yield ": keep-alive\n\n"
        finally:
            with _sse_lock:
                if entry in _sse_subscribers:
                    _sse_subscribers.remove(entry)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@router.get("/verifications", response_model=VerificationListResponse)
def get_verifications(
    dataset_type: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Returns all active server-persisted verifications across all vouchers.
    Enables live dynamic sync for all logged-in accounts.
    """
    query = db.query(VoucherVerification)
    if dataset_type and dataset_type != "all":
        query = query.filter(VoucherVerification.dataset_type == dataset_type)
    
    rows = query.order_by(VoucherVerification.created_at.desc()).all()
    result = {}
    for r in rows:
        display_name = _format_verifier_name(r.verified_by, r.user_role)
        verif_data = {
            "verified_by": display_name,
            "verified_by_username": r.verified_by_username or "",
            "role": r.user_role or "User",
            "timestamp": r.timestamp_str or "",
            "date": format_date_dd_mmm_yyyy(r.date_str) or "",
            "voucher_number": r.voucher_number,
            "dataset_type": r.dataset_type,
            "record_id": r.record_id
        }
        result[r.identifier_key] = verif_data
        
        # Also index by plain voucher number and generic key for cross-dataset matching
        if r.voucher_number and str(r.voucher_number).strip() not in ("—", "-", "null", "None", ""):
            v_str = str(r.voucher_number).strip()
            result[f"voucher_{v_str}"] = verif_data
            result[f"voucher_verified_master_{v_str}"] = verif_data
            result[f"voucher_verified_daybook_{v_str}"] = verif_data
            result[f"voucher_verified_ap_{v_str}"] = verif_data
            result[f"voucher_verified_ar_{v_str}"] = verif_data

    return {
        "verifications": result,
        "total": len(rows)
    }


@router.post("/verify")
def toggle_verification(
    payload: ToggleVerificationRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Atomically toggles verification for a voucher record in the central database.
    Updates in real-time for all connected users.
    """
    v_no = payload.voucher_number
    if v_no in ("—", "-", "null", "None", ""):
        v_no = None
    
    ident = v_no if v_no else str(payload.record_id or "0")
    key = f"voucher_verified_{payload.dataset_type}_{ident}"
    user_name = _format_verifier_name(current_user.full_name or current_user.username, current_user.role)
    
    # Check if verification already exists
    if v_no:
        existing = db.query(VoucherVerification).filter(
            (VoucherVerification.identifier_key == key) |
            (VoucherVerification.voucher_number == v_no)
        ).first()
    else:
        existing = db.query(VoucherVerification).filter(
            VoucherVerification.identifier_key == key
        ).first()

    now = datetime.now()
    time_str = now.strftime("%I:%M %p")
    date_str = now.strftime("%d/%b/%Y")

    if existing:
        # If client explicitly requested 'verify', never accidentally unverify!
        if (payload.action or "").strip().lower() == "verify":
            existing_display = _format_verifier_name(existing.verified_by, existing.user_role)
            return {
                "status": "verified",
                "identifier_key": existing.identifier_key,
                "voucher_number": existing.voucher_number,
                "record_id": existing.record_id,
                "dataset_type": existing.dataset_type,
                "data": {
                    "verified_by": existing_display,
                    "verified_by_username": existing.verified_by_username or "",
                    "role": existing.user_role or "User",
                    "timestamp": existing.timestamp_str or "",
                    "date": format_date_dd_mmm_yyyy(existing.date_str) or "",
                },
                "message": f"Already verified by {existing_display}"
            }

        # Lock & Ownership Rule: Only the original verifier OR an Admin can unverify
        is_admin = (current_user.role or "").strip().lower() == "admin"
        is_owner = (
            (existing.verified_by_username and existing.verified_by_username == current_user.username)
            or (not existing.verified_by_username and existing.verified_by == user_name)
        )
        if not is_admin and not is_owner:
            existing_display = _format_verifier_name(existing.verified_by, existing.user_role)
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Locked: Verified by {existing_display}. Only {existing_display} or an Admin can unverify this voucher."
            )

        # Toggle OFF (Unverify)
        del_vno = existing.voucher_number
        del_id = existing.record_id
        if v_no:
            db.query(VoucherVerification).filter(
                (VoucherVerification.identifier_key == key) |
                (VoucherVerification.voucher_number == v_no)
            ).delete(synchronize_session=False)
        else:
            db.delete(existing)
        db.commit()
        
        log_activity(
            db=db,
            username=current_user.username,
            role=current_user.role,
            action="Voucher Unverified",
            status="Success",
            details=f"Unverified voucher {del_vno or del_id} in {payload.dataset_type}"
        )
        unverif_resp = {
            "status": "unverified",
            "identifier_key": key,
            "voucher_number": v_no,
            "record_id": payload.record_id,
            "dataset_type": payload.dataset_type,
            "message": f"Verification unmarked for {v_no or payload.record_id}"
        }
        _broadcast_verification_event({"type": "unverified", **unverif_resp})
        return unverif_resp
    else:
        if (payload.action or "").strip().lower() == "unverify":
            return {
                "status": "unverified",
                "identifier_key": key,
                "voucher_number": v_no,
                "record_id": payload.record_id,
                "dataset_type": payload.dataset_type,
                "message": f"Verification already unmarked for {v_no or payload.record_id}"
            }
        # Toggle ON (Verify) with atomic race-condition guard
        new_verif = VoucherVerification(
            dataset_type=payload.dataset_type,
            identifier_key=key,
            voucher_number=v_no,
            record_id=payload.record_id,
            verified_by=user_name,
            verified_by_username=current_user.username,
            user_role=current_user.role,
            timestamp_str=time_str,
            date_str=date_str,
            created_at=datetime.utcnow()
        )
        try:
            db.add(new_verif)
            db.commit()
            db.refresh(new_verif)
        except IntegrityError:
            # Concurrent verify race: return the winner's confirmed record from SQLite
            db.rollback()
            winner = (
                db.query(VoucherVerification).filter(
                    (VoucherVerification.identifier_key == key) |
                    ((VoucherVerification.voucher_number == v_no) if v_no else False)
                ).first()
            )
            if winner:
                w_display = _format_verifier_name(winner.verified_by, winner.user_role)
                return {
                    "status": "verified",
                    "identifier_key": winner.identifier_key,
                    "voucher_number": winner.voucher_number,
                    "record_id": winner.record_id,
                    "dataset_type": winner.dataset_type,
                    "data": {
                        "verified_by": w_display,
                        "verified_by_username": winner.verified_by_username or "",
                        "role": winner.user_role or "User",
                        "timestamp": winner.timestamp_str or "",
                        "date": format_date_dd_mmm_yyyy(winner.date_str) or "",
                    },
                    "message": f"Already verified by {w_display}"
                }
            raise

        log_activity(
            db=db,
            username=current_user.username,
            role=current_user.role,
            action="Voucher Verified",
            status="Success",
            details=f"Verified voucher {v_no or payload.record_id} in {payload.dataset_type} as {user_name}"
        )
        verif_resp = {
            "status": "verified",
            "identifier_key": key,
            "voucher_number": v_no,
            "record_id": payload.record_id,
            "dataset_type": payload.dataset_type,
            "data": {
                "verified_by": user_name,
                "verified_by_username": current_user.username,
                "role": current_user.role,
                "timestamp": time_str,
                "date": date_str
            },
            "message": f"Successfully verified by {user_name}"
        }
        _broadcast_verification_event({"type": "verified", **verif_resp})
        return verif_resp

