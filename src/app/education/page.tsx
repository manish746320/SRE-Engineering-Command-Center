import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { PageHero } from "@/components/page-hero";
import { education } from "@/lib/site-data";

export const metadata: Metadata = { title: "Education", description: "Academic qualifications of Manish Choudhary." };

export default function EducationPage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="ACADEMIC BACKGROUND" title={<>Education & <span>qualifications.</span></>} description="An academic foundation in Information Technology from Mumbai-based universities." visual="education" /></div>
    <section className="section shell section-spaced">
      <div className="section-heading-row"><div><span className="section-kicker">DEGREES RECEIVED</span><h2>Academic <span>journey.</span></h2></div><p>Institution logos link to their official websites. Academic details are presented as provided.</p></div>
      <div className="education-grid">
        {education.map((item) => <article className={`education-detail-card ${item.kind === "postgraduate" ? "education-featured" : ""}`} key={item.institution}>
          <div className="education-card-head"><BrandLogo src={item.logo} alt={item.logoAlt} fallback={item.kind === "postgraduate" ? "HSNC" : "MU"} className="university-logo" /><span className="education-period">{item.period}</span></div>
          <span className="section-kicker">{item.kind === "postgraduate" ? "POSTGRADUATE DEGREE" : "UNDERGRADUATE DEGREE"}</span>
          <h3>{item.degree}</h3><h4>{item.field}</h4><p>{item.institution}</p>
          {item.result ? <div className="cgpa-panel"><span>ACADEMIC PERFORMANCE</span><strong>9.79</strong><small>CGPA</small></div> : <div className="education-result-placeholder">Bachelor&apos;s degree · 2018–2021</div>}
          <a className="text-link" href={item.website} target="_blank" rel="noreferrer">Visit institution website ↗</a>
        </article>)}
      </div>
      <div className="education-note"><span className="note-icon">i</span><p>The 9.79 CGPA is shown for the Master&apos;s degree based on the information you provided. No undergraduate score has been added because none was supplied.</p></div>
      <div className="detail-actions"><Link className="button button-ghost" href="/">← Back home</Link><Link className="button button-primary" href="/certifications">View certification →</Link></div>
    </section>
  </main>;
}
