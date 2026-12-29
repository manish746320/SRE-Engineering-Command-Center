import type { Metadata } from "next";
import Link from "next/link";
import { InfrastructureArchitecture } from "@/components/infrastructure-architecture";
import { ApplicationHealthCard } from "@/components/application-health-card";
import { PageHero } from "@/components/page-hero";
import { SreOperationsLab } from "@/components/sre-operations-lab";

export const metadata: Metadata = {
  title: "SRE Operations Lab",
  description: "Explore simulated reliability incidents, infrastructure dependencies, SLO calculations and operational response workflows.",
};

const observabilityPillars = [
  { number: "01", title: "Metrics", signal: "What is changing?", detail: "Measure request rate, error rate, latency, saturation and service-level indicators over time.", examples: "Prometheus · CloudWatch · New Relic" },
  { number: "02", title: "Logs", signal: "What happened?", detail: "Use structured events, consistent timestamps and correlation identifiers to investigate a symptom with context.", examples: "ELK Stack · CloudWatch Logs" },
  { number: "03", title: "Traces", signal: "Where did time go?", detail: "Follow a request across service boundaries to identify slow spans, dependency failures and retry amplification.", examples: "OpenTelemetry · Distributed tracing" },
];

const deliveryStages = [
  ["01", "Commit", "Versioned source and review"],
  ["02", "Validate", "Lint, type-check and unit tests"],
  ["03", "Build", "Optimized Next.js production build"],
  ["04", "Deploy", "Promotion after checks pass"],
  ["05", "Verify", "Health endpoint and smoke checks"],
];

export default function CommandCenterPage() {
  return (
    <main id="top" className="detail-page">
      <div className="shell">
        <PageHero
          eyebrow="SRE ENGINEERING LAB"
          title={<>Observe. Respond. <span>Improve.</span></>}
          description="A hands-on reliability sandbox for incident response, infrastructure dependencies and service-level objectives. The scenarios are synthetic and run locally in your browser; no production infrastructure is connected."
          visual="nodes"
        />
      </div>

      <section className="section shell application-health-section"><ApplicationHealthCard /></section>

      <section id="operations-lab" className="section shell section-spaced operations-lab-section">
        <div className="section-heading-row">
          <div><span className="section-kicker">01 / PRACTICAL EXERCISES</span><h2>Operate the <span>scenario.</span></h2></div>
          <p>Choose a failure mode, interpret the signals, advance the response runbook and validate recovery. The error-budget calculator uses request counts you can change.</p>
        </div>
        <SreOperationsLab />
      </section>

      <section id="architecture" className="section section-band">
        <div className="shell section-spaced">
          <div className="section-heading-row">
            <div><span className="section-kicker">02 / INFRASTRUCTURE EXPLORER</span><h2>Follow the <span>request path.</span></h2></div>
            <p>Select a component to inspect what it does, what it depends on, what can fail and which signals help an operator detect the failure.</p>
          </div>
          <InfrastructureArchitecture />
          <p className="lab-footnote architecture-disclaimer">This is a technology-neutral reference architecture informed by common AWS and Kubernetes patterns. It is not a diagram of Cornerstone OnDemand or any deployed personal cloud environment.</p>
        </div>
      </section>

      <section id="observability" className="section shell section-spaced">
        <div className="section-heading-row">
          <div><span className="section-kicker">03 / OBSERVABILITY</span><h2>Three signals. <span>One service story.</span></h2></div>
          <p>Observability is most useful when telemetry can be correlated around the same service, request and time window.</p>
        </div>
        <div className="observability-grid">
          {observabilityPillars.map((item) => (
            <article className="observability-card" key={item.number}>
              <span>{item.number} / TELEMETRY</span><h3>{item.title}</h3><strong>{item.signal}</strong><p>{item.detail}</p><small>{item.examples}</small>
            </article>
          ))}
        </div>
        <div className="observability-practice"><div><span className="section-kicker">OPERATOR CHECK</span><h3>Can you connect the alert to evidence?</h3><p>A useful incident workflow starts with a user-facing symptom, narrows the affected dependency, and preserves enough context to validate the mitigation.</p></div><Link className="button button-ghost" href="/projects">Explore engineering case studies →</Link></div>
      </section>

      <section id="delivery" className="section section-band">
        <div className="shell section-spaced">
          <div className="section-heading-row"><div><span className="section-kicker">04 / DELIVERY RELIABILITY</span><h2>Safer changes, <span>repeatable delivery.</span></h2></div><p>The repository CI workflow validates code quality and builds the application. Production deployment remains a separate approval and platform configuration step.</p></div>
          <div className="delivery-pipeline">
            {deliveryStages.map(([number, title, detail], index) => <div className="delivery-stage" key={number}><span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < deliveryStages.length - 1 && <i aria-hidden="true">→</i>}</div>)}
          </div>
          <p className="lab-footnote">Pipeline visualisation of the intended delivery lifecycle. It does not claim that a production deployment or external smoke test has already run.</p>
        </div>
      </section>

      <section className="section shell section-spaced">
        <div className="section-heading-row"><div><span className="section-kicker">CONTINUE EXPLORING</span><h2>Reliability is a <span>practice.</span></h2></div></div>
        <div className="detail-actions"><Link className="button button-ghost" href="/">← Back home</Link><Link className="button button-primary" href="/projects">Read engineering case studies →</Link><Link className="button button-ghost" href="/achievements">View achievements →</Link></div>
      </section>
    </main>
  );
}
