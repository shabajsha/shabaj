import type { MetadataRoute } from "next";
import { getNotes, getProjects, getResearch } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/notes",
    ...getResearch().map((project) => `/research/${project.slug}`),
    ...getProjects().map((project) => `/projects/${project.slug}`),
    ...getNotes().map((note) => `/notes/${note.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
