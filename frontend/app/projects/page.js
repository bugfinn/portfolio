import { projects } from '@/lib/projects';

export const metadata = {
  title: 'Projects — Affan',
  description: 'Cloud, AWS and infrastructure projects by Affan Naveed.',
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="label">Projects</h1>

      {projects.map((p) => (
        <article
          key={p.slug}
          className="group border-b border-[var(--border)] py-6 first-of-type:pt-2 last-of-type:border-b-0"
        >
          {/* Top Row: Project Name on Left, Action Links on Right */}
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-base font-medium text-[var(--text-1)]">
              {p.name}
            </h2>

            <div className="flex shrink-0 items-center gap-3.5 font-mono text-xs text-[var(--text-3)]">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--text-1)]"
                >
                  GitHub ↗
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--text-1)]"
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm leading-6 text-[var(--text-2)]">
            {p.description}
          </p>

          {/* Monospace Tech Stack Pills */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-3)] transition-colors group-hover:border-[var(--text-3)]/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </>
  );
}
