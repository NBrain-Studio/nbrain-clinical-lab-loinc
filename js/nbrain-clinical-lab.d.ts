export interface ConversionResult { loinc: string; key: string; value: string; numeric: number; unit: string; source_unit: string; }
export function convertAnalyte(codeOrKey: string, value: number | string, toSystem?: 'SI' | 'CONV'): ConversionResult;
export function hba1cConvert(value: number | string, fromUnit?: '%' | 'mmol/mol'): { loinc: string; ngsp_percent: string; ifcc_mmol_mol: string; eag_mg_dl: string; eag_mmol_l: string };
export function ckdEpi2021Egfr(creatinine: number | string, age: number, sex: 'M' | 'F', unit?: 'mg/dL' | 'umol/L'): { egfr_ml_min_1_73m2: number; kdigo_stage: string; scr_mg_dl: number };
export function evaluateLabValue(codeOrKey: string, value: number | string, unit?: string | null): any;
