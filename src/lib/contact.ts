import { links } from "@/content/site";
import { cvHref, hasCv } from "@/lib/content";

export type ContactEntry = {
  label: string;
  /** What to show next to the label, e.g. a handle. */
  detail: string;
  href: string;
};

/** Every contact route that is configured, in display order. Server-only (reads the CV check). */
export function getContactEntries(): ContactEntry[] {
  const entries: ContactEntry[] = [
    { label: "Email", detail: links.email, href: `mailto:${links.email}` },
  ];
  if (links.github) entries.push({ label: "GitHub", detail: handle(links.github), href: links.github });
  if (links.linkedin) entries.push({ label: "LinkedIn", detail: handle(links.linkedin), href: links.linkedin });
  if (links.scholar) entries.push({ label: "Google Scholar", detail: "Publications", href: links.scholar });
  if (links.codeforces)
    entries.push({ label: "Codeforces", detail: handle(links.codeforces), href: links.codeforces });
  entries.push(
    hasCv
      ? { label: "CV", detail: "PDF", href: cvHref }
      : { label: "CV", detail: "On request", href: `mailto:${links.email}?subject=CV%20request` },
  );
  return entries;
}

/** "https://github.com/shabajsha/" → "shabajsha" */
function handle(url: string): string {
  return url.replace(/\/+$/, "").split("/").pop() ?? url;
}
