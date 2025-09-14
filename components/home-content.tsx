"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./project-card";
import type { Project } from "../data/projects";

type Props = { projects: Project[] };

function filter(projects: Project[], q: string, tag: string) {
  const qn = q.trim().toLowerCase();
  return projects
    .filter((p) => {
      const matchesQ =
        !qn ||
        [p.title, p.blurb, ...p.tags, ...p.tech]
          .join(" ")
          .toLowerCase()
          .includes(qn);
      const matchesTag = tag === "all" || p.tags.includes(tag);
      return matchesQ && matchesTag;
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export default function HomeContent({ projects }: Props) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("all");

  const allTags = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.tags))).sort(),
    [projects]
  );

  const items = filter(projects, q, tag);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-accent">AI Projects</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Quick experiments and ships. Search or filter below.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row gap-2">
        <label htmlFor="project-search" className="sr-only">
          Search projects
        </label>
        <input
          id="project-search"
          className="w-full rounded-md border-2 border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Search projects by name, tag, or tech…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <label htmlFor="project-tag" className="sr-only">
          Filter by tag
        </label>
        <select
          id="project-tag"
          className="rounded-md border-2 border-border px-3 py-2 w-full sm:w-40 focus:outline-none focus:ring-2 focus:ring-accent"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="all">all</option>
          {allTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </section>

      {items.length === 0 && (
        <p className="text-sm text-zinc-500">
          No projects match your search. Try a different keyword or tag.
        </p>
      )}
    </div>
  );
}
