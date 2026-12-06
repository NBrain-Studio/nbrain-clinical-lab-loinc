/**
 * nbrain-clinical-lab-loinc — Zero-dependency JS/TS SDK (parity-tested with Python).
 * Engineered by Eng. Nadeem Mohamed Badr El-Din (https://nadeembadr.com) at NBrain (https://nbra.in).
 */
"use strict";

const ANALYTES = {"2345-7": {"key": "glucose", "name_en": "Glucose (Serum/Plasma)", "name_ar": "سكر الدم", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "180.156", "si_dec": 2, "conv_dec": 1, "ref_conv": [70.0, 99.0], "panic_conv": [45.0, 450.0]}, "2160-0": {"key": "creatinine", "name_en": "Creatinine (Serum)", "name_ar": "الكرياتينين", "conv_unit": "mg/dL", "si_unit": "umol/L", "num": "10000", "den": "113.118", "si_dec": 1, "conv_dec": 2, "ref_conv": [0.6, 1.2], "panic_conv": [0.2, 7.4]}, "3094-0": {"key": "bun", "name_en": "Blood Urea Nitrogen (BUN / Urea)", "name_ar": "نيتروجين يوريا الدم", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "28.0134", "si_dec": 2, "conv_dec": 1, "ref_conv": [7.0, 20.0], "panic_conv": [2.0, 100.0]}, "2093-3": {"key": "cholesterol_total", "name_en": "Total Cholesterol", "name_ar": "الكوليسترول الكلي", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "386.654", "si_dec": 2, "conv_dec": 1, "ref_conv": [125.0, 199.0], "panic_conv": [40.0, 500.0]}, "2085-9": {"key": "hdl", "name_en": "HDL Cholesterol", "name_ar": "الكوليسترول النافع", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "386.654", "si_dec": 2, "conv_dec": 1, "ref_conv": [40.0, 90.0], "panic_conv": [10.0, 150.0]}, "13457-7": {"key": "ldl", "name_en": "LDL Cholesterol", "name_ar": "الكوليسترول الضار", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "386.654", "si_dec": 2, "conv_dec": 1, "ref_conv": [50.0, 99.0], "panic_conv": [15.0, 300.0]}, "2571-8": {"key": "triglycerides", "name_en": "Triglycerides", "name_ar": "الدهون الثلاثية", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "885.7", "si_dec": 2, "conv_dec": 1, "ref_conv": [40.0, 149.0], "panic_conv": [20.0, 1000.0]}, "1975-2": {"key": "bilirubin_total", "name_en": "Total Bilirubin", "name_ar": "البيليروبين الكلي", "conv_unit": "mg/dL", "si_unit": "umol/L", "num": "10000", "den": "584.662", "si_dec": 1, "conv_dec": 2, "ref_conv": [0.2, 1.2], "panic_conv": [0.0, 15.0]}, "1968-7": {"key": "bilirubin_direct", "name_en": "Direct Bilirubin", "name_ar": "البيليروبين المباشر", "conv_unit": "mg/dL", "si_unit": "umol/L", "num": "10000", "den": "584.662", "si_dec": 1, "conv_dec": 2, "ref_conv": [0.0, 0.3], "panic_conv": [0.0, 10.0]}, "3084-1": {"key": "uric_acid", "name_en": "Uric Acid", "name_ar": "حمض اليوريك", "conv_unit": "mg/dL", "si_unit": "umol/L", "num": "10000", "den": "168.11", "si_dec": 1, "conv_dec": 2, "ref_conv": [3.5, 7.2], "panic_conv": [1.0, 13.0]}, "17861-6": {"key": "calcium", "name_en": "Calcium (Total)", "name_ar": "الكالسيوم الكلي", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "40.078", "si_dec": 2, "conv_dec": 2, "ref_conv": [8.5, 10.5], "panic_conv": [6.5, 13.0]}, "19123-9": {"key": "magnesium", "name_en": "Magnesium (Serum)", "name_ar": "المغنيسيوم", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "24.305", "si_dec": 2, "conv_dec": 2, "ref_conv": [1.7, 2.2], "panic_conv": [1.0, 4.9]}, "2777-1": {"key": "phosphorus", "name_en": "Inorganic Phosphorus", "name_ar": "الفوسفور", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "30.9738", "si_dec": 2, "conv_dec": 2, "ref_conv": [2.5, 4.5], "panic_conv": [1.0, 8.9]}, "2498-4": {"key": "iron", "name_en": "Serum Iron", "name_ar": "الحديد بالدم", "conv_unit": "ug/dL", "si_unit": "umol/L", "num": "10", "den": "55.845", "si_dec": 1, "conv_dec": 1, "ref_conv": [60.0, 170.0], "panic_conv": [15.0, 400.0]}, "2524-7": {"key": "lactate", "name_en": "Venous/Arterial Lactate", "name_ar": "حمض اللاكتيك", "conv_unit": "mg/dL", "si_unit": "mmol/L", "num": "10", "den": "90.078", "si_dec": 2, "conv_dec": 1, "ref_conv": [4.5, 19.8], "panic_conv": [0.0, 36.0]}, "1751-7": {"key": "albumin", "name_en": "Albumin (Serum)", "name_ar": "الألبومين", "conv_unit": "g/dL", "si_unit": "g/L", "num": "10", "den": "1", "si_dec": 1, "conv_dec": 2, "ref_conv": [3.5, 5.2], "panic_conv": [1.5, 6.5]}, "718-7": {"key": "hemoglobin", "name_en": "Hemoglobin (Whole Blood)", "name_ar": "الهيموجلوبين", "conv_unit": "g/dL", "si_unit": "g/L", "num": "10", "den": "1", "si_dec": 1, "conv_dec": 1, "ref_conv": [12.0, 17.5], "panic_conv": [7.0, 20.0]}, "2951-2": {"key": "sodium", "name_en": "Sodium (Serum)", "name_ar": "الصوديوم", "conv_unit": "mEq/L", "si_unit": "mmol/L", "num": "1", "den": "1", "si_dec": 1, "conv_dec": 1, "ref_conv": [135.0, 145.0], "panic_conv": [120.0, 160.0]}, "2823-3": {"key": "potassium", "name_en": "Potassium (Serum)", "name_ar": "البوتاسيوم", "conv_unit": "mEq/L", "si_unit": "mmol/L", "num": "1", "den": "1", "si_dec": 2, "conv_dec": 2, "ref_conv": [3.5, 5.1], "panic_conv": [2.5, 6.2]}, "2075-0": {"key": "chloride", "name_en": "Chloride (Serum)", "name_ar": "الكلوريد", "conv_unit": "mEq/L", "si_unit": "mmol/L", "num": "1", "den": "1", "si_dec": 1, "conv_dec": 1, "ref_conv": [98.0, 107.0], "panic_conv": [80.0, 120.0]}, "1963-8": {"key": "bicarbonate", "name_en": "Bicarbonate (HCO3)", "name_ar": "البيكربونات", "conv_unit": "mEq/L", "si_unit": "mmol/L", "num": "1", "den": "1", "si_dec": 1, "conv_dec": 1, "ref_conv": [22.0, 29.0], "panic_conv": [10.0, 40.0]}, "777-3": {"key": "platelets", "name_en": "Platelet Count", "name_ar": "الصفائح الدموية", "conv_unit": "10*3/uL", "si_unit": "10*9/L", "num": "1", "den": "1", "si_dec": 0, "conv_dec": 0, "ref_conv": [150.0, 450.0], "panic_conv": [20.0, 1000.0]}, "6301-6": {"key": "inr", "name_en": "Prothrombin Time INR", "name_ar": "سيولة الدم INR", "conv_unit": "{INR}", "si_unit": "{INR}", "num": "1", "den": "1", "si_dec": 2, "conv_dec": 2, "ref_conv": [0.8, 1.2], "panic_conv": [0.4, 5.0]}};
const KEY_TO_LOINC = Object.fromEntries(Object.entries(ANALYTES).map(([k, v]) => [v.key, k]));

