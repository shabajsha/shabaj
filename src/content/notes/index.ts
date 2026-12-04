import type { Note } from "@/lib/types";

// Notes and articles, newest first. To add one:
//   1. Write src/content/notes/<slug>.mdx (plain Markdown works; tables are supported).
//   2. Add an entry below with the same slug.
// Keep `draft: true` while writing: the note is visible in `npm run dev` only.

export const notes: Note[] = [
  {
    // A starter draft built from the honours results. Rewrite it in your own words, and
    // check with Prof. Garg before publishing anything tied to the paper under review.
    draft: true,
    slug: "four-millimetres",
    title: "Four millimetres",
    date: "2026-11-02",
    summary:
      "How a small, sensible-looking jitter in a 3D mapping baseline put a hard ceiling on its tabletop scores.",
    tags: ["3D perception", "Evaluation"],
  },
];
