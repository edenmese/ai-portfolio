import Link from "next/link";
import type { Project } from "../data/projects";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="rounded-xl p-4 border-2 border-border hover:border-accent transition">
      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-36 object-cover rounded-lg mb-3"
        />
      )}

      {/* Title */}
      <h3 className="text-lg font-semibold">
        <Link
          href={`/projects/${p.slug}`}
          className="hover:text-accent underline-offset-4 hover:underline"
        >
          {p.title}
        </Link>
      </h3>

      {/* Blurb */}
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{p.blurb}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-2">
        {p.tags.map((t) => (
          <span
            key={t}
            className="text-xs rounded-full px-2 py-0.5 border"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
