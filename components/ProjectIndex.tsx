"use client";
import { useState } from "react";
import {
  Clapperboard,
  Layers3,
  Columns3,
  Wallet,
  Code2,
  ChartNoAxesColumn,
  GitFork,
  Globe,
} from "lucide-react";
import { filters, filterProjects, projects } from "@/data/projects";
const icons = {
  film: Clapperboard,
  layers: Layers3,
  board: Columns3,
  wallet: Wallet,
  code: Code2,
  chart: ChartNoAxesColumn,
};
export function ProjectIndex() {
  const [tag, setTag] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const matches = filterProjects(tag);
  const visible = tag === "All" && !expanded ? matches.slice(0, 4) : matches;
  return (
    <section id="projects" className="section wrap">
      <div className="section-title">
        <div>
          <p className="section-kicker">Project index</p>
          <h2>
            Selected work<span>.</span>
          </h2>
        </div>
        <span className="mono">{projects.length} projects</span>
      </div>
      <div className="filters" aria-label="Filter by technology">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={tag === f}
            onClick={() => {
              setTag(f);
              setExpanded(false);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="cards" aria-live="polite">
        {visible.map((p) => {
          const Icon = icons[p.icon];
          return (
            <article key={p.name} className="project">
              <div className="project-top">
                <span className={"stamp " + p.icon}>
                  <Icon aria-hidden size={25} />
                </span>
                <span className="mono">{p.kind}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              {p.contribution && (
                <p className="contribution">{p.contribution}</p>
              )}
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {(p.repo || p.live) && (
                <div className="project-links">
                  {p.repo && (
                    <a href={p.repo} aria-label={p.name + " repository"}>
                      <GitFork size={16} />
                      Repository
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} aria-label={p.name + " live demo"}>
                      <Globe size={16} />
                      Live demo
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
      {tag === "All" && (
        <button
          className="secondary more"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? "Show featured projects"
            : "Show all " + projects.length + " projects"}
        </button>
      )}
    </section>
  );
}
