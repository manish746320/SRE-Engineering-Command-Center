import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { PageHero } from "@/components/page-hero";
import { ExperienceTenure } from "@/components/experience-tenure";
import styles from "./experience.module.css";
import { experience } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional SRE experience at Cornerstone OnDemand.",
};

export default function ExperiencePage() {
  return (
    <main id="top" className="detail-page">
      <div className="shell">
        <PageHero
          eyebrow="PROFESSIONAL EXPERIENCE"
          title={<>Work where <span>reliability matters.</span></>}
          description="A focused view of my professional SRE experience, responsibilities and technologies used across production operations."
          visual="experience"
        />
      </div>

      <section className="section shell section-spaced">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">WORK HISTORY</span>
            <h2>Professional <span>journey.</span></h2>
          </div>
          <span className="status-pill status-live">1 EXPERIENCE ENTRY</span>
        </div>

        <details className="experience-accordion" open>
          <summary>
            <span>Work</span>
            <span className="accordion-symbol" aria-hidden="true">+</span>
          </summary>

          <article className="experience-detail-card">
            <div className="experience-logo-wrap">
              <a
                className="experience-logo-link"
                href="https://www.cornerstoneondemand.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Cornerstone official website (opens in a new tab)"
                title="Visit Cornerstone official website"
              >
                <BrandLogo
                  src="https://upload.wikimedia.org/wikipedia/commons/9/93/Cornerstone_OnDemand_Logo.svg"
                  alt="Cornerstone logo"
                  fallback="cornerstone"
                  className="company-logo"
                />
              </a>
            </div>

            <div className="experience-detail-main">
              <div className="experience-detail-top">
                <div>
                  <div className={styles.periodRow}>
                    <span className="section-kicker">{experience.period}</span>
                    <ExperienceTenure start="2024-04" />
                  </div>
                  <h3>{experience.role}</h3>
                  <h4>{experience.company}</h4>
                </div>
                <div className="experience-meta">
                  <span>{experience.location}</span>
                  <span>Production / hybrid environments</span>
                </div>
              </div>

              <p className="experience-summary">{experience.summary}</p>
              <ul className="responsibility-list">
                {experience.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="tag-list">
                {experience.technologies.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          </article>
        </details>

        <p className="confidentiality-note">
          This page describes responsibilities at a high level. It does not disclose employer-confidential architecture, customer details, internal metrics or proprietary systems.
        </p>

        <div className="detail-actions">
          <Link className="button button-ghost" href="/">← Back home</Link>
          <Link className="button button-primary" href="/skills">Explore technical skills →</Link>
        </div>
      </section>
    </main>
  );
}
