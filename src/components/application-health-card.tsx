"use client";

import { useEffect, useState } from "react";

type HealthState = {
  status: "checking" | "ok" | "unreachable";
  environment?: string;
  version?: string;
  checkedAt?: string;
};

export function ApplicationHealthCard() {
  const [health, setHealth] = useState<HealthState>({ status: "checking" });

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;

    async function checkHealth() {
      controller?.abort();
      const requestController = new AbortController();
      controller = requestController;
      try {
        const response = await fetch("/api/health", { cache: "no-store", signal: requestController.signal });
        if (!response.ok) throw new Error("Health endpoint returned a non-success response.");
        const payload = await response.json() as { status?: string; environment?: string; version?: string; checkedAt?: string };
        if (payload.status !== "ok") throw new Error("Application health check did not return ok.");
        if (active) setHealth({ status: "ok", environment: payload.environment, version: payload.version, checkedAt: payload.checkedAt });
      } catch {
        if (active && !requestController.signal.aborted) setHealth({ status: "unreachable", checkedAt: new Date().toISOString() });
      }
    }

    void checkHealth();
    const interval = window.setInterval(() => void checkHealth(), 60_000);
    return () => {
      active = false;
      window.clearInterval(interval);
      controller?.abort();
    };
  }, []);

  const statusLabel = health.status === "ok" ? "Reachable" : health.status === "unreachable" ? "Unreachable" : "Checking";
  return (
    <section className="application-health-card" aria-live="polite" aria-label="Portfolio application health">
      <div className="application-health-main"><span className={`health-status-light health-${health.status}`} /><div><span className="section-kicker">LIVE APPLICATION CHECK</span><strong>Portfolio health endpoint</strong><small>{statusLabel} · GET /api/health · browser check every 60 seconds</small></div></div>
      <div className="application-health-meta"><span>Environment <strong>{health.environment || "—"}</strong></span><span>Version <strong>{health.version || "—"}</strong></span><span>Last check <strong>{health.checkedAt ? new Date(health.checkedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"}</strong></span></div>
      <p>This checks the portfolio web application endpoint only. It does not monitor AWS, Kubernetes, databases or external services.</p>
    </section>
  );
}
