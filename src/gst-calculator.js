/**
 * Indian GST Forward & Reverse Calculator (CGST Act Section 15 & Section 170)
 * Live interactive tool: https://bizflowkit.in/gst-invoice-generator/
 */
function extractInclusiveGst(grossAmount, ratePercent, isInterstate = false) {
  const base = (grossAmount * 100) / (100 + ratePercent);
  const totalTax = grossAmount - base;
  if (isInterstate) {
    return { base: +base.toFixed(2), igst: Math.round(totalTax), cgst: 0, sgst: 0 };
  }
  const half = Math.round(totalTax / 2);
  return { base: +base.toFixed(2), igst: 0, cgst: half, sgst: half };
}
module.exports = { extractInclusiveGst };