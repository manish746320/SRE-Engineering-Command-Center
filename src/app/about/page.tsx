import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "About", description: "About Manish Choudhary and his approach to Site Reliability Engineering." };

const principles = [
  ["Reliability is measurable", "Use service-level indicators, objectives and actionable alerting to understand reliability instead of relying on assumptions."],
  ["Automation reduces toil", "Prefer repeatable infrastructure, clear runbooks and scripts for recurring operational work."],
  ["Incidents create learning", "Investigate system behaviour, identify contributing factors and improve the service through blameless reviews."],
  ["Observability supports decisions", "Bring metrics, logs and traces together so that system behaviour can be understood during normal operations and incidents."],
];

export default function AboutPage() {
  return <main id="top" className="detail-page">
    <div className="shell"><PageHero eyebrow="ABOUT MANISH" title={<>An SRE mindset built around <span>reliability.</span></>} description="I work across cloud infrastructure, container platforms, automation and observability, with a focus on keeping production services dependable and easier to operate." visual="nodes" /></div>
    <section className="section shell section-spaced">
      <div className="about-profile-grid">
        <div className="about-profile-copy"><span className="section-kicker">PROFESSIONAL SUMMARY</span><h2>Engineering for <span>resilience and clarity.</span></h2><p>I&apos;m Manish Choudhary, a Site Reliability Engineer with 2+ years of experience supporting scalable production systems across AWS and on-prem environments. My work includes Kubernetes and Docker operations, infrastructure provisioning, CI/CD workflows, observability, 24/7 production support and incident response.</p><p>I enjoy connecting operational discipline with automation: making systems easier to understand, deployments more repeatable and failures easier to diagnose and recover from.</p><div className="hero-actions"><Link className="button button-primary" href="/experience">Explore experience →</Link><Link className="button button-ghost" href="/resume">View resume ↗</Link></div></div>
        <aside className="about-profile-panel"><span className="profile-symbol">MC</span><span className="section-kicker">ENGINEERING FOCUS</span><strong>AWS · Kubernetes · Observability</strong><p>Cloud and hybrid infrastructure, system reliability, automation and operational readiness.</p><div className="profile-panel-line"><span>Location</span><b>Pune, India</b></div><div className="profile-panel-line"><span>Certification</span><b>RHCSA</b></div></aside>
      </div>
    </section>
    <section className="section section-band"><div className="shell section-spaced"><div className="section-heading-row"><div><span className="section-kicker">HOW I APPROACH SRE</span><h2>Principles behind the <span>work.</span></h2></div><p>Practical habits that support operational excellence and sustainable service ownership.</p></div><div className="capability-grid">{principles.map(([title, body], index) => <article className="capability-card" key={title}><span className="capability-icon">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
  </main>;
}
