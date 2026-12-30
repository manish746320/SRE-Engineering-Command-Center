
"use client";

import { useMemo, useState } from "react";
import {
  calculateMonthlyErrorBudgetMinutes,
  calculateReliability,
} from "@/lib/reliability.mjs";

type Scenario = {
  id: string;
  label: string;
  title: string;
  severity: string;
  symptom: string;
  cause: string;
  latency: number;
  failedRequests: number;
  runbook: {
    label: string;
    action: string;
    validation: string;
  }[];
};

const scenarios: Scenario[] = [
  {
    id: "latency",
    label: "API latency",
    title: "Elevated API response time",
    severity: "SEV-2",
    symptom:
      "P95 latency rises above the service threshold while a portion of requests begin timing out.",
    cause:
      "A slow downstream dependency is increasing request duration and consuming application worker capacity.",
    latency: 640,
    failedRequests: 520,
    runbook: [
      {
        label: "Detect",
        action:
          "A latency alert fires after the P95 signal remains above the configured threshold for the evaluation window.",
        validation:
          "Confirm the alert window, affected service and user-facing symptom. Avoid reacting to a single noisy sample.",
      },
      {
        label: "Triage",
        action:
          "Compare request latency, error rate and dependency timings. Check whether the increase is isolated to one route or shared across services.",
        validation:
          "Correlate the latency increase with a dependency span and inspect the latest deployment and saturation signals.",
      },
      {
        label: "Mitigate",
        action:
          "Apply the safest reversible mitigation: reduce pressure on the affected dependency, shed non-critical load or roll back a correlated change.",
        validation:
          "Confirm the action reduces queue depth and dependency latency without causing a secondary failure.",
      },
      {
        label: "Verify",
        action:
          "Observe the service through a full alert evaluation window and compare the user-facing SLI with its baseline.",
        validation:
          "P95 latency and errors return within the scenario's normal band; no new alerts appear.",
      },
      {
        label: "Learn",
        action:
          "Record the timeline, contributing conditions, detection quality and follow-up actions in a blameless review.",
        validation:
          "Assign owners and due dates to durable actions such as better dashboards, limits or dependency timeouts.",
      },
    ],
  },
  {
    id: "database",
    label: "Database dependency",
    title: "Database dependency degradation",
    severity: "SEV-1",
    symptom:
      "Application requests fail or stall when the data tier stops responding within the expected timeout.",
    cause:
      "The database dependency is unavailable or saturated, causing connection retries and request queue growth.",
    latency: 920,
    failedRequests: 1400,
    runbook: [
      {
        label: "Detect",
        action:
          "A dependency health alert and application error-rate alert indicate a shared data-tier problem.",
        validation:
          "Check whether the issue affects all application replicas and whether the database health signal is current.",
      },
      {
        label: "Triage",
        action:
          "Inspect connection pool saturation, database availability, query latency and recent schema or configuration changes.",
        validation:
          "Separate an application regression from a dependency outage before changing capacity or retry behaviour.",
      },
      {
        label: "Mitigate",
        action:
          "Protect the dependency: stop retry amplification, use bounded backoff and route or fail over only where a tested path exists.",
        validation:
          "Confirm connection pressure drops and that recovery actions do not create split-brain or data-integrity risk.",
      },
      {
        label: "Verify",
        action:
          "Restore normal traffic gradually and verify successful reads and writes using safe health checks.",
        validation:
          "Application errors, connection saturation and request latency return to normal; data correctness is preserved.",
      },
      {
        label: "Learn",
        action:
          "Document dependency failure modes, retry budgets, failover assumptions and the recovery sequence.",
        validation:
          "Create follow-ups for resilience testing, capacity thresholds and database operational runbooks.",
      },
    ],
  },
  {
    id: "traffic",
    label: "Traffic surge",
    title: "Unexpected traffic surge",
    severity: "SEV-2",
    symptom:
      "Request volume climbs quickly and response latency increases as compute and worker capacity approach their limits.",
    cause:
      "Incoming load exceeds the scenario's available serving capacity and scaling response.",
    latency: 480,
    failedRequests: 880,
    runbook: [
      {
        label: "Detect",
        action:
          "Traffic, CPU, queue depth and latency signals indicate a sudden increase in demand.",
        validation:
          "Confirm the surge is genuine and inspect request distribution, origin and per-route load.",
      },
      {
        label: "Triage",
        action:
          "Check pod or instance saturation, autoscaler events, rate limits and downstream capacity constraints.",
        validation:
          "Identify the bottleneck; scaling the application alone may move the bottleneck to the database or another dependency.",
      },
      {
        label: "Mitigate",
        action:
          "Scale within safe capacity limits, apply rate limiting and protect critical user journeys from non-essential load.",
        validation:
          "Watch for healthy scheduling, stable dependencies and no resource exhaustion caused by over-scaling.",
      },
      {
        label: "Verify",
        action:
          "Compare throughput, latency and saturation after demand stabilizes and capacity catches up.",
        validation:
          "Confirm the service meets its SLO and that temporary limits can be safely relaxed.",
      },
      {
        label: "Learn",
        action:
          "Review forecasting, autoscaling signals, load-test coverage and capacity guardrails.",
        validation:
          "Create actions for load testing, scaling policy tuning and service-level capacity objectives.",
      },
    ],
  },
];

