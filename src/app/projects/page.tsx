import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { GitHubRepositories } from "@/components/github-repositories";
import { profile } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Engineering Projects & Case Studies",
  description: "SRE engineering demonstrations, reference architectures and case-study walkthroughs covering Kubernetes, AWS, observability and incident response.",
};

const caseStudies = [
  {
    number: "01", category: "PERSONAL ENGINEERING PROJECT", status: "In active development", title: "SRE Engineering Command Center",
    summary: "A Next.js and TypeScript portfolio platform with a browser-based reliability sandbox, interactive service architecture, SLO calculator and incident-response exercises.",
    problem: "A static portfolio cannot demonstrate how an SRE reasons about reliability, failure domains, telemetry and recovery.",
    approach: ["Build a modular Next.js application with reusable pages and shared design tokens.", "Create deterministic incident scenarios that alter synthetic service signals and expose a response runbook.", "Calculate availability and request-based error-budget consumption from explicit eligible-request inputs.", "Keep the simulation local and label all generated telemetry so it cannot be mistaken for production data."],
    validation: "Production build, TypeScript checks, linting and unit tests are part of the repository quality workflow. A live external telemetry integration is not claimed.",
    stack: ["Next.js", "React", "TypeScript", "Node.js tests", "GitHub Actions"],
  },
  {
    number: "02", category: "REFERENCE SCENARIO · NOT A CLIENT DELIVERY CLAIM", status: "Engineering walkthrough", title: "Kubernetes workload reliability",
    summary: "A reference design for keeping a containerized API available through rolling deployments, capacity changes and pod-level failures.",
    problem: "A workload can become unavailable when readiness is not modelled correctly, resource requests are unsuitable or rollout safety is not configured.",
    approach: ["Define readiness and liveness probes around actual application behaviour rather than process existence alone.", "Set resource requests and limits, then observe CPU and memory saturation under representative load.", "Use rolling-update settings and PodDisruptionBudgets to manage voluntary disruption.", "Use autoscaling signals that reflect demand while checking that downstream dependencies can absorb additional replicas.", "Validate rollback and recovery paths before relying on them during an incident."],
    validation: "A real implementation should be validated in a disposable cluster with rollout, node-drain, saturation and dependency-failure exercises. This portfolio documents the design approach; it does not claim a deployed cluster for this case study.",
    stack: ["Kubernetes", "Amazon EKS", "Docker", "Linux", "Prometheus"],
  },
  {
    number: "03", category: "REFERENCE DESIGN · INFRASTRUCTURE AS CODE", status: "Engineering walkthrough", title: "Repeatable AWS infrastructure automation",
    summary: "A reference approach for provisioning a maintainable AWS environment with clear ownership, least-privilege access and repeatable changes.",
    problem: "Manual infrastructure changes are difficult to review, reproduce and recover when environments drift or access is too broad.",
    approach: ["Separate reusable Terraform modules from environment-specific values and state configuration.", "Use narrowly scoped IAM roles and avoid committing credentials or state files to source control.", "Model network, compute, load-balancing and storage dependencies explicitly.", "Run formatting, validation and plan review before an approved apply step.", "Document drift handling, state recovery and change ownership."],
    validation: "A real deployment should use a disposable account, a remote state backend with locking and budget alerts. No AWS resources are provisioned by this portfolio demonstration.",
    stack: ["AWS", "Terraform", "IAM", "EC2 / EKS", "GitHub Actions"],
  },
  {
    number: "04", category: "OPERATIONAL WORKFLOW · OBSERVABILITY", status: "Engineering walkthrough", title: "Observability and incident response",
    summary: "A symptom-to-evidence-to-action workflow that connects service-level signals with logs, traces, mitigation and post-incident learning.",
    problem: "Dashboards that show isolated infrastructure metrics can make it difficult to understand user impact and identify the failing dependency.",
    approach: ["Start with user-facing SLIs such as successful eligible requests and latency percentiles.", "Correlate metrics with structured logs and distributed traces using consistent service and request context.", "Alert on actionable symptoms and use a runbook that records impact, owner, mitigation and verification.", "Review the incident timeline and turn detection or recovery gaps into owned follow-up work."],
    validation: "A production version would require real application instrumentation, a telemetry collector, storage and alert routing. Tool names in this case study describe the intended approach, not a connected live stack.",
    stack: ["Prometheus", "Grafana", "ELK Stack", "New Relic", "OpenTelemetry"],
  },
];

export default function ProjectsPage() {
  return (
    <main id="top" className="detail-page">
      <div className="shell"><PageHero eyebrow="ENGINEERING PROJECTS" title={<>Build, measure, <span>improve.</span></>} description="Case studies focus on engineering decisions, failure modes, validation and operational trade-offs. Personal implementation work is distinguished from reference scenarios." visual="projects" /></div>
      <section className="section shell section-spaced">
        <div className="section-heading-row"><div><span className="section-kicker">ENGINEERING CASE STUDIES</span><h2>Problems, decisions <span>and verification.</span></h2></div><p>Expand each case study to explore the problem, approach, technical stack and evidence needed to validate the design.</p></div>
        <div className="case-study-list">
          {caseStudies.map((item) => <details className="case-study-card" key={item.number} open={item.number === "01"}>
            <summary><div className="case-study-number">{item.number}</div><div className="case-study-heading"><span className="section-kicker">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p></div><span className="case-study-status">{item.status}</span><span className="case-study-toggle" aria-hidden="true">＋</span></summary>
            <div className="case-study-body">
              <div><span className="case-study-label">PROBLEM STATEMENT</span><p>{item.problem}</p></div>
              <div><span className="case-study-label">ENGINEERING APPROACH</span><ol>{item.approach.map((step) => <li key={step}>{step}</li>)}</ol></div>
              <div className="case-study-validation"><span className="case-study-label">VALIDATION & HONEST SCOPE</span><p>{item.validation}</p></div>
              <div className="tag-list">{item.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            </div>
          </details>)}
        </div>
        <GitHubRepositories />
        <div className="github-callout"><div><span className="section-kicker">SOURCE CODE</span><h3>Explore the public repository.</h3><p>Browse the portfolio source and future project implementations. Repository content is separate from employer systems and confidential work.</p></div><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub ↗</a></div>
        <div className="detail-actions"><Link className="button button-ghost" href="/command-center">Explore the SRE Lab</Link><Link className="button button-primary" href="/contact">Discuss an engineering opportunity →</Link></div>
      </section>
    </main>
  );
}
