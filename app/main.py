import os
import threading
import time
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from app.database import engine, Base, SessionLocal, init_db
from app.auth import init_default_users
from app.routers import (
    auth_router, data_router,
    dashboard_router, imports_router, audit_router, export_router,
    tcs_sync_router, retention_router
)
from app.models import ImportBatch, User, DayBookRecord
from app.services.upload_service import cleanup_old_batches
from app.services.retention_service import run_retention_lifecycle
from app.config import BASE_DIR, RETENTION_AUTO_ENABLED, CORS_ORIGINS, ENABLE_API_DOCS

# Ensure DB tables and default users exist immediately
init_db()
_db_init = SessionLocal()
try:
    init_default_users(_db_init)
    cleanup_old_batches(_db_init, max_retained_batches=14)
    # Backfill voucher_date_range for existing batches if needed
    existing_batches = _db_init.query(ImportBatch).all()
    for eb in existing_batches:
        if not eb.voucher_date_range:
            first_db_rec = _db_init.query(DayBookRecord).filter(DayBookRecord.batch_id == eb.id, DayBookRecord.voucher_date.isnot(None)).first()
            if first_db_rec and first_db_rec.voucher_date:
                eb.voucher_date_range = first_db_rec.voucher_date
            else:
                eb.voucher_date_range = eb.upload_date_str
    _db_init.commit()
finally:
    _db_init.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize database tables
    Base.metadata.create_all(bind=engine)
    
    # Initialize default demo users (Admin and Employee)
    db = SessionLocal()
    try:
        init_default_users(db)
        # Enforce max 14 batches retention on startup
        cleanup_old_batches(db, max_retained_batches=14)
    finally:
        db.close()

    # Daily automated retention & archival background worker (when RETENTION_AUTO_ENABLED=true)
    stop_event = threading.Event()

    def _retention_worker():
        while not stop_event.is_set():
            if RETENTION_AUTO_ENABLED:
                w_db = SessionLocal()
                try:
                    run_retention_lifecycle(w_db, dry_run=False, triggered_by="AutoScheduler")
                except Exception as exc:
                    print(f"Retention scheduler error: {exc}")
                finally:
                    w_db.close()
            # Sleep 24 hours (or exit early on shutdown)
            stop_event.wait(86400)

    worker_thread = threading.Thread(target=_retention_worker, daemon=True, name="retention-scheduler")
    worker_thread.start()

    yield
    stop_event.set()
    data_router.close_all_sse_streams()

app = FastAPI(
    title="Excel Data Management, Filtering & Historical Log System",
    description="Enterprise Web-Based Excel Data Management & Analysis System for Day Book, AP, and AR",
    version="1.0.0",
    docs_url="/docs" if ENABLE_API_DOCS else None,
    redoc_url="/redoc" if ENABLE_API_DOCS else None,
    openapi_url="/openapi.json" if ENABLE_API_DOCS else None,
    lifespan=lifespan
)

# CORS Configuration (strictly scoped to configured origins)
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
    return response

# Include Routers
app.include_router(auth_router.router)
app.include_router(data_router.router)
app.include_router(dashboard_router.router)
app.include_router(imports_router.router)
app.include_router(audit_router.router)
app.include_router(export_router.router)
app.include_router(tcs_sync_router.router)
app.include_router(retention_router.router)

# Mount Static Files
static_path = BASE_DIR / "static"
static_path.mkdir(exist_ok=True, parents=True)
app.mount("/static", StaticFiles(directory=str(static_path)), name="static")

@app.get("/")
def read_root():
    return FileResponse(str(static_path / "index.html"))
