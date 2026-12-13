/**
 * GST E-Way Bill Validity Calculator under Rule 138(10)
 * Live interactive tool: https://bizflowkit.in/eway-bill-validity-calculator/
 */
function getEwayValidityDays(distanceKm, isOdc = false) {
  const slab = isOdc ? 20 : 200;
  if (distanceKm <= 0) return 1;
  return Math.ceil(distanceKm / slab);
}
module.exports = { getEwayValidityDays };