const formatMetric = (value: number, digits = 2) =>
  `${value.toFixed(digits)}%`;

export function SreOperationsLab() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [phaseIndex, setPhaseIndex] = useState<number | null>(null);
  const [resolved, setResolved] = useState(false);

  const [totalRequestsInput, setTotalRequestsInput] = useState("100000");
  const [failedRequestsInput, setFailedRequestsInput] = useState("80");
  const [sloTargetInput, setSloTargetInput] = useState("99.9");

  const scenario =
    scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];

  const isActive = phaseIndex !== null && !resolved;

  const recoveryFactors = [1, 1, 0.72, 0.34, 0.16];

  const currentFactor = isActive
    ? recoveryFactors[phaseIndex ?? 0] ?? 1
    : 1;

  const failedRequestFactors = [1, 1, 0.58, 0.2, 0.08];

  const failedRequests = isActive
    ? Math.max(
        1,
        Math.round(
          scenario.failedRequests *
            (failedRequestFactors[phaseIndex ?? 0] ?? 1)
        )
      )
    : 80;

  const requestTotal = 100_000;

  const availability = calculateReliability({
    totalRequests: requestTotal,
    failedRequests,
    sloTarget: 99.9,
  });

  const latency = isActive
    ? Math.round(182 + (scenario.latency - 182) * currentFactor)
    : 182;

  const latencyHistory = isActive
    ? [
        182,
        180,
        186,
        Math.round(scenario.latency * 0.48),
        scenario.latency,
        Math.round(
          182 +
            (scenario.latency - 182) *
              (recoveryFactors[Math.max(0, phaseIndex ?? 0)] ?? 1)
        ),
        latency,
        Math.max(182, Math.round(latency * 0.94)),
      ]
    : [182, 178, 184, 179, 181, 177, 183, 180];

  const latencyPoints = latencyHistory
    .map(
      (value, index) =>
        `${28 + index * 82},${
          148 - (Math.min(1000, Math.max(0, value)) / 1000) * 116
        }`
    )
    .join(" ");

  const phase = phaseIndex === null
    ? null
    : scenario.runbook[phaseIndex];

  const slo = useMemo(() => {
    const total = Number(totalRequestsInput);
    const failed = Number(failedRequestsInput);
    const target = Number(sloTargetInput);

    if (
      !Number.isInteger(total) ||
      total <= 0 ||
      !Number.isInteger(failed) ||
      failed < 0 ||
      failed > total ||
      !Number.isFinite(target) ||
      target <= 0 ||
      target > 100
    ) {
      return null;
    }

    try {
      return calculateReliability({
        totalRequests: total,
        failedRequests: failed,
        sloTarget: target,
      });
    } catch {
      return null;
    }
  }, [totalRequestsInput, failedRequestsInput, sloTargetInput]);

  function selectScenario(id: string) {
    setScenarioId(id);
    setPhaseIndex(null);
    setResolved(false);
  }

  function advanceIncident() {
    if (phaseIndex === null) {
      setPhaseIndex(0);
      setResolved(false);
      return;
    }

    if (phaseIndex >= scenario.runbook.length - 1) {
      setPhaseIndex(null);
      setResolved(true);
      return;
    }

    setPhaseIndex((current) =>
      current === null ? 0 : current + 1
    );
  }

  const monthlyBudget =
    sloTargetInput &&
    Number.isFinite(Number(sloTargetInput)) &&
    Number(sloTargetInput) > 0 &&
    Number(sloTargetInput) <= 100
      ? calculateMonthlyErrorBudgetMinutes(
          Number(sloTargetInput)
        ).toFixed(1)
      : "—";

  const completedSteps = resolved
    ? scenario.runbook.length
    : phaseIndex === null
      ? 0
      : phaseIndex + 1;

  const eventTimes = [
    "T+00:00",
    "T+00:20",
    "T+01:10",
    "T+02:30",
    "T+04:00",
  ];

  const eventKinds = ["WARN", "INFO", "ACTION", "OK", "LEARN"];

  const telemetryEvents = [
    {
      time: "T-01:00",
      kind: "BASELINE",
      message:
        "service.api healthy · p95=182ms · error_rate=0.08% · replicas=3/3",
    },
    ...scenario.runbook.slice(0, completedSteps).map((step, index) => ({
      time: eventTimes[index],
      kind: eventKinds[index],
      message: `${step.label.toLowerCase()}: ${step.action}`,
    })),
  ];

  // Keep the visual progress within 0–100 while preserving the actual
  // consumption percentage for assistive technology.
  const budgetProgress = slo
    ? Math.min(
        100,
        Math.max(
          0,
          Number.isFinite(slo.budgetConsumptionPercent)
            ? slo.budgetConsumptionPercent
            : 100
        )
      )
    : 0;

  return (
    <div className="operations-lab">
      <div className="lab-banner">
        <div>
          <span className="lab-eyebrow">
            SANDBOX ENVIRONMENT
          </span>
          <strong>
            Scenario-driven reliability exercise
          </strong>
          <p>
            Every metric and event below is generated locally.
            No production service, employer system or external
            telemetry source is connected.
          </p>
        </div>

        <span className="simulation-badge">
          <i /> SIMULATED
        </span>
      </div>

      <section
        className="lab-section"
        aria-labelledby="scenario-heading"
      >
        <div className="lab-section-heading">
          <div>
            <span className="section-kicker">
              01 / INCIDENT SIMULATOR
            </span>
            <h3 id="scenario-heading">
              Choose a failure scenario.
            </h3>
          </div>

          <span
            className={`lab-state ${
              isActive
                ? "is-warning"
                : resolved
                  ? "is-recovered"
                  : ""
            }`}
          >
            {isActive
              ? "INCIDENT ACTIVE"
              : resolved
                ? "RECOVERED"
                : "HEALTHY BASELINE"}
          </span>
        </div>

        <div
          className="scenario-picker"
          role="group"
          aria-label="Choose incident scenario"
        >
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`scenario-choice ${
                scenarioId === item.id ? "is-selected" : ""
              }`}
              aria-pressed={scenarioId === item.id}
              onClick={() => selectScenario(item.id)}
            >
              <span>{item.severity}</span>
              <strong>{item.label}</strong>
            </button>
          ))}
        </div>

        <div className="scenario-summary">
          <div>
            <span className="section-kicker">
              SCENARIO BRIEF
            </span>
            <h4>{scenario.title}</h4>
            <p>{scenario.symptom}</p>
          </div>

          <div className="scenario-cause">
            <small>HYPOTHESIS TO INVESTIGATE</small>
            <p>{scenario.cause}</p>
          </div>
        </div>

        <div className="lab-metrics-grid">
          <article
            className={`lab-metric ${
              isActive ? "metric-warning" : "metric-good"
            }`}
          >
            <span>Availability SLI</span>
            <strong>
              {formatMetric(availability.availabilityPercent, 3)}
            </strong>
            <small>
              {isActive
                ? "Synthetic incident state"
                : "Synthetic baseline"}
            </small>
          </article>

          <article
            className={`lab-metric ${
              latency > 400 ? "metric-warning" : "metric-good"
            }`}
          >
            <span>P95 latency</span>
            <strong>{latency} ms</strong>
            <small>
              {latency > 400
                ? "Above 400 ms scenario threshold"
                : "Within scenario baseline"}
            </small>
          </article>

          <article
            className={`lab-metric ${
              availability.errorRatePercent > 0.3
                ? "metric-danger"
                : "metric-good"
            }`}
          >
            <span>Error rate</span>
            <strong>
              {formatMetric(availability.errorRatePercent, 3)}
            </strong>
            <small>Failed / total requests</small>
          </article>

          <article
            className={`lab-metric ${
              availability.budgetExhausted
                ? "metric-danger"
                : "metric-good"
            }`}
          >
            <span>99.9% budget</span>
            <strong>
              {availability.budgetConsumptionPercent.toFixed(1)}%
            </strong>
            <small>Consumed in this sample window</small>
          </article>
        </div>

        <div className="latency-chart-panel">
          <div className="lab-panel-title">
            <div>
              <span className="section-kicker">
                P95 RESPONSE TIME
              </span>
              <h4>Latency trend across the exercise.</h4>
            </div>

            <span className="chart-current-value">
              {latency} ms
            </span>
          </div>

          <svg
            className="latency-trend-chart"
            viewBox="0 0 620 180"
            role="img"
            aria-label={`Synthetic P95 latency trend, currently ${latency} milliseconds`}
          >
            <defs>
              <linearGradient
                id="latencyTrendFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--accent-cyan)"
                  stopOpacity=".24"
                />
                <stop
                  offset="100%"
                  stopColor="var(--accent-cyan)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {[32, 70, 108, 146].map((y) => (
              <line
                key={y}
                x1="25"
                x2="600"
                y1={y}
                y2={y}
                className="latency-grid-line"
              />
            ))}

            <polygon
              points={`28,148 ${latencyPoints} 602,148`}
              fill="url(#latencyTrendFill)"
            />

            <polyline
              points={latencyPoints}
              fill="none"
              className={
                isActive
                  ? "latency-trend-line is-incident"
                  : "latency-trend-line"
              }
            />

            {latencyHistory.map((value, index) => (
              <circle
                key={`${index}-${value}`}
                cx={28 + index * 82}
                cy={
                  148 -
                  (Math.min(1000, Math.max(0, value)) / 1000) *
                    116
                }
                r="3.5"
                className={
                  isActive
                    ? "latency-trend-point is-incident"
                    : "latency-trend-point"
                }
              />
            ))}

            <text x="28" y="169" className="latency-axis-label">
              BASELINE
            </text>
            <text
              x="602"
              y="169"
              textAnchor="end"
              className="latency-axis-label"
            >
              CURRENT STAGE
            </text>
          </svg>

          <p className="lab-footnote">
            Synthetic trend values are illustrative. The curve
            responds to the selected incident and runbook stage;
            it is not a measured performance time series.
          </p>
        </div>

        <div className="incident-workspace">
          <div className="incident-runbook">
            <div className="lab-panel-title">
              <div>
                <span className="section-kicker">
                  RESPONSE WORKFLOW
                </span>
                <h4>Incident runbook</h4>
              </div>
              <span className="mini-label">5 STAGES</span>
            </div>

            <ol className="incident-timeline">
              {scenario.runbook.map((step, index) => (
                <li
                  key={step.label}
                  className={`${
                    phaseIndex !== null && index < phaseIndex
                      ? "is-complete"
                      : ""
                  } ${
                    phaseIndex === index ? "is-current" : ""
                  } ${resolved ? "is-complete" : ""}`}
                >
                  <span className="timeline-marker">
                    {resolved ||
                    (phaseIndex !== null && index < phaseIndex)
                      ? "✓"
                      : String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <strong>{step.label}</strong>
                    <small>
                      {index === 0
                        ? "Alert and impact"
                        : index === 1
                          ? "Evidence gathering"
                          : index === 2
                            ? "Safe mitigation"
                            : index === 3
                              ? "Service validation"
                              : "Blameless review"}
                    </small>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="incident-action-panel">
            <span className="section-kicker">
              OPERATOR CONSOLE
            </span>

            <h4>
              {resolved
                ? "Scenario recovered"
                : phase
                  ? `Stage ${phaseIndex! + 1}: ${phase.label}`
                  : "Ready to start the exercise"}
            </h4>

            <p>
              {resolved
                ? "The synthetic service has returned to its baseline state. Review the runbook and reset or select another scenario to practise again."
                : phase
                  ? phase.action
                  : "Start the selected scenario to trigger a synthetic alert, then work through detection, triage, mitigation, verification and learning."}
            </p>

            {phase && !resolved && (
              <div className="validation-note">
                <strong>Validation check</strong>
                <span>{phase.validation}</span>
              </div>
            )}

            <div className="lab-action-row">
              <button
                type="button"
                className="button button-primary"
                onClick={advanceIncident}
              >
                {phaseIndex === null
                  ? "Start incident"
                  : phaseIndex === scenario.runbook.length - 1
                    ? "Complete & restore service"
                    : "Advance response →"}
              </button>

              <button
                type="button"
                className="button button-ghost"
                onClick={() => {
                  setPhaseIndex(null);
                  setResolved(false);
                }}
              >
                Reset scenario
              </button>
            </div>
          </div>
        </div>

        <div className="telemetry-event-panel">
          <div className="lab-panel-title">
            <div>
              <span className="section-kicker">
                SYNTHETIC EVENT STREAM
              </span>
              <h4>What the operator sees.</h4>
            </div>

            <span className="simulation-badge">
              <i /> DEMO LOGS
            </span>
          </div>

          <ol className="telemetry-event-list" aria-live="polite">
            {telemetryEvents.map((event, index) => (
              <li key={`${event.time}-${event.kind}-${index}`}>
                <time>{event.time}</time>
                <strong
                  className={`event-kind event-${event.kind.toLowerCase()}`}
                >
                  {event.kind}
                </strong>
                <code>{event.message}</code>
              </li>
            ))}

            {telemetryEvents.length === 1 && (
              <li className="event-placeholder">
                <time>WAITING</time>
                <strong className="event-kind">IDLE</strong>
                <code>
                  Start a scenario to generate alert, triage,
                  mitigation and recovery events.
                </code>
              </li>
            )}
          </ol>

          <p className="lab-footnote">
            Relative offsets and log entries are illustrative
            scenario events, not events collected from a real
            service or clock-synchronised log platform.
          </p>
        </div>
      </section>

      <section
        className="lab-section slo-lab-section"
        aria-labelledby="slo-heading"
      >
        <div className="lab-section-heading">
          <div>
            <span className="section-kicker">
              02 / RELIABILITY CALCULATOR
            </span>
            <h3 id="slo-heading">
              Calculate an SLO and error budget.
            </h3>
          </div>

          <span className="mini-label">
            30-DAY WINDOW FOR BUDGET ESTIMATE
          </span>
        </div>

        <div className="slo-calculator-grid">
          <div className="slo-input-panel">
            <label>
              Total eligible requests
              <input
                type="number"
                min="1"
                step="1"
                value={totalRequestsInput}
                onChange={(event) =>
                  setTotalRequestsInput(event.target.value)
                }
              />
            </label>

            <label>
              Failed eligible requests
              <input
                type="number"
                min="0"
                step="1"
                value={failedRequestsInput}
                onChange={(event) =>
                  setFailedRequestsInput(event.target.value)
                }
              />
            </label>

            <label>
              SLO availability target (%)
              <input
                type="number"
                min="0.01"
                max="100"
                step="0.01"
                value={sloTargetInput}
                onChange={(event) =>
                  setSloTargetInput(event.target.value)
                }
              />
            </label>

            {!slo && (
              <p className="input-validation" role="alert">
                Enter a positive total, failed requests between
                zero and total, and an SLO target greater than
                0 and no more than 100.
              </p>
            )}
          </div>

          <div className="slo-results-panel" aria-live="polite">
            <div className="slo-result-main">
              <small>CALCULATED AVAILABILITY</small>
              <strong>
                {slo
                  ? `${slo.availabilityPercent.toFixed(4)}%`
                  : "—"}
              </strong>
              <span
                className={
                  slo?.budgetExhausted
                    ? "result-bad"
                    : "result-good"
                }
              >
                {slo
                  ? slo.budgetExceeded
                    ? "Error budget exceeded"
                    : slo.budgetExhausted
                      ? "Error budget fully consumed"
                      : "Within error budget"
                  : "Awaiting valid inputs"}
              </span>
            </div>

            <div className="slo-result-stats">
              <div>
                <small>ALLOWED FAILURES</small>
                <strong>
                  {slo ? slo.allowedFailures.toFixed(0) : "—"}
                </strong>
              </div>

              <div>
                <small>REMAINING FAILURES</small>
                <strong>
                  {slo ? slo.remainingFailures.toFixed(0) : "—"}
                </strong>
              </div>

              <div>
                <small>BUDGET CONSUMED</small>
                <strong>
                  {slo
                    ? Number.isFinite(slo.budgetConsumptionPercent)
                      ? `${slo.budgetConsumptionPercent.toFixed(1)}%`
                      : "Exceeded"
                    : "—"}
                </strong>
              </div>

              <div>
                <small>30-DAY DOWNTIME BUDGET</small>
                <strong>{monthlyBudget} min</strong>
              </div>
            </div>

            {/* Accessible error-budget progress indicator */}
            {slo && (
              <div
                className="budget-track"
                role="progressbar"
                aria-label="Error budget consumed"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={budgetProgress}
                aria-valuetext={
                  Number.isFinite(slo.budgetConsumptionPercent)
                    ? `${Math.max(
                        0,
                        slo.budgetConsumptionPercent
                      ).toFixed(1)}% consumed`
                    : "Error budget exceeded"
                }
              >
                <span
                  aria-hidden="true"
                  style={{ width: `${budgetProgress}%` }}
                />
              </div>
            )}
          </div>
        </div>

        <p className="lab-footnote">
          Method: availability = (eligible requests − failed
          eligible requests) ÷ eligible requests. The 30-day
          time budget is illustrative; use the actual SLI event
          definition, measurement window and policy agreed for
          a real service.
        </p>
      </section>
    </div>
  );
}
