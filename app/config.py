import os
import secrets
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

DATA_DIR = BASE_DIR / "data_files"
UPLOAD_DIR = BASE_DIR / "uploads"

DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR / 'excel_system.db'}")
_env_secret = os.getenv("SECRET_KEY", "").strip()
if not _env_secret:
    print("[SECURITY WARNING] SECRET_KEY not set in .env; using ephemeral runtime key.")
    _env_secret = secrets.token_urlsafe(48)
SECRET_KEY = _env_secret
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60 * 24))

# CORS & API Docs Security Settings
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "CORS_ORIGINS",
        "http://127.0.0.1:8000,http://localhost:8000,https://daybook.khandelia.online",
    ).split(",")
    if o.strip()
]
ENABLE_API_DOCS = os.getenv("ENABLE_API_DOCS", "false").lower() == "true"

# Optional Bootstrap Credentials (only seeded from .env on fresh DB; never hardcoded)
ADMIN_DEFAULT_USER = os.getenv("ADMIN_DEFAULT_USER", "admin")
ADMIN_DEFAULT_PASSWORD = os.getenv("ADMIN_DEFAULT_PASSWORD", "")
EMPLOYEE_DEFAULT_USER = os.getenv("EMPLOYEE_DEFAULT_USER", "akhtar")
EMPLOYEE_DEFAULT_PASSWORD = os.getenv("EMPLOYEE_DEFAULT_PASSWORD", "")


# ==============================================================================
# EMAIL SERVICE CONFIGURATION (GMAIL SMTP & HTTPS RELAY - FROM .env ONLY)
# ==============================================================================
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
EMAIL_FROM = os.getenv("EMAIL_FROM", "")
TEST_EMAIL = os.getenv("TEST_EMAIL", "")

# HTTPS Webhook Relay (configured via .env)
GMAIL_WEBHOOK_URL = os.getenv("GMAIL_WEBHOOK_URL", "")
OTP_EXPIRE_MINUTES = 10

# ==============================================================================
# TCS iON API INTEGRATION CONFIGURATION
# ==============================================================================
TCS_ION_BASE_URL = os.getenv(
    "TCS_ION_BASE_URL",
    "https://training.tcsion.com/iONBizServices/iONWebService"
)
TCS_ION_SERVICE_KEY = os.getenv("TCS_ION_SERVICE_KEY", "")
TCS_ION_USER_TOKEN = os.getenv("TCS_ION_USER_TOKEN", "")
TCS_ION_DAYBOOK_API_KEY = os.getenv("TCS_ION_DAYBOOK_API_KEY", "")
TCS_ION_AP_API_KEY = os.getenv("TCS_ION_AP_API_KEY", "")
TCS_ION_AR_API_KEY = os.getenv("TCS_ION_AR_API_KEY", "")
TCS_ION_DEFAULT_ACC_SITE_ID = os.getenv("TCS_ION_DEFAULT_ACC_SITE_ID", "3")
TCS_ION_DEFAULT_TRAN_SITE_ID = os.getenv("TCS_ION_DEFAULT_TRAN_SITE_ID", "3")
TCS_ION_TIMEOUT_SECONDS = int(os.getenv("TCS_ION_TIMEOUT_SECONDS", 120))
TCS_ION_MAX_DAYS_PER_SYNC = int(os.getenv("TCS_ION_MAX_DAYS_PER_SYNC", 31))

# ==============================================================================
# 24-MONTH RETENTION & ZIP ARCHIVAL LIFECYCLE
# ==============================================================================
BACKUPS_DIR = BASE_DIR / "backups"
BACKUPS_DIR.mkdir(exist_ok=True, parents=True)
RETENTION_LIVE_MONTHS = int(os.getenv("RETENTION_LIVE_MONTHS", 3))       # Current + last 2 completed months
RETENTION_ARCHIVE_MONTHS = int(os.getenv("RETENTION_ARCHIVE_MONTHS", 24)) # 2-year ZIP retention
RETENTION_AUTO_ENABLED = os.getenv("RETENTION_AUTO_ENABLED", "false").lower() == "true"


