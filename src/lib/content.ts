import fs from "node:fs";
import path from "node:path";
import { notes } from "@/content/notes";
import { archive, projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { research } from "@/content/research";
import type { Draftable, YearMonth } from "@/lib/types";

/** Drafts are visible while developing and dropped from production builds. */
export const showDrafts = process.env.NODE_ENV !== "production";

function published<T extends Draftable>(items: T[]): T[] {
  return showDrafts ? items : items.filter((item) => !item.draft);
}

export const getResearch = () => published(research);
export const getProjects = () => published(projects);
export const getArchive = () => published(archive);
export const getPublications = () => published(publications);
export const getNotes = () => published(notes);

export const getResearchBySlug = (slug: string) => getResearch().find((r) => r.slug === slug);
export const getProjectBySlug = (slug: string) => getProjects().find((p) => p.slug === slug);
export const getNoteBySlug = (slug: string) => getNotes().find((n) => n.slug === slug);

/** True once a CV has been dropped into public/cv.pdf. Checked at build time. */
export const hasCv = fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
export const cvHref = "/cv.pdf";

// en-US for months: en-GB abbreviates September as "Sept", which looks odd next to "Oct".
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-04" → "Apr 2026" */
export function formatMonth(value: YearMonth): string {
  const [year, month] = value.split("-").map(Number);
  return monthFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** "2026-11-02" → "2 November 2026" */
export function formatDay(value: string): string {
  return dayFormat.format(new Date(`${value}T00:00:00Z`));
}
