import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { profile } from "@/lib/site-data";

export const metadata: Metadata = { title: "Resume", description: "Preview or download the PDF resume of Manish Choudhary." };

export default function ResumePage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="RESUME / PDF" title={<>A closer look at my <span>experience.</span></>} description="Preview the current PDF resume or download a copy for your records." visual="resume" /></div>
    <section className="section shell section-spaced resume-page-section">
      <div className="resume-toolbar"><div><span className="section-kicker">MANISH CHOUDHARY · SRE</span><h2>Professional resume</h2><p>PDF preview may depend on the browser&apos;s built-in PDF viewer.</p></div><div className="hero-actions"><a className="button button-primary" href={profile.resume} download="Manish-Choudhary-SRE-Resume.pdf">Download resume ↓</a><a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">Open PDF ↗</a></div></div>
      <div className="pdf-frame-wrap"><iframe className="pdf-frame" src={`${profile.resume}#view=FitH`} title="Manish Choudhary resume PDF"><p>Your browser cannot display this PDF. <a href={profile.resume}>Download the resume instead.</a></p></iframe></div>
      <div className="pdf-fallback"><span className="pdf-icon">PDF</span><div><strong>Can&apos;t see the preview?</strong><p>Open the PDF in a new tab or download it directly.</p></div><a className="text-link" href={profile.resume} download>Download PDF ↗</a></div>
      <div className="resume-bottom-cta"><span>Ready to discuss an SRE opportunity?</span><Link className="button button-primary" href="/contact">Contact me →</Link></div>
    </section>
  </main>;
}
