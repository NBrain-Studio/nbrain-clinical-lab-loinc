# `nbrain-clinical-lab-loinc` — MENA Clinical Laboratory LOINC SI↔Conventional Unit Engine, 2021 CKD-EPI eGFR, CAP Critical Panic-Value Triage & HL7 `ORU^R01` → FHIR R4 SDK

Engineered by **[Eng. Nadeem Mohamed Badr El-Din](https://nadeembadr.com)** ([ORCID `0009-0005-5836-2631`](https://orcid.org/0009-0005-5836-2631)) — Founder of **[NBrain (`nbra.in`)](https://nbra.in)**.

Cross-border clinical AI and hospital interoperability in MENA face a recurring unit hazard: **Egyptian clinical laboratories** (Al Borg, Al Mokhtabar, Alfa) predominantly report conventional units (`mg/dL`, `g/dL`, `ug/dL`, `%` NGSP), whereas **Saudi NPHIES, UAE NABIDH/Malaffi/Riayati, and European EHRs** frequently exchange SI molar units (`mmol/L`, `umol/L`, `g/L`, `mmol/mol` IFCC).

`nbrain-clinical-lab-loinc` eliminates unit-mismatch errors with **exact stoichiometric `Decimal` arithmetic**, **peer-reviewed clinical equations**, **CAP/Lundberg panic-value escalation in Arabic & English**, and **zero-dependency HL7 v2.5.1 `ORU^R01` to HL7 FHIR R4 `Bundle` translation**.

## Highlights
- **23 Core LOINC Analytes (`mg/dL` ↔ `mmol/L` / `umol/L`):** Exact IUPAC molar-mass rational conversions for Glucose (`2345-7`), Creatinine (`2160-0`), BUN/Urea (`3094-0`), Total/HDL/LDL Cholesterol, Triglycerides (`2571-8`), Total/Direct Bilirubin (`1975-2`), Uric Acid (`3084-1`), Calcium (`17861-6`), Magnesium, Phosphorus, Iron, Lactate, Albumin, Hemoglobin, Electrolytes, Platelets, INR & **HbA1c (`4548-4` NGSP `%` ↔ IFCC `mmol/mol` + Nathan eAG)**.
- **Peer-Reviewed Equations:**
  - **2021 CKD-EPI Race-Free Creatinine eGFR** (*Inker et al., NEJM 2021;385:1737–1749*) with automatic `mg/dL` / `umol/L` detection & KDIGO `G1–G5` staging.
  - **Sampson–NIH Equation 2 LDL-C** (*JAMA Cardiol 2020;5:540–548*, valid up to `TG <= 800 mg/dL`) alongside Friedewald.
  - **OPTN/UNOS MELD & MELD-Na**, **Cockcroft–Gault CrCl**, **Payne Corrected Calcium**, and **Figge Albumin-Corrected Anion Gap**.
- **HL7 v2.5.1 `ORU^R01` → FHIR R4 `Bundle`:** Converts hospital LIS pipe-delimited segments (`MSH|PID|OBR|OBX`, including UTF-8 Arabic patient names) into FHIR R4 `Patient` + `Observation` + `DiagnosticReport` resources with critical-panic flags (`HH` / `LL`).
- **Python + JavaScript/TypeScript Parity:** Identical results verified across shared golden vectors.

## Quickstart

```python
from nbrain_clinical_lab import (
    convert_analyte, ckd_epi_2021_egfr, hba1c_convert, evaluate_lab_value, hl7_oru_to_fhir_bundle
)

print(convert_analyte("2160-0", "1.00", to_system="SI"))
# {'loinc': '2160-0', 'key': 'creatinine', 'value': '88.4', 'numeric': 88.4, 'unit': 'umol/L', 'source_unit': 'mg/dL'}

print(ckd_epi_2021_egfr("88.4", age=60, sex="M", unit="umol/L"))
# {'egfr_ml_min_1_73m2': 85.9, 'kdigo_stage': 'G2', 'scr_mg_dl': 1.0}

print(evaluate_lab_value("2823-3", "6.5", "mmol/L")["summary_ar"])
# إنذار حرج: ارتفاع خطر في البوتاسيوم يستدعي التدخل الطبي العاجل
```

## Documentation & Academic Preprint
- Interactive Playground & PDF Technical Report: https://nbrain-studio.github.io/nbrain-clinical-lab-loinc/
- Ecosystem: [NBrain (`nbra.in`)](https://nbra.in) · [Eng. Nadeem Badr (`nadeembadr.com`)](https://nadeembadr.com) · [GitHub `NBrain-Studio`](https://github.com/NBrain-Studio)

License: MIT