function roundHalfUp(num, decimals) {
  const factor = Math.pow(10, decimals);
  const n = Number(num);
  if (!Number.isFinite(n)) throw new Error("Invalid numeric value");
  const sign = n < 0 ? -1 : 1;
  return (sign * Math.floor(Math.abs(n) * factor + 0.5 + 1e-12)) / factor;
}

function fmtFixed(num, decimals) {
  return roundHalfUp(num, decimals).toFixed(decimals);
}

function resolveLoinc(codeOrKey) {
  const s = String(codeOrKey).trim();
  if (ANALYTES[s]) return s;
  const low = s.toLowerCase();
  if (KEY_TO_LOINC[low]) return KEY_TO_LOINC[low];
  throw new Error("Unsupported LOINC code or analyte key: " + codeOrKey);
}

function convertAnalyte(codeOrKey, value, toSystem = "SI") {
  const loinc = resolveLoinc(codeOrKey);
  const meta = ANALYTES[loinc];
  const v = Number(String(value).trim());
  if (!Number.isFinite(v) || v < 0) throw new Error("Invalid analyte value");
  const num = Number(meta.num), den = Number(meta.den);
  const target = String(toSystem).trim().toUpperCase();
  if (target === "SI") {
    const str = fmtFixed((v * num) / den, meta.si_dec);
    return { loinc, key: meta.key, value: str, numeric: Number(str), unit: meta.si_unit, source_unit: meta.conv_unit };
  }
  if (["CONV", "CONVENTIONAL", "US", "EG"].includes(target)) {
    const str = fmtFixed((v * den) / num, meta.conv_dec);
    return { loinc, key: meta.key, value: str, numeric: Number(str), unit: meta.conv_unit, source_unit: meta.si_unit };
  }
  throw new Error("toSystem must be SI or CONV");
}

