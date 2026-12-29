import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { certification } from "@/lib/site-data";
import { CopyButton } from "@/components/copy-button";
import { BrandLogo } from "@/components/brand-logo";

export const metadata: Metadata = { title: "Certification", description: "RHCSA certification details and Red Hat verification link." };

export default function CertificationsPage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="CERTIFICATION" title={<>Credentials backed by <span>verification.</span></>} description="Professional certification details and the official provider verification portal." visual="education" /></div>
    <section className="section shell section-spaced">
      <article className="certification-detail-card">
        <div className="redhat-wordmark"><BrandLogo src="https://upload.wikimedia.org/wikipedia/commons/d/d8/Red_Hat_logo.svg" alt="Red Hat logo" fallback="Red Hat" className="redhat-logo" /></div>
        <div className="certification-detail-copy"><span className="section-kicker">SYSTEM ADMINISTRATION</span><h2>{certification.name}</h2><p className="certification-acronym">{certification.acronym}</p><div className="credential-id"><span>Credential ID</span><strong>{certification.credentialId}</strong><CopyButton value={certification.credentialId} label="Copy ID" /></div><p>This button opens Red Hat’s verification form with the credential ID prefilled and the lookup submitted. If Red Hat displays the blank form instead, enter the ID above and select Verify. Red Hat only displays certifications it considers current; the certification holder must have a personal Red Hat account mapped to this certification ID for the credential to appear.</p><div className="hero-actions"><a className="button button-primary" href={certification.verificationUrl} target="_blank" rel="noreferrer">Verify with Red Hat ↗</a><a className="button button-ghost" href={certification.providerUrl} target="_blank" rel="noreferrer">Certification details ↗</a></div></div>
      </article>
      <div className="education-note"><span className="note-icon">i</span><p>This is the certification supplied by you. The portfolio does not claim that the verification outcome has been independently checked.</p></div>
      <div className="detail-actions"><Link className="button button-ghost" href="/education">← Education</Link><Link className="button button-primary" href="/resume">View resume →</Link></div>
    </section>
  </main>;
}
