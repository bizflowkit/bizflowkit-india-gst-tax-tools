/**
 * MSMED Act Section 16 Compound Interest (3x RBI Bank Rate, Monthly Rests)
 * Live interactive tool: https://bizflowkit.in/msme-delayed-payment-interest-calculator/
 */
function calcMsmeCompoundInterest(principal, overdueDays, rbiBankRatePct = 6.5) {
  const annualRate = (rbiBankRatePct * 3) / 100;
  const monthlyRate = annualRate / 12;
  const months = Math.max(0, overdueDays) / 30;
  const amount = principal * Math.pow(1 + monthlyRate, months);
  return { interest: +(amount - principal).toFixed(2), totalPayable: +amount.toFixed(2) };
}
module.exports = { calcMsmeCompoundInterest };