function hba1cConvert(value, fromUnit = "%") {
  const v = Number(String(value).trim());
  if (!Number.isFinite(v) || v <= 0) throw new Error("HbA1c must be positive");
  const u = String(fromUnit).trim().toLowerCase();
  let ngsp, ifcc;
  if (u === "%" || u === "ngsp") {
    ngsp = fmtFixed(v, 1);
    ifcc = fmtFixed(10.929 * (v - 2.15), 1);
  } else if (u === "mmol/mol" || u === "ifcc") {
    ifcc = fmtFixed(v, 1);
    ngsp = fmtFixed(0.09148 * v + 2.152, 1);
  } else {
    throw new Error("Unsupported HbA1c unit");
  }
  const eagMg = fmtFixed(28.7 * Number(ngsp) - 46.7, 0);
  const eagMmol = fmtFixed((Number(eagMg) * 10) / 180.156, 1);
  return { loinc: "4548-4", ngsp_percent: ngsp, ifcc_mmol_mol: ifcc, eag_mg_dl: eagMg, eag_mmol_l: eagMmol };
}

function ckdEpi2021Egfr(creatinine, age, sex, unit = "mg/dL") {
  const val = Number(creatinine);
  if (!Number.isFinite(val) || val <= 0) throw new Error("Creatinine must be > 0");
  if (age < 18 || age > 120) throw new Error("Age must be in [18, 120]");
  const u = String(unit).trim().toLowerCase();
  const scr = (u === "umol/l" || u === "si") ? (val * 113.118) / 10000 : val;
  const sx = String(sex).trim().toUpperCase();
  const isF = sx === "F" || sx === "FEMALE";
  const kappa = isF ? 0.7 : 0.9;
  const alpha = isF ? -0.241 : -0.302;
  const femMult = isF ? 1.012 : 1.0;
  const ratio = scr / kappa;
  const egfr = 142.0 * Math.pow(Math.min(ratio, 1.0), alpha) * Math.pow(Math.max(ratio, 1.0), -1.2) * Math.pow(0.9938, age) * femMult;
  const egfrR = roundHalfUp(egfr, 1);
  const stage = egfrR >= 90 ? "G1" : egfrR >= 60 ? "G2" : egfrR >= 45 ? "G3a" : egfrR >= 30 ? "G3b" : egfrR >= 15 ? "G4" : "G5";
  return { egfr_ml_min_1_73m2: egfrR, kdigo_stage: stage, scr_mg_dl: Number(scr.toFixed(3)) };
}

function evaluateLabValue(codeOrKey, value, unit = null) {
  const loinc = resolveLoinc(codeOrKey);
  const meta = ANALYTES[loinc];
  const v = Number(value);
  const u = String(unit || meta.conv_unit).trim();
  const num = Number(meta.num), den = Number(meta.den);
  let convV, siV;
  if (u.toLowerCase() === meta.si_unit.toLowerCase() && meta.si_unit.toLowerCase() !== meta.conv_unit.toLowerCase()) {
    convV = (v * den) / num;
    siV = v;
  } else {
    convV = v;
    siV = (v * num) / den;
  }
  const [rLo, rHi] = meta.ref_conv;
  const [pLo, pHi] = meta.panic_conv;
  let status, flag;
  if (pLo > 0 && convV <= pLo) { status = "CRITICAL_PANIC_LOW"; flag = "LL"; }
  else if (convV >= pHi) { status = "CRITICAL_PANIC_HIGH"; flag = "HH"; }
  else if (convV < rLo) { status = "LOW"; flag = "L"; }
  else if (convV > rHi) { status = "HIGH"; flag = "H"; }
  else { status = "NORMAL"; flag = "N"; }
  return {
    loinc,
    key: meta.key,
    status,
    fhir_interpretation: flag,
    is_critical_panic: status.startsWith("CRITICAL_"),
    conventional_value: roundHalfUp(convV, meta.conv_dec),
    conventional_unit: meta.conv_unit,
    si_value: roundHalfUp(siV, meta.si_dec),
    si_unit: meta.si_unit,
  };
}

module.exports = { ANALYTES, convertAnalyte, hba1cConvert, ckdEpi2021Egfr, evaluateLabValue };
