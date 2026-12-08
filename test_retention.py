import json
import tempfile
import unittest
import zipfile
from datetime import date, datetime
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.database import Base
from app.models import (
    ImportBatch,
    DayBookRecord,
    APRecord,
    ARRecord,
    AuditLog,
    VoucherVerification,
    ApiSyncLog,
)
from app.services.retention_service import compute_cutoffs, run_retention_lifecycle


class TestRetentionLifecycle(unittest.TestCase):
    def setUp(self):
        self.tmpdir = tempfile.TemporaryDirectory()
        self.backups_dir = Path(self.tmpdir.name) / "backups"
        self.backups_dir.mkdir(parents=True, exist_ok=True)
        self.engine = create_engine("sqlite:///:memory:")
        Base.metadata.create_all(bind=self.engine)
        Session = sessionmaker(bind=self.engine)
        self.db = Session()

        batch = ImportBatch(
            batch_code="BATCH-TEST-001",
            upload_date_str="08-Dec-2026",
            upload_time_str="12:00:00 PM",
            status="Completed",
        )
        self.db.add(batch)
        self.db.flush()

        # Live months (Oct, Nov, Dec 2026) -> MUST stay in SQLite
        for idx, (vdt, sdate) in enumerate([("15/12/2026", "2026-12-15"), ("10/11/2026", "2026-11-10"), ("05/10/2026", "2026-10-05")]):
            self.db.add(DayBookRecord(
                batch_id=batch.id, row_hash=f"live_db_{idx}", voucher_number=f"LIVE-{idx}",
                voucher_date=vdt, transaction_site="KOGMU1", created_by="akhtar", approved_by="admin",
                raw_data_json=json.dumps({"Voucher Date": vdt}),
            ))
            self.db.add(ApiSyncLog(sync_date=sdate, dataset_type="Day Book", acc_site_id="3", tran_site_id="3", status="Success"))

        # Old months (Aug, Sep 2026) -> MUST be archived to ZIP and removed from SQLite
        for idx, (vdt, sdate, ts) in enumerate([
            ("20/09/2026", "2026-09-20", datetime(2026, 9, 20, 10, 0)),
            ("12/08/2026", "2026-08-12", datetime(2026, 8, 12, 10, 0)),
        ]):
            vno = f"OLD-VNO-{idx}"
            self.db.add(DayBookRecord(
                batch_id=batch.id, row_hash=f"old_db_{idx}", voucher_number=vno,
                voucher_date=vdt, transaction_site="KOGMU1", created_by="akhtar", approved_by="admin",
                voucher_status="Posted", raw_data_json=json.dumps({"Voucher Date": vdt, "Total Amount in Domestic Currency": 5000}),
            ))
            self.db.add(APRecord(
                batch_id=batch.id, row_hash=f"old_ap_{idx}", voucher_number=vno,
                accounting_site_code="KOGMU1", total_voucher_amount=5000.0,
                raw_data_json=json.dumps({"Voucher Date": vdt}),
            ))
            self.db.add(ARRecord(
                batch_id=batch.id, row_hash=f"old_ar_{idx}", voucher_number=f"AR-{idx}",
                accounting_site_code="KOGMU1", net_amount=2500.0,
                raw_data_json=json.dumps({"Voucher Date": vdt}),
            ))
            self.db.add(VoucherVerification(
                dataset_type="master", identifier_key=f"voucher_verified_master_{vno}",
                voucher_number=vno, verified_by="Akhtar Ali", verified_by_username="akhtar",
                date_str=vdt, timestamp_str="10:30 AM",
            ))
            self.db.add(AuditLog(
                user_username="akhtar", user_role="Employee", action="Voucher Verified",
                status="Success", details=f"Verified {vno}", timestamp=ts,
            ))
            self.db.add(ApiSyncLog(sync_date=sdate, dataset_type="Day Book", acc_site_id="3", tran_site_id="3", status="Success"))

        # Existing ZIPs: one >24m old (2024-11), one <24m old (2025-01)
        (self.backups_dir / "archive_2024_11.zip").write_bytes(b"oldzip")
        (self.backups_dir / "archive_2025_01.zip").write_bytes(b"keepzip")
        self.db.commit()

    def tearDown(self):
        self.db.close()
        self.tmpdir.cleanup()

    def test_cutoffs(self):
        c = compute_cutoffs(date(2026, 12, 8))
        self.assertEqual(c["current_month"], "2026-12")
        self.assertEqual(c["live_min_month"], "2026-10")
        self.assertEqual(c["archive_min_month"], "2024-12")

    def test_dry_run_and_live_archival_and_24m_cleanup(self):
        ref = date(2026, 12, 8)

        # 1. Dry run must not delete anything
        preview = run_retention_lifecycle(self.db, dry_run=True, reference_date=ref, backups_dir=self.backups_dir)
        self.assertTrue(preview["dry_run"])
        self.assertEqual([m["month"] for m in preview["months_to_archive"]], ["2026-08", "2026-09"])
        self.assertEqual([a["filename"] for a in preview["archives_to_delete"]], ["archive_2024_11.zip"])
        self.assertEqual(self.db.query(DayBookRecord).count(), 5)
        self.assertTrue((self.backups_dir / "archive_2024_11.zip").exists())

        # 2. Live run archives Aug & Sep, keeps Oct-Dec, deletes >24m zip
        res = run_retention_lifecycle(self.db, dry_run=False, reference_date=ref, backups_dir=self.backups_dir)
        self.assertFalse(res["dry_run"])
        self.assertEqual(self.db.query(DayBookRecord).count(), 3)
        self.assertEqual(self.db.query(APRecord).count(), 0)
        self.assertEqual(self.db.query(ARRecord).count(), 0)

        # Verify ApiSyncLog marked Archived (not deleted)
        sep_sync = self.db.query(ApiSyncLog).filter(ApiSyncLog.sync_date == "2026-09-20").first()
        self.assertEqual(sep_sync.status, "Archived")

        # Verify ZIP integrity & contents
        for fname in ("archive_2026_08.zip", "archive_2026_09.zip"):
            zpath = self.backups_dir / fname
            self.assertTrue(zpath.exists())
            with zipfile.ZipFile(zpath, "r") as zf:
                self.assertIsNone(zf.testzip())
                names = set(zf.namelist())
                for req_file in (
                    "manifest.json", "daybook.csv", "daybook.json",
                    "ap.csv", "ap.json", "ar.csv", "ar.json",
                    "consolidated_ledger.csv", "consolidated_ledger.json",
                    "audit_logs.csv", "audit_logs.json",
                ):
                    self.assertIn(req_file, names)
                db_json = json.loads(zf.read("daybook.json").decode("utf-8"))
                self.assertEqual(db_json[0]["verified_by"], "Akhtar Ali")
                self.assertEqual(db_json[0]["approved_by"], "admin")
                self.assertEqual(db_json[0]["created_by"], "akhtar")

        # Verify 24-month auto-delete
        self.assertFalse((self.backups_dir / "archive_2024_11.zip").exists())
        self.assertTrue((self.backups_dir / "archive_2025_01.zip").exists())
        del_audit = self.db.query(AuditLog).filter(AuditLog.action == "24-Month Archive Auto-Deleted").first()
        self.assertIsNotNone(del_audit)

        # 3. Idempotent second run
        res2 = run_retention_lifecycle(self.db, dry_run=False, reference_date=ref, backups_dir=self.backups_dir)
        self.assertEqual(res2["months_to_archive"], [])
        self.assertEqual(res2["archives_to_delete"], [])


if __name__ == "__main__":
    unittest.main()

