import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { featuredProject, profile } from "@/lib/site-data";

export const metadata: Metadata = { title: "Projects", description: "SRE engineering projects and practical demonstrations." };

export default function ProjectsPage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="ENGINEERING PROJECTS" title={<>Build, measure, <span>improve.</span></>} description="A project showcase focused on practical reliability engineering. Only verified repositories and live demonstrations will be linked here." visual="projects" /></div>
    <section className="section shell section-spaced">
      <div className="section-heading-row"><div><span className="section-kicker">FEATURED WORK</span><h2>Engineering <span>in progress.</span></h2></div><span className="status-pill status-planned">DEVELOPMENT TRACK</span></div>
      <article className="project-detail-card">
        <div className="project-detail-visual"><div className="detail-visual-grid"><span>API GATEWAY</span><span>APPLICATION</span><span>METRICS</span><span>LOGS / TRACES</span><i>↔</i><i>↔</i><i>↔</i></div><span className="project-visual-caption">SRE PLATFORM CONCEPT · NOT A LIVE PRODUCTION SYSTEM</span></div>
        <div className="project-detail-copy"><div className="card-topline"><span className="section-kicker">{featuredProject.category}</span><span className="status-pill status-planned">{featuredProject.status}</span></div><h3>{featuredProject.title}</h3><p>{featuredProject.summary}</p><h4>Planned engineering demonstrations</h4><ul className="responsibility-list">{featuredProject.plannedFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="tag-list">{featuredProject.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><div className="project-card-actions"><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">Browse GitHub ↗</a><a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">More projects ↗</a></div></div>
      </article>
      <div className="github-callout"><div><span className="section-kicker">MORE REPOSITORIES</span><h3>Explore my GitHub profile.</h3><p>Additional projects will be added here as their repositories and documentation are ready to share.</p></div><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub ↗</a></div>
    </section>
  </main>;
}
