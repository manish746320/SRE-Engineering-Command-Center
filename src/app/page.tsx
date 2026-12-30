import Link from "next/link";
import { skillGroups, certification } from "@/lib/site-data";
import { ProjectCard } from "@/components/project-card";
import { SocialLinks } from "@/components/social-links";
import { SrePrinciples } from "@/components/sre-principles";

export default function HomePage() {
  return (
    <main id="top">
      <section className="home-hero shell">
        <div className="hero-copy">
          <span className="eyebrow"><i className="status-dot" /> SITE RELIABILITY ENGINEER · PUNE, INDIA</span>
          <p className="hero-overline">HELLO, I&apos;M</p>
          <h1>Manish <span>Choudhary.</span></h1>
          <h2>Engineering reliable systems for the real world.</h2>
          <p className="hero-description">A Site Reliability Engineer with 2.8+ years of experience supporting production systems across AWS and on-prem environments. Focused on Kubernetes, infrastructure automation, CI/CD, observability and incident response.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">Explore SRE work <span>↗</span></Link>
            <Link className="button button-ghost" href="/resume">View resume <span>↗</span></Link>
          </div>
          <SocialLinks variant="compact" />
        </div>
        <div className="hero-console-wrap">
          <div className="hero-orb orb-a" /><div className="hero-orb orb-b" />
          <div className="hero-console">
            <div className="console-bar"><div className="console-dots"><i /><i /><i /></div><span>MANISH / ENGINEERING PROFILE</span><b>● PROFILE</b></div>
            <div className="console-body">
              <span className="console-muted">$ whoami</span><strong className="console-name">manish-choudhary</strong>
              <span className="console-muted">$ reliability-focus --list</span>
              <div className="console-tags"><span>AWS</span><span>Kubernetes</span><span>Docker</span><span>Ansible</span></div>
              <span className="console-muted">$ observability --stack</span>
              <p>Prometheus · Grafana · ELK · New Relic · OpenTelemetry</p>
              <div className="console-separator" />
              <div className="console-stat-row">
                <div><b>2.8+</b><small>Years in SRE</small></div>
                <div><b>24/7</b><small>Production ops</small></div>
                <div><b>RHCSA</b><small>Certification</small></div>
              </div>
              <small className="console-footnote">Professional profile highlights · no live production telemetry</small>
            </div>
          </div>
          <div className="float-note float-note-top"><span className="pulse-dot" /> Production-minded engineering</div>
          <div className="float-note float-note-bottom">SLI <b>→</b> SLO <b>→</b> Reliability</div>
        </div>
      </section>

      <section className="proof-strip shell" aria-label="Professional highlights">
        <div><span className="proof-label">PRODUCTION ENVIRONMENTS</span><strong>AWS + On-prem</strong></div>
        <div><span className="proof-label">CONTAINER PLATFORM</span><strong>Kubernetes / EKS</strong></div>
        <div><span className="proof-label">OBSERVABILITY</span><strong>Metrics · Logs · Traces</strong></div>
        <div><span className="proof-label">OPERATIONS</span><strong>24/7 on-call support</strong></div>
      </section>

      <section className="section shell section-spaced" id="what-i-do">
        <div className="section-heading-row"><div><span className="section-kicker">01 / WHAT I DO</span><h2>Reliability is an <span>engineering practice.</span></h2></div><p>From production operations to automation and observability, I focus on systems that are measurable, recoverable and maintainable.</p></div>
        <div className="capability-grid">
          <article className="capability-card"><span className="capability-icon">01</span><h3>Measure reliability</h3><p>SLIs, SLOs, alert thresholds and service health signals.</p><Link href="/skills">Explore reliability skills →</Link></article>
          <article className="capability-card"><span className="capability-icon">02</span><h3>Observe systems</h3><p>Metrics, centralized logs, tracing and actionable alerting.</p><Link href="/skills">Explore observability →</Link></article>
          <article className="capability-card"><span className="capability-icon">03</span><h3>Respond to incidents</h3><p>Troubleshooting, root cause analysis, recovery and postmortems.</p><Link href="/experience">View experience →</Link></article>
          <article className="capability-card"><span className="capability-icon">04</span><h3>Automate operations</h3><p>Infrastructure as Code, configuration management and scripting.</p><Link href="/projects">View engineering work →</Link></article>
        </div>
      </section>

      <SrePrinciples />

      <section className="section section-band command-teaser-section">
        <div className="shell command-teaser">
          <div className="command-teaser-copy">
            <span className="section-kicker">SRE ENGINEERING LAB</span>
            <h2>Explore the <span>Command Center.</span></h2>
            <p>Explore incident scenarios, service dependencies and SLO calculations in a browser-based sandbox. Every metric is clearly labelled as simulated.</p>
            <Link className="button button-primary" href="/command-center">Open Command Center <span>↗</span></Link>
          </div>
          <div className="command-teaser-visual" aria-label="Command center dashboard concept, simulated values">
            <div className="teaser-window-bar"><span /><span /><span /><b>RELIABILITY / OVERVIEW</b><small>DEMO</small></div>
            <div className="teaser-metric-row"><div><small>SIMULATED AVAILABILITY</small><strong>99.92%</strong><i>Reference baseline</i></div><div><small>SIMULATED LATENCY P95</small><strong>182 ms</strong><i>Reference baseline</i></div></div>
            <div className="teaser-topology"><span>EDGE</span><i /><span>API</span><i /><span>OBS</span></div>
            <div className="teaser-bars"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <p>SIMULATED BASELINE · OPEN LAB TO RUN INCIDENTS</p>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="shell split-section">
          <div><span className="section-kicker">02 / EXPERIENCE SNAPSHOT</span><h2>Production experience.<br /><span>Operational ownership.</span></h2><p>Site Reliability Engineer at Cornerstone OnDemand, supporting business-critical systems across AWS and on-prem environments.</p><Link className="text-link" href="/experience">View full experience <span>→</span></Link></div>
          <div className="experience-snapshot"><div className="snapshot-top"><span className="snapshot-mark">C</span><div><strong>Cornerstone OnDemand</strong><small>Site Reliability Engineer · Pune</small></div><span className="status-pill status-live">APR 2024 — PRESENT</span></div><div className="snapshot-divider" /><div className="snapshot-tags">{["AWS / EKS", "Docker", "Ansible", "Prometheus", "Grafana", "Jenkins", "Incident response"].map((x) => <span className="tag" key={x}>{x}</span>)}</div><p>Resume-supported responsibilities and tools. No client systems, internal dashboards or confidential company information are displayed.</p></div>
        </div>
      </section>

      <section className="section shell section-spaced" id="skills">
        <div className="section-heading-row"><div><span className="section-kicker">03 / TECHNICAL TOOLKIT</span><h2>Core SRE <span>capabilities.</span></h2></div><Link className="text-link" href="/skills">All skills and tools →</Link></div>
        <div className="skill-preview-grid">
          {skillGroups.slice(0, 4).map((group) => {
            const previewSkills = group.skills
              .filter((skill) => skill.toLowerCase() !== "terraform")
              .slice(0, 5);

            return (
              <article className="skill-preview" key={group.title}>
                <span>{group.number}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list">
                  {previewSkills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-band">
        <div className="shell">
          <div className="section-heading-row"><div><span className="section-kicker">04 / FEATURED PROJECT</span><h2>Building an SRE <span>Command Center.</span></h2></div><Link className="text-link" href="/projects">All project details →</Link></div>
          <ProjectCard />
        </div>
      </section>

      <section className="section shell section-spaced home-credentials">
        <div className="credential-preview"><span className="section-kicker">05 / EDUCATION</span><h2>Academic foundation.</h2><strong>9.79 CGPA</strong><p>Master of Science · Information Technology</p><small>HSNC University, Mumbai · 2021–2023</small><Link className="text-link" href="/education">Explore education →</Link></div>
        <div className="credential-preview"><span className="section-kicker">06 / CERTIFICATION</span><h2>Verified skills matter.</h2><strong>{certification.acronym}</strong><p>{certification.name}</p><small>Credential ID: {certification.credentialId}</small><Link className="text-link" href="/certifications">View credential details →</Link></div>
        <div className="credential-preview"><span className="section-kicker">07 / ACHIEVEMENTS</span><h2>Milestones and growth.</h2><strong>Selected</strong><p>Professional contributions, education and credentials.</p><small>Resume-supported highlights with clear source context.</small><Link className="text-link" href="/achievements">Explore achievements →</Link></div>
      </section>

      <section className="closing-cta"><div className="shell closing-cta-inner"><div><span className="section-kicker">LET&apos;S CONNECT</span><h2>Discuss reliability, cloud and engineering.</h2><p>For professional opportunities, technical discussions or project conversations.</p></div><div className="hero-actions"><Link className="button button-primary" href="/contact">Contact me <span>↗</span></Link><Link className="button button-ghost" href="/resume">See my resume</Link></div></div></section>
    </main>
  );
}
