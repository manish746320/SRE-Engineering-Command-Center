import type { Metadata } from "next";
import Link from "next/link";
import { CommandCenterDashboard } from "@/components/command-center-dashboard";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "SRE Command Center",
  description: "An interactive SRE dashboard demonstration covering service health, observability and incident response.",
};

export default function CommandCenterPage() {
  return (
    <main id="top" className="detail-page">
      <div className="shell">
        <PageHero
          eyebrow="SRE ENGINEERING LAB"
          title={<>Observe. Respond. <span>Improve.</span></>}
          description="Explore an interactive command-center concept for service health, telemetry and incident response. All values on this page are simulated until real monitoring sources are connected."
          visual="nodes"
        />
      </div>
      <section className="section shell section-spaced command-center-page-section">
        <div className="section-heading-row">
          <div><span className="section-kicker">INTERACTIVE DEMONSTRATION</span><h2>Reliability <span>command center.</span></h2></div>
          <span className="status-pill status-planned">SIMULATION MODE</span>
        </div>
        <CommandCenterDashboard />
        <div className="command-center-explainer">
          <span className="section-kicker">WHAT THIS DEMONSTRATES</span>
          <div className="command-explainer-grid">
            <article><strong>01 / SLI</strong><h3>Measure user-facing signals</h3><p>Availability, latency and error rate are example service indicators.</p></article>
            <article><strong>02 / SLO</strong><h3>Set a reliability objective</h3><p>Objectives create an explicit reliability target and an error-budget policy.</p></article>
            <article><strong>03 / INCIDENT</strong><h3>Practise response</h3><p>Use the incident control to see how a degraded service state changes the dashboard.</p></article>
          </div>
        </div>
        <div className="detail-actions"><Link className="button button-ghost" href="/">← Back home</Link><Link className="button button-primary" href="/projects">View engineering projects →</Link></div>
      </section>
    </main>
  );
}
