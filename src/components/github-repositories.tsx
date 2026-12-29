"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/site-data";

type Repository = {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
};

type RepositoryResponse = {
  repositories: Repository[];
  message?: string;
};

export function GitHubRepositories() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      try {
        const response = await fetch("/api/github-repos", { signal: controller.signal, cache: "no-store" });
        const payload = await response.json() as RepositoryResponse;
        if (!response.ok) throw new Error(payload.message || "Repository data is unavailable.");
        setRepositories(Array.isArray(payload.repositories) ? payload.repositories : []);
        if (!payload.repositories?.length) setMessage("No public non-fork repositories were returned by GitHub.");
      } catch (error) {
        if (controller.signal.aborted) return;
        setMessage(error instanceof Error ? error.message : "Repository data is temporarily unavailable.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadRepositories();
    return () => controller.abort();
  }, []);

  return (
    <section className="github-repositories-section" aria-labelledby="github-repositories-title">
      <div className="section-heading-row"><div><span className="section-kicker">PUBLIC SOURCE CODE</span><h2 id="github-repositories-title">GitHub <span>repositories.</span></h2></div><p>Public repositories are fetched from GitHub&apos;s unauthenticated API and cached for up to an hour. A profile link remains available if the API is rate-limited.</p></div>
      {loading && <div className="github-repo-grid" aria-label="Loading GitHub repositories"><div className="repo-loading-card" /><div className="repo-loading-card" /><div className="repo-loading-card" /></div>}
      {!loading && repositories.length > 0 && <div className="github-repo-grid">
        {repositories.map((repo) => <article className="github-repo-card" key={repo.id}>
          <div className="github-repo-top"><span className="repo-icon">GH</span><span>{repo.stars} ★</span></div>
          <h3>{repo.name}</h3>
          <p>{repo.description || "Public repository. Open the project to view its source and documentation."}</p>
          <div className="github-repo-meta"><span>{repo.language || "Multiple / not specified"}</span><time dateTime={repo.updatedAt}>Updated {new Date(repo.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time></div>
          {repo.topics.length > 0 && <div className="tag-list">{repo.topics.map((topic) => <span className="tag" key={topic}>{topic}</span>)}</div>}
          <a className="text-link" href={repo.url} target="_blank" rel="noreferrer">Browse repository ↗</a>
        </article>)}
      </div>}
      {!loading && repositories.length === 0 && <div className="github-repo-fallback"><p>{message || "Repository listing is not available right now."}</p><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">Open GitHub profile ↗</a></div>}
      <p className="lab-footnote">Repository metadata is public information returned by GitHub. This component does not request private repository access or store a GitHub token.</p>
    </section>
  );
}
