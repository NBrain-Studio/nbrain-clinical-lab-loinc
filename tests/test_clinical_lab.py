import json
import unittest
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
import nbrain_clinical_lab as cl


class ClinicalLabTests(unittest.TestCase):
    def test_23_analytes_roundtrip_and_golden(self):
        golden = json.loads((Path(__file__).parent / "golden_vectors.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(cl.ANALYTES), 23)
        for item in golden["conversions"]:
            si = cl.convert_analyte(item["loinc"], item["conv_in"], "SI")
            self.assertEqual(si["value"], item["si_out"])
            back = cl.convert_analyte(item["loinc"], si["value"], "CONV")
            self.assertEqual(back["value"], item["conv_back"])

    def test_ckd_epi_2021_reference_points(self):
        # At Scr == kappa (0.9 M, 0.7 F) and age 50: 142 * 0.9938^50 = 104.0177 -> 104.0 for M, * 1.012 = 105.266 -> 105.3 for F
        m = cl.ckd_epi_2021_egfr("0.9", 50, "M", "mg/dL")
        f = cl.ckd_epi_2021_egfr("0.7", 50, "F", "mg/dL")
        self.assertEqual(m["egfr_ml_min_1_73m2"], 104.0)
        self.assertEqual(m["kdigo_stage"], "G1")
        self.assertEqual(f["egfr_ml_min_1_73m2"], 105.3)
        # SI umol/L parity: 88.4 umol/L == 1.0 mg/dL
        si_res = cl.ckd_epi_2021_egfr("88.4", 60, "M", "umol/L")
        us_res = cl.ckd_epi_2021_egfr("1.0", 60, "M", "mg/dL")
        self.assertAlmostEqual(si_res["egfr_ml_min_1_73m2"], us_res["egfr_ml_min_1_73m2"], places=1)

    def test_meld_na_calcium_anion_gap_and_sampson_ldl(self):
        meld = cl.meld_na_score("2.8", "1.9", "1.6", "128")
        self.assertGreater(meld["meld_na"], meld["meld"])
        self.assertEqual(cl.corrected_calcium("8.2", "2.5"), 9.4)
        ag = cl.corrected_anion_gap("140", "104", "20", "2.0")
        self.assertEqual(ag["anion_gap"], 16.0)
        self.assertEqual(ag["corrected_anion_gap"], 21.0)
        # Hypertriglyceridemia TG=500 where Friedewald returns None but Sampson-NIH works
        ldl = cl.sampson_nih_ldl("260", "38", "500")
        self.assertIsNone(ldl["friedewald_ldl_mg_dl"])
        self.assertGreater(ldl["sampson_ldl_mg_dl"], 80.0)

    def test_hl7_oru_r01_to_fhir_bundle_with_arabic_and_panic_flag(self):
        msg = (
            "MSH|^~\\&|AL_MOKHTABAR|CAIRO|NPHIES|RIYADH|202612060200||ORU^R01|MSG001|P|2.5.1\r"
            "PID|1||PAT-9001||بدر^نديم||19990101|M\r"
            "OBR|1||LAB-2026-77|CHEM^Comprehensive Metabolic Panel\r"
            "OBX|1|NM|2345-7^Glucose^LN||95|mg/dL|70-99|N|||F\r"
            "OBX|2|NM|2823-3^Potassium^LN||6.6|mmol/L|3.5-5.1|HH|||F\r"
        )
        bundle = cl.hl7_oru_to_fhir_bundle(msg)
        self.assertEqual(bundle["resourceType"], "Bundle")
        self.assertEqual(len(bundle["entry"]), 4)
        report = bundle["entry"][-1]["resource"]
        self.assertEqual(report["resourceType"], "DiagnosticReport")
        self.assertTrue(report["extension"][0]["valueBoolean"])


if __name__ == "__main__":
    unittest.main()
