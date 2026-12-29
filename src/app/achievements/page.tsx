import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ExperienceTenure } from "@/components/experience-tenure";
import { certification, education, profile } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Selected professional milestones, education and reliability engineering highlights from Manish Choudhary's profile.",
};

const milestones = [
  { number: "01", value: null, title: "Site Reliability Engineering", detail: "Production support experience across AWS and on-premises environments, as described in the supplied professional profile.", kind: "Career" },
  { number: "02", value: "20%", title: "Reported MTTR improvement", detail: "A reduction attributed in the resume to reliability practices and operational improvements. This is a resume-reported contribution, not an independently audited portfolio metric.", kind: "Reliability" },
  { number: "03", value: "RHCSA", title: "Red Hat certification", detail: `Credential ID ${certification.credentialId}. Use the official provider portal to verify holder details and current status.`, kind: "Certification" },
  { number: "04", value: "9.79", title: "Master's degree CGPA", detail: `${education[0].degree} in ${education[0].field}, ${education[0].institution}, ${education[0].period}.`, kind: "Education" },
  { number: "05", value: "24/7", title: "Production operations", detail: "On-call participation, incident response, root-cause analysis and post-incident learning are included in the supplied experience summary.", kind: "Operations" },
  { number: "06", value: "AWS · EKS", title: "Hybrid infrastructure focus", detail: "Responsibilities and technologies listed in the professional profile include cloud and on-premises infrastructure, Kubernetes and automation.", kind: "Engineering" },
];

export default function AchievementsPage() {
  return (
    <main id="top" className="detail-page">
      <div className="shell"><PageHero eyebrow="PROFESSIONAL MILESTONES" title={<>Progress built through <span>practice.</span></>} description="Selected milestones from my professional experience, education and certification profile. Claims are kept traceable to the information supplied for this portfolio." visual="education" /></div>
      <section className="section shell section-spaced">
        <div className="section-heading-row"><div><span className="section-kicker">SELECTED HIGHLIGHTS</span><h2>Credentials and <span>contributions.</span></h2></div><p>This section highlights resume-supported information. It does not imply awards, independent verification or results beyond the evidence described.</p></div>
        <div className="achievement-grid">
          {milestones.map((item) => <article className="achievement-card" key={item.number}><div className="achievement-card-top"><span>{item.number} / {item.kind.toUpperCase()}</span><i aria-hidden="true" /></div><strong className="achievement-value">{item.kind === "Career" ? <ExperienceTenure start="2024-04" variant="inherit" /> : item.value}</strong><h3>{item.title}</h3><p>{item.detail}</p></article>)}
        </div>
        <div className="achievement-verification"><div><span className="section-kicker">CREDENTIAL VERIFICATION</span><h3>{certification.name}</h3><p>Credential ID: <strong>{certification.credentialId}</strong>. Verification is handled by the certification provider.</p></div><a className="button button-primary" href={profile.certificationUrl} target="_blank" rel="noreferrer">Open Red Hat verification ↗</a></div>
        <div className="detail-actions"><Link className="button button-ghost" href="/experience">Review experience</Link><Link className="button button-primary" href="/resume">Open resume →</Link><Link className="button button-ghost" href="/contact">Get in touch</Link></div>
      </section>
    </main>
  );
}
