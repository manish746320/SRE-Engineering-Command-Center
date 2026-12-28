import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  visual?: "nodes" | "education" | "experience" | "projects" | "contact" | "resume";
};

export function PageHero({ eyebrow, title, description, visual = "nodes" }: Props) {
  return (
    <section className={`page-hero page-hero-${visual}`}>
      <div className="page-hero-copy">
        <span className="eyebrow"><i className="status-dot" />{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className={`page-hero-art art-${visual}`} aria-hidden="true">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-core">{visual === "education" ? "✦" : visual === "experience" ? "↗" : visual === "projects" ? "⌘" : visual === "contact" ? "@" : visual === "resume" ? "PDF" : "SRE"}</div>
        <span className="art-node n1" /><span className="art-node n2" /><span className="art-node n3" /><span className="art-node n4" />
        <span className="art-label label-one">RELIABILITY</span>
        <span className="art-label label-two">OBSERVABILITY</span>
      </div>
    </section>
  );
}
