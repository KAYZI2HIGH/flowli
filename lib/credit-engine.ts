export const MAX_REPAYMENT_RATE = 0.25;

export function calculateCreditFloor(earnings: number[]): number {
  if (earnings.length === 0) return 0;
  const sorted = [...earnings].sort((a, b) => a - b);
  const index = 0.1 * (sorted.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return sorted[lower];
  const weight = index - lower;
  return Math.round(sorted[lower] + weight * (sorted[upper] - sorted[lower]));
}

export function calculateVolatility(earnings: number[]): number {
  if (earnings.length === 0) return 0;
  const mean = earnings.reduce((sum, val) => sum + val, 0) / earnings.length;
  const variance =
    earnings.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) /
    earnings.length;
  const stdDev = Math.sqrt(variance);
  return Math.round((stdDev / mean) * 100) / 100;
}

export function calculateLoanCeiling(floor: number): number {
  return floor * 3;
}

export function calculateAverageMonthly(earnings: number[]): number {
  if (earnings.length === 0) return 0;
  return Math.round(
    earnings.reduce((sum, val) => sum + val, 0) / earnings.length
  );
}

export function calculateMonthlyRepaymentEstimate(
  averageMonthly: number
): number {
  return Math.round(averageMonthly * MAX_REPAYMENT_RATE);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
