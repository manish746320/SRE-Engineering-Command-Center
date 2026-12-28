"use client";

import { useState } from "react";

export function CommandCenterDashboard() {
  const [incidentMode, setIncidentMode] = useState(false);

  const metrics = incidentMode
    ? [
        { label: "Availability", value: "99.70%", detail: "Simulated drop", tone: "warning" },
        { label: "P95 latency", value: "640 ms", detail: "Simulated increase", tone: "warning" },
        { label: "Error rate", value: "2.40%", detail: "Simulated spike", tone: "danger" },
        { label: "Error budget", value: "28%", detail: "Illustrative balance", tone: "warning" },
      ]
    : [
        { label: "Availability", value: "99.95%", detail: "Illustrative SLI", tone: "good" },
        { label: "P95 latency", value: "182 ms", detail: "Illustrative latency", tone: "good" },
        { label: "Error rate", value: "0.08%", detail: "Illustrative rate", tone: "good" },
        { label: "Error budget", value: "67%", detail: "Illustrative balance", tone: "good" },
      ];

  return (
    <div className={`command-dashboard ${incidentMode ? "is-incident" : ""}`}>
      <div className="dashboard-topbar">
        <div className="dashboard-brand-lockup">
          <span className="dashboard-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <path d="M18 4 5 11v14l13 7 13-7V11L18 4Z" />
              <path d="m5 11 13 8 13-8M18 19v13" />
              <circle cx="18" cy="4" r="2.4" /><circle cx="5" cy="11" r="2.4" /><circle cx="31" cy="11" r="2.4" /><circle cx="18" cy="19" r="2.4" />
            </svg>
          </span>
          <span><strong>RELIABILITY CONSOLE</strong><small>MANISH / ENGINEERING LAB</small></span>
        </div>
        <span className="demo-stamp"><i /> SIMULATED DATA</span>
      </div>

      <div className="dashboard-heading">
        <div><span className="section-kicker">SERVICE OVERVIEW</span><h3>System health <span>at a glance.</span></h3></div>
        <button className="button button-ghost dashboard-sim-button" type="button" onClick={() => setIncidentMode((value) => !value)}>
          {incidentMode ? "Restore demo service" : "Simulate incident"} <span>↗</span>
        </button>
      </div>

      <div className="dashboard-metrics">
        {metrics.map((metric) => (
          <article className={`dashboard-metric tone-${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.detail}</small>
          </article>
        ))}
      </div>

      <div className="dashboard-lower-grid">
        <section className="dashboard-panel service-map-panel">
          <div className="dashboard-panel-heading"><div><span className="section-kicker">SERVICE TOPOLOGY</span><h4>Request path</h4></div><span className="mini-label">DEMO</span></div>
          <div className="service-flow">
            <div className="service-node"><i className="service-node-dot" /><strong>EDGE</strong><small>Gateway</small></div>
            <span className="service-connector" />
            <div className={`service-node ${incidentMode ? "node-degraded" : ""}`}><i className="service-node-dot" /><strong>API</strong><small>Application</small></div>
            <span className="service-connector" />
            <div className="service-node"><i className="service-node-dot" /><strong>OBS</strong><small>Telemetry</small></div>
          </div>
          <p className="dashboard-panel-note">Illustrative service map only. No employer infrastructure or production endpoints are connected.</p>
        </section>

        <section className="dashboard-panel telemetry-panel">
          <div className="dashboard-panel-heading"><div><span className="section-kicker">TELEMETRY STREAM</span><h4>Request latency</h4></div><span className="mini-label">P95 / DEMO</span></div>
          <div className="telemetry-chart" aria-label={incidentMode ? "Simulated elevated latency chart" : "Simulated stable latency chart"}>
            <div className="chart-y-labels"><span>800ms</span><span>400ms</span><span>0ms</span></div>
            <svg viewBox="0 0 460 130" preserveAspectRatio="none" role="img" aria-hidden="true">
              <path className="chart-grid-line" d="M0 18H460M0 65H460M0 112H460" />
              <path className="chart-area" d={incidentMode ? "M0 90 L35 83 L70 92 L105 68 L140 81 L175 25 L210 17 L245 53 L280 30 L315 67 L350 22 L385 39 L420 16 L460 28 L460 112 L0 112Z" : "M0 77 L35 69 L70 74 L105 63 L140 72 L175 58 L210 67 L245 54 L280 62 L315 47 L350 58 L385 48 L420 54 L460 43 L460 112 L0 112Z"} />
              <path className="chart-line" d={incidentMode ? "M0 90 L35 83 L70 92 L105 68 L140 81 L175 25 L210 17 L245 53 L280 30 L315 67 L350 22 L385 39 L420 16 L460 28" : "M0 77 L35 69 L70 74 L105 63 L140 72 L175 58 L210 67 L245 54 L280 62 L315 47 L350 58 L385 48 L420 54 L460 43"} />
            </svg>
          </div>
          <div className="chart-axis"><span>−60m</span><span>−45m</span><span>−30m</span><span>−15m</span><span>NOW</span></div>
          <p className="dashboard-panel-note">Generated demo series. Connect an observability source before presenting this as live telemetry.</p>
        </section>
      </div>

      <div className="dashboard-bottom-row">
        <div className="dashboard-incident-state">
          <span className={`incident-indicator ${incidentMode ? "incident-active" : ""}`} />
          <div><strong>{incidentMode ? "Synthetic latency incident active" : "No simulated incident active"}</strong><small>{incidentMode ? "Demo state: investigate elevated latency, then restore the service." : "Use the simulator to practise detection, triage and recovery."}</small></div>
        </div>
        <span className="dashboard-footnote">PORTFOLIO DEMONSTRATION · NOT LIVE PRODUCTION MONITORING</span>
      </div>
    </div>
  );
}
