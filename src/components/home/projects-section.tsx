import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { trackLabels } from "@/content/projects";
import { formatMonth, getArchive, getProjects } from "@/lib/content";
import type { Track } from "@/lib/types";
import { type ProjectRow, ProjectIndex } from "./project-index";

export function ProjectsSection() {
  // Projects with a page first, in the order of projects.ts; then repository-only work.
  const rows: ProjectRow[] = [
    ...getProjects().map((project) => ({
      key: project.slug,
      title: project.title,
      summary: project.summary,
      meta: [project.category, project.context].filter(Boolean).join(" · "),
      dateLabel: formatMonth(project.date),
      href: `/projects/${project.slug}`,
      external: false,
      tracks: project.tracks,
      draft: project.draft,
    })),
    ...getArchive().map((entry) => ({
      key: entry.title,
      title: entry.title,
      summary: entry.description,
      meta: entry.stack.slice(0, 3).join(" · "),
      dateLabel: String(entry.year),
      href: entry.href,
      external: true,
      tracks: entry.tracks,
      draft: entry.draft,
    })),
  ];

  const filters = [
    { id: "all" as const, label: "All" },
    ...(Object.entries(trackLabels) as [Track, string][])
      .filter(([id]) => rows.some((row) => row.tracks.includes(id)))
      .map(([id, label]) => ({ id, label })),
  ];

  return (
    <Section
      id="projects"
      index="02"
      title="Projects"
      description="Things I've built, mostly to find out how they really work."
    >
      <Reveal>
        <ProjectIndex rows={rows} filters={filters} />
      </Reveal>
    </Section>
  );
}
