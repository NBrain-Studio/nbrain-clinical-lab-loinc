const assert = require("assert");
const fs = require("fs");
const path = require("path");
const sdk = require("../js/nbrain-clinical-lab.js");

const golden = JSON.parse(fs.readFileSync(path.join(__dirname, "golden_vectors.json"), "utf8"));
let count = 0;

for (const c of golden.conversions) {
  const si = sdk.convertAnalyte(c.loinc, c.conv_in, "SI");
  assert.strictEqual(si.value, c.si_out, `SI mismatch ${c.loinc}`);
  const back = sdk.convertAnalyte(c.loinc, si.value, "CONV");
  assert.strictEqual(back.value, c.conv_back, `CONV mismatch ${c.loinc}`);
  count += 2;
}
for (const e of golden.egfr) {
  const res = sdk.ckdEpi2021Egfr(e.cr, e.age, e.sex, e.unit);
  assert.strictEqual(res.egfr_ml_min_1_73m2, e.res.egfr_ml_min_1_73m2);
  assert.strictEqual(res.kdigo_stage, e.res.kdigo_stage);
  count++;
}
for (const h of golden.hba1c) {
  const res = sdk.hba1cConvert(h.val, h.unit);
  assert.deepStrictEqual(res, h.res);
  count++;
}
for (const t of golden.triage) {
  const res = sdk.evaluateLabValue(t.loinc, t.val);
  assert.strictEqual(res.status, t.status);
  assert.strictEqual(res.fhir_interpretation, t.flag);
  count++;
}
console.log(`JS_PARITY_OK ${count}`);
