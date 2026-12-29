export type ReliabilityInput = {
  totalRequests: number;
  failedRequests: number;
  sloTarget?: number;
};

export type ReliabilityResult = {
  availabilityPercent: number;
  errorRatePercent: number;
  allowedFailures: number;
  remainingFailures: number;
  budgetConsumptionPercent: number;
  budgetExhausted: boolean;
  budgetExceeded: boolean;
};

export function calculateReliability(input: ReliabilityInput): ReliabilityResult;
export function calculateMonthlyErrorBudgetMinutes(sloTarget: number, windowDays?: number): number;
