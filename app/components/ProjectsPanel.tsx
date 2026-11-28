import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types";

export default function ProjectsPanel({
  projects,
  moreHref,
}: {
  projects: Project[];
  /** When set, a "More projects" link to this route is shown under the grid. */
  moreHref?: string;
}) {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card flex min-h-[205px] flex-col justify-between border border-stone-800/90 bg-stone-950/45 p-5 backdrop-blur-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium leading-tight text-stone-100">
                {project.name}
              </h3>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                title="View on GitHub"
                aria-label={`${project.name} on GitHub`}
                className="shrink-0 text-stone-400 transition-colors hover:text-[#91aa91]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-6 text-sm leading-6 text-stone-400">
              {project.description || "Project created on GitHub."}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.language && (
                <span className="border border-stone-700 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400">
                  {project.language}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {moreHref && (
        <div className="mt-6 flex justify-end">
          <Link
            href={moreHref}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400 transition-colors hover:text-[#91aa91]"
          >
            More projects
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
