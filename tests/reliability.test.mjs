import test from "node:test";
import assert from "node:assert/strict";
import { calculateMonthlyErrorBudgetMinutes, calculateReliability } from "../src/lib/reliability.mjs";

test("calculates availability and error rate from request counts", () => {
  const result = calculateReliability({ totalRequests: 100_000, failedRequests: 80, sloTarget: 99.9 });
  assert.ok(Math.abs(result.availabilityPercent - 99.92) < 1e-10);
  assert.ok(Math.abs(result.errorRatePercent - 0.08) < 1e-10);
  assert.ok(Math.abs(result.allowedFailures - 100) < 1e-8);
  assert.equal(result.budgetExhausted, false);
});

test("distinguishes a fully consumed budget from an exceeded budget", () => {
  const consumed = calculateReliability({ totalRequests: 100_000, failedRequests: 100, sloTarget: 99.9 });
  assert.equal(consumed.budgetExhausted, true);
  assert.equal(consumed.budgetExceeded, false);
  assert.ok(Math.abs(consumed.budgetConsumptionPercent - 100) < 1e-8);

  const exceeded = calculateReliability({ totalRequests: 100_000, failedRequests: 250, sloTarget: 99.9 });
  assert.equal(exceeded.budgetExhausted, true);
  assert.equal(exceeded.budgetExceeded, true);
  assert.ok(exceeded.budgetConsumptionPercent > 100);
  assert.equal(exceeded.remainingFailures, 0);
});

test("calculates 43.2 minutes for a 99.9% 30-day SLO", () => {
  assert.ok(Math.abs(calculateMonthlyErrorBudgetMinutes(99.9, 30) - 43.2) < 1e-9);
});

test("rejects invalid request counts and SLO targets", () => {
  assert.throws(() => calculateReliability({ totalRequests: 0, failedRequests: 0 }), RangeError);
  assert.throws(() => calculateReliability({ totalRequests: Number.MAX_VALUE, failedRequests: 0 }), RangeError);
  assert.throws(() => calculateReliability({ totalRequests: 10, failedRequests: 11 }), RangeError);
  assert.throws(() => calculateReliability({ totalRequests: 10, failedRequests: 1, sloTarget: 101 }), RangeError);
});

test("handles a 100% SLO with a zero-sized error budget", () => {
  const clean = calculateReliability({ totalRequests: 10_000, failedRequests: 0, sloTarget: 100 });
  assert.equal(clean.allowedFailures, 0);
  assert.equal(clean.budgetConsumptionPercent, 0);
  assert.equal(clean.budgetExhausted, false);
  assert.equal(clean.budgetExceeded, false);

  const failed = calculateReliability({ totalRequests: 10_000, failedRequests: 1, sloTarget: 100 });
  assert.equal(failed.budgetExhausted, true);
  assert.equal(failed.budgetExceeded, true);
  assert.equal(failed.budgetConsumptionPercent, Number.POSITIVE_INFINITY);
});

test("rejects an invalid error-budget window", () => {
  assert.throws(() => calculateMonthlyErrorBudgetMinutes(99.9, 0), RangeError);
});
