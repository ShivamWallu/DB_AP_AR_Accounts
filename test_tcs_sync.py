import json
import unittest
from datetime import date
from unittest.mock import patch

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.database import Base
from app.excel_parser import DAYBOOK_COLUMNS_44
from app.models import User, DayBookRecord, APRecord, ARRecord, ApiSyncLog
from app.services.tcs_api_service import (
    _extract_rows,
    normalize_daybook_api_rows,
    normalize_ap_api_rows,
    normalize_ar_api_rows,
    check_sync_plan,
    sync_from_tcs_api,
)

SAMPLE_DAYBOOK_PAYLOAD = [
    {
        "day_book": [
            {
                "Cheque_Number": "",
                "Bank_Account_Number": "",
                "Source_/_Target": "",
                "Transaction_Site": "KOGMU1",
                "Tax_Amount_Foreign_Currency": 0,
                "Narration": "KOGMU1/FY 2026-27/BTMOL26/26846",
                "Voucher_Number": "KOGMU1/FY 2026-27/BTMOL26/26846",
                "Approved_By": "Mistique Darek",
                "Inter_Unit_Document_reference_number": "",
                "Bank_Charge_Amount_Foreign_Currency": 0,
                "Work_Flow_Comments": "",
                "Accounting_Site_Description": "Khandelia Oil and General Mills Private Limited Unit 1",
                "Service_Amount_Foreign_Currency": 0,
                "Source": "General Ledger",
                "Voucher_Date": "20-10-2026",
                "Round_Off_Amount_Domestic_Currency": 0,
                "Inter_Unit_Y_/_N": "N",
                "Voucher_Status": "Posted",
                "Service_Amount_Domestic_Currency": 0,
                "Owner_Description": "",
                "Discount_in_Foreign_Currency_gstamount": 0,
                "Net_Amount_in_Foreign_Currency": 0,
                "Journal_Voucher": "JV/KOGMU1/Apr-26 - Mar-27/29893",
                "Discount_in_Domestic_Currency_gstamount": 0,
                "Payment_Mode": "",
                "Transaction_Site_Description": "Khandelia Oil and General Mills Private Limited Unit 1",
                "Party_Code": "",
                "Purpose": "",
                "Party_Description": "",
                "Total_Amount_in_Foreign_Currency": 0,
                "Owner_Name": "",
                "Voucher_Type": "Journal Voucher",
                "Accounting_Site_Code": "KOGMU1",
                "Round_Off_Amount_Foreign_Currency": 0,
                "Charge_Amount_Domestic_Currency": 0,
                "Account_Description": "Goods received from Branches - Mustard Cake",
                "Total_Amount_in_Domestic_Currency": 315610,
                "Tax_Amount_Domestic_Currency": 0,
                "Purpose_Description": "",
                "Bank_Charge_Amount_Domestic_Currency": 0,
                "Created_By": "Mistique Darek",
                "Account_Code": "400402",
                "Approved_Date": "20-10-2026",
                "Created_Date": "20-10-2026",
                "Net_Amount_in_Domestic_Currency": 0,
                "Charge_Amount_Foreign_Currency": 0,
            }
        ]
    }
]

SAMPLE_AP_PAYLOAD = [
    {
        "Accounting Site Code": "KOGMU1",
        "Voucher Number": "KOGMU1/FY 2026-27/BTBDN/0266",
        "Voucher Date": "01/11/2026",
        "Voucher Type": "Material Transfer",
        "Voucher Sub Type": "Inward",
        "Party Code": "KOGMU6",
        "Party Description": "Khandelia Oil and General Mills Private Limited Unit 6",
        "Party GST TIN": "08AAACK6655N1Z0",
        "Invoice Number": "U6WGSTBT1489",
        "Invoice Date": "30/10/2026",
        "Due Date": "",
        "Item/Service Description": "Bag Gunny: DOC/Cake Old (Jute)",
        "Item/Service Expense Account Description": "Goods received from Branches - Bardana",
        "Booked Item Quantity ": 265,
        "Item/Service Rate ": 1,
        "Item/Service Detail Amount": 265,
        "Total Tax Amount": 0,
        "Total Voucher Amount": 0,
        "Total TDS ": "",
        "Header Narration": "",
        "Detail Narration": "",
    }
]

SAMPLE_AR_PAYLOAD = [
    {
        "Accounting Site Code": "KOGMU1",
        "Voucher Number": "KOGMU1273068",
        "Voucher Type": "Sales Invoice",
        "Voucher Sub Type": "Sales ( Commercial )",
        "Item/Service Description": "Mustard DOC",
        "Item Qty": 390.19999999999998863131622783839702606201171875,
        "Item/Service Rate": 3124,
        "Item/Service Amount": 1218984.8,
        "Item/Service Charges ": 0,
        "Item Amount Net Off Discount ": 1218984.8,
        "Item/Service Taxes ": 60949.24,
        "Net Amount": 1279934.04,
        "Total CGST ": 30474.62,
        "Total SGST ": 30474.62,
        "Total IGST ": 0,
        "Narration/Remarks": "680 PP BAGS M/DOC WT 390.20 QTL",
    }
]


