import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return notFound();

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div className="mb-4">
        <Link
          href="/"
          className="text-sm underline text-zinc-600 hover:text-zinc-900"
        >
          ← Back to projects
        </Link>
      </div>

      {/* Title + blurb */}
      <h1 className="text-3xl font-bold text-accent">{p.title}</h1>
      <p className="text-zinc-600 dark:text-zinc-400">{p.blurb}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="text-xs border rounded-full px-2 py-0.5">
            {t}
          </span>
        ))}
      </div>

      {/* Tech */}
      <div>
        <h2 className="font-semibold">Tech</h2>
        <p>{p.tech.join(" • ")}</p>
      </div>

      {/* Links */}
      <div>
        <h2 className="font-semibold">Links</h2>
        <div className="flex gap-4">
          <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link hover:underline"
          >
            GitHub
          </a>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:underline"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
