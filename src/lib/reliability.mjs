/**
 * Small, dependency-free reliability calculations shared by the SRE lab and tests.
 * All inputs are counts or percentages; callers are responsible for labelling
 * demonstration data clearly when it is not sourced from real telemetry.
 */
export function calculateReliability({ totalRequests, failedRequests, sloTarget = 99.9 }) {
  if (!Number.isFinite(totalRequests) || !Number.isSafeInteger(totalRequests) || totalRequests <= 0) {
    throw new RangeError("totalRequests must be a positive integer");
  }
  if (!Number.isFinite(failedRequests) || !Number.isSafeInteger(failedRequests) || failedRequests < 0 || failedRequests > totalRequests) {
    throw new RangeError("failedRequests must be an integer between zero and totalRequests");
  }
  if (!Number.isFinite(sloTarget) || sloTarget < 0 || sloTarget > 100) {
    throw new RangeError("sloTarget must be between 0 and 100");
  }

  const availabilityPercent = ((totalRequests - failedRequests) / totalRequests) * 100;
  const allowedFailures = Number((totalRequests * (1 - sloTarget / 100)).toFixed(8));
  const budgetConsumptionPercent = allowedFailures === 0
    ? (failedRequests === 0 ? 0 : Number.POSITIVE_INFINITY)
    : (failedRequests / allowedFailures) * 100;
  const remainingFailures = Math.max(0, allowedFailures - failedRequests);
  const budgetExhausted = allowedFailures === 0
    ? failedRequests > 0
    : failedRequests >= allowedFailures;

  return {
    availabilityPercent,
    errorRatePercent: (failedRequests / totalRequests) * 100,
    allowedFailures,
    remainingFailures,
    budgetConsumptionPercent,
    budgetExhausted,
    budgetExceeded: failedRequests > allowedFailures,
  };
}

export function calculateMonthlyErrorBudgetMinutes(sloTarget, windowDays = 30) {
  if (!Number.isFinite(sloTarget) || sloTarget < 0 || sloTarget > 100) {
    throw new RangeError("sloTarget must be between 0 and 100");
  }
  if (!Number.isFinite(windowDays) || windowDays <= 0) {
    throw new RangeError("windowDays must be greater than zero");
  }
  return (1 - sloTarget / 100) * windowDays * 24 * 60;
}
