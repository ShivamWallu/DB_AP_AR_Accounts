from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.auth import require_admin
from app.database import get_db
from app.models import User
from app.services.retention_service import run_retention_lifecycle, list_backup_archives

router = APIRouter(prefix="/api/retention", tags=["Retention & Archival"])


class RetentionRunRequest(BaseModel):
    dry_run: bool = True


@router.get("/preview")
def preview_retention(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    """Safe dry_run=True preview of which months will be archived and which >24m zips will be deleted."""
    try:
        return run_retention_lifecycle(db, dry_run=True, triggered_by=current_user.username)
    except RuntimeError as e:
        raise HTTPException(status_code=409, detail=str(e))


@router.post("/run")
def execute_retention(
    payload: RetentionRunRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    """Run retention lifecycle (defaults to dry_run=True; pass dry_run=false to archive & clean SQLite)."""
    try:
        return run_retention_lifecycle(
            db, dry_run=payload.dry_run, triggered_by=current_user.username
        )
    except RuntimeError as e:
        raise HTTPException(status_code=409, detail=str(e))


@router.get("/archives")
def get_archives(current_user: User = Depends(require_admin)):
    """List monthly .zip archives stored in backups/."""
    return {"archives": list_backup_archives()}

