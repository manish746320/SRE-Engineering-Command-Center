import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { skillGroups } from "@/lib/site-data";

export const metadata: Metadata = { title: "Technical Skills", description: "SRE, DevOps, cloud, observability and automation skills." };

export default function SkillsPage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="TECHNICAL EXPERTISE" title={<>The tools behind <span>reliable systems.</span></>} description="Technologies and operational practices listed in my professional profile, grouped by the work they support." visual="nodes" /></div>
    <section className="section shell section-spaced"><div className="skills-detail-grid">{skillGroups.map((group) => <article className="skills-detail-card" key={group.number}><span className="skill-number">{group.number} / DOMAIN</span><h3>{group.title}</h3><p>{group.description}</p><div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></article>)}</div>
      <div className="education-note"><span className="note-icon">i</span><p>These are skills and tools listed in the supplied resume. The site deliberately avoids invented percentage-based proficiency scores.</p></div>
      <div className="detail-actions"><Link className="button button-ghost" href="/">← Back home</Link><Link className="button button-primary" href="/projects">Explore projects →</Link></div>
    </section></main>;
}
