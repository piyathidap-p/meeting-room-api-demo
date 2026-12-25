/** All amounts are integers in satang. */
export function formatBaht(satang: number): string {
  return `${(satang / 100).toFixed(2)} THB`;
}
