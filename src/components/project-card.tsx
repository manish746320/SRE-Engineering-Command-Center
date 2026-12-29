import Link from "next/link";
import { featuredProject } from "@/lib/site-data";

export function ProjectCard() {
  return (
    <article className="project-card featured-project-card">
      <div className="project-visual" aria-hidden="true">
        <div className="project-visual-top"><span /><span /><span /><b>service-topology / overview</b></div>
        <div className="topology-map">
          <span className="topology-line line-a" /><span className="topology-line line-b" /><span className="topology-line line-c" />
          <i className="topology-node node-1">API</i><i className="topology-node node-2">APP</i><i className="topology-node node-3">DB</i><i className="topology-node node-4">OBS</i>
        </div>
        <span className="project-visual-caption">ENGINEERING DEMONSTRATION · IN PROGRESS</span>
      </div>
      <div className="project-card-body">
        <div className="card-topline"><span className="section-kicker">{featuredProject.category}</span><span className="status-pill status-planned">{featuredProject.status}</span></div>
        <h3>{featuredProject.title}</h3>
        <p>{featuredProject.summary}</p>
        <div className="tag-list">{featuredProject.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        <div className="project-card-actions"><a className="text-link" href={featuredProject.github} target="_blank" rel="noreferrer">GitHub profile <span>↗</span></a><Link className="text-link" href="/projects">Project details <span>→</span></Link></div>
      </div>
    </article>
  );
}
