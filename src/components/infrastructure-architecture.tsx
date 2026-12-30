"use client";

import { useState } from "react";

const components = [
  { id: "dns", name: "DNS / CDN", layer: "Edge", purpose: "Resolves the public hostname and can cache eligible static content close to users.", dependencies: "DNS records, CDN origin configuration and certificate lifecycle.", failure: "Users may be unable to resolve or reach the application; cached content may continue to work depending on configuration.", signals: "DNS resolution time, cache hit ratio, origin errors and TLS certificate expiry." },
  { id: "alb", name: "Load balancer", layer: "Traffic", purpose: "Terminates or forwards traffic and distributes requests to healthy ingress targets.", dependencies: "Listener rules, target groups, health checks and network routes.", failure: "Traffic may fail before reaching the cluster or may be routed only to unhealthy targets.", signals: "Healthy target count, 4xx/5xx, connection errors and target response time." },
  { id: "ingress", name: "Ingress / Gateway", layer: "Kubernetes", purpose: "Maps external requests to the correct Kubernetes service and applies routing policy.", dependencies: "Ingress controller, service endpoints, certificates and cluster networking.", failure: "Routes may return gateway errors even when application pods are healthy.", signals: "Upstream status, route latency, controller restarts and endpoint availability." },
  { id: "app", name: "API workloads", layer: "Application", purpose: "Runs the application containers and exposes user-facing request paths.", dependencies: "Deployments, pods, readiness probes, resource limits, service discovery and secrets.", failure: "Requests may fail or slow down when replicas are unavailable, saturated or unhealthy.", signals: "Request rate, error rate, P95/P99 latency, CPU, memory and restart count." },
  { id: "data", name: "Data services", layer: "Data", purpose: "Provides persistence and optional cache capabilities to application workloads.", dependencies: "Database availability, connection pools, network policy, backups and schema compatibility.", failure: "Read/write paths may fail, queue depth may grow and retry storms can amplify the incident.", signals: "Connection saturation, query latency, replica lag, storage and backup status." },
  { id: "obs", name: "Observability", layer: "Operations", purpose: "Collects and correlates metrics, logs and traces to explain service behaviour.", dependencies: "Instrumentation, collectors, scrape targets, log pipelines, retention and alert routing.", failure: "The service may remain available while operators lose visibility or alert coverage.", signals: "Scrape freshness, ingestion lag, dropped spans, alert delivery and telemetry volume." },
];

function NodeStatus({ failed }: { failed: boolean }) {
  return <span className={`architecture-node-state ${failed ? "is-failed" : "is-healthy"}`}>{failed ? "SIMULATED FAILURE" : "BASELINE · DEMO"}</span>;
}

export function InfrastructureArchitecture() {
  const [selectedId, setSelectedId] = useState("app");
  const [failedIds, setFailedIds] = useState<string[]>([]);
  const selected = components.find((item) => item.id === selectedId) ?? components[3];
  const selectedFailed = failedIds.includes(selected.id);

  function toggleFailure(id: string) {
    setFailedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function renderNode(item: (typeof components)[number], number: string, label: string, detail: string, primary = false) {
    const failed = failedIds.includes(item.id);
    return (
      <button
        type="button"
        aria-pressed={selectedId === item.id}
        aria-label={`${item.name}, ${failed ? "simulated failure" : "reference healthy"}. Inspect component.`}
        className={`architecture-node ${primary ? "architecture-node-primary" : ""} ${selectedId === item.id ? "is-selected" : ""} ${failed ? "is-failed" : ""}`}
        onClick={() => setSelectedId(item.id)}
      >
        <small>{number} / {label}</small>
        <strong>{item.name}</strong>
        <span>{detail}</span>
        <NodeStatus failed={failed} />
      </button>
    );
  }

  return (
    <div className="architecture-explorer">
      <div className="architecture-graph" role="group" aria-label="Illustrative application infrastructure architecture">
        <div className="architecture-graph-toolbar">
          <span>COMPONENT HEALTH / LOCAL FAULT-INJECTION DEMO</span>
          <button type="button" className="architecture-reset" onClick={() => setFailedIds([])} disabled={failedIds.length === 0}>Restore all</button>
        </div>
        <div className="architecture-tier"><span className="architecture-tier-label">EDGE</span>{renderNode(components[0], "01", "ENTRY", "Public entry")}</div>
        <div className="architecture-link"><i /></div>
        <div className="architecture-tier"><span className="architecture-tier-label">TRAFFIC MANAGEMENT</span>{renderNode(components[1], "02", "ROUTING", "Health-checked targets")}</div>
        <div className="architecture-link"><i /></div>
        <div className="architecture-tier"><span className="architecture-tier-label">KUBERNETES / EKS</span><div className="architecture-k8s-boundary">{renderNode(components[2], "03", "CLUSTER ENTRY", "Service routing")}<div className="architecture-link"><i /></div>{renderNode(components[3], "04", "WORKLOADS", "Deployments · Pods · Services", true)}</div></div>
        <div className="architecture-branch"><span /><span /></div>
        <div className="architecture-bottom-grid">{renderNode(components[4], "05", "STATE", "Database · Cache")}{renderNode(components[5], "06", "TELEMETRY", "Metrics · Logs · Traces")}</div>
        <p className="architecture-caption">CONCEPTUAL REFERENCE ARCHITECTURE · NOT A DEPLOYED ENVIRONMENT</p>
      </div>
      <aside className="architecture-detail" aria-live="polite">
        <span className="section-kicker">COMPONENT INSPECTOR / {selected.layer.toUpperCase()}</span>
        <h3>{selected.name}</h3>
        <NodeStatus failed={selectedFailed} />
        <p>{selected.purpose}</p>
        <div><small>DEPENDENCIES</small><p>{selected.dependencies}</p></div>
        <div><small>FAILURE IMPACT</small><p>{selected.failure}</p></div>
        <div><small>OBSERVABILITY SIGNALS</small><p>{selected.signals}</p></div>
        <div className="architecture-fault-actions">
          <button type="button" className="button button-primary" onClick={() => toggleFailure(selected.id)}>{selectedFailed ? "Restore component" : "Simulate component failure"}</button>
          <p>{selectedFailed ? "A local failure state is active for this component. This changes only the diagram; no infrastructure is affected." : "Select a component and simulate a failure to explore the fault domain. This changes only the local demonstration."}</p>
        </div>
        <span className="architecture-hint">Select a component to inspect its role, then apply or restore a local failure state.</span>
      </aside>
    </div>
  );
}