def _create_test_db():
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(bind=engine)
    Session = sessionmaker(bind=engine)
    db = Session()
    user = User(username="admin_test", hashed_password="x", role="Admin")
    db.add(user)
    db.commit()
    db.refresh(user)
    return db, user


class TestTcsApiSync(unittest.TestCase):
    def test_daybook_normalization_all_44_columns(self):
        rows = _extract_rows(SAMPLE_DAYBOOK_PAYLOAD, "Day Book")
        self.assertEqual(len(rows), 1)
        normalized = normalize_daybook_api_rows(rows)
        self.assertEqual(len(normalized), 1)
        rec = normalized[0]
        self.assertEqual(rec["voucher_number"], "KOGMU1/FY 2026-27/BTMOL26/26846")
        self.assertEqual(rec["voucher_date"], "20/10/2026")
        self.assertEqual(rec["transaction_site"], "KOGMU1")
        raw = json.loads(rec["raw_data_json"])
        for col in DAYBOOK_COLUMNS_44:
            self.assertIn(col, raw, f"Missing DAYBOOK_COLUMNS_44 key: {col}")
        self.assertEqual(raw["Discount in Foreign Currency"], 0)
        self.assertEqual(raw["Discount in Domestic Currency"], 0)
        self.assertEqual(raw["Inter Unit Y / N"], "N")
        self.assertEqual(raw["Total Amount in Domestic Currency"], 315610)

    def test_ap_and_ar_normalization_trailing_spaces(self):
        ap_norm = normalize_ap_api_rows(_extract_rows(SAMPLE_AP_PAYLOAD, "AP"))
        self.assertEqual(len(ap_norm), 1)
        self.assertEqual(ap_norm[0]["booked_item_quantity"], 265.0)
        self.assertEqual(ap_norm[0]["item_service_rate"], 1.0)
        self.assertIsNone(ap_norm[0]["total_tds"])
        self.assertEqual(ap_norm[0]["party_code"], "KOGMU6")

        ar_norm = normalize_ar_api_rows(_extract_rows(SAMPLE_AR_PAYLOAD, "AR"))
        self.assertEqual(len(ar_norm), 1)
        self.assertEqual(ar_norm[0]["item_quantity"], 390.2)
        self.assertEqual(ar_norm[0]["total_cgst"], 30474.62)
        self.assertEqual(ar_norm[0]["total_sgst"], 30474.62)
        self.assertEqual(ar_norm[0]["item_service_charges"], 0.0)

    def test_zero_duplicate_tcs_load_and_dedup(self):
        db, user = _create_test_db()
        try:
            call_log = []

            def fake_fetch(dataset_type, from_d, to_d, acc_id, tran_id):
                call_log.append((dataset_type, from_d.strftime("%Y-%m-%d"), to_d.strftime("%Y-%m-%d")))
                if dataset_type == "Day Book":
                    return _extract_rows(SAMPLE_DAYBOOK_PAYLOAD, "Day Book")
                if dataset_type == "AP":
                    return _extract_rows(SAMPLE_AP_PAYLOAD, "AP")
                return _extract_rows(SAMPLE_AR_PAYLOAD, "AR")

            with patch("app.services.tcs_api_service._fetch_tcs_endpoint", side_effect=fake_fetch):
                # 1st sync: 2026-10-20 to 2026-10-22 -> 3 API calls (1 per dataset)
                res1 = sync_from_tcs_api(db, date(2026, 10, 20), date(2026, 10, 22), user)
                self.assertEqual(res1["status"], "Completed")
                self.assertEqual(res1["api_calls_made"], 3)
                self.assertEqual(res1["new_records"], 3)
                self.assertEqual(len(call_log), 3)

                # 2nd sync for same dates -> 0 API calls (TCS DB completely untouched)
                call_log.clear()
                res2 = sync_from_tcs_api(db, date(2026, 10, 20), date(2026, 10, 22), user)
                self.assertEqual(res2["status"], "Skipped")
                self.assertEqual(res2["api_calls_made"], 0)
                self.assertEqual(len(call_log), 0)

                # 3rd sync overlapping 2026-10-21 to 2026-10-24 -> only fetches 2026-10-23 to 2026-10-24!
                call_log.clear()
                plan = check_sync_plan(db, date(2026, 10, 21), date(2026, 10, 24))
                self.assertEqual(plan["datasets"]["Day Book"]["already_synced_dates"], ["2026-10-21", "2026-10-22"])
                self.assertEqual(
                    plan["datasets"]["Day Book"]["fetch_ranges"],
                    [{"from_date": "2026-10-23", "to_date": "2026-10-24"}],
                )
                res3 = sync_from_tcs_api(db, date(2026, 10, 21), date(2026, 10, 24), user)
                self.assertEqual(res3["api_calls_made"], 3)
                for _, f_str, t_str in call_log:
                    self.assertEqual(f_str, "2026-10-23")
                    self.assertEqual(t_str, "2026-10-24")
                # Same sample rows -> 100% preserved (zero rows skipped)
                self.assertEqual(res3["new_records"], 3)
                self.assertEqual(res3["duplicate_records"], 0)
        finally:
            db.close()


if __name__ == "__main__":
    unittest.main()
