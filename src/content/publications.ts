import type { Publication } from "@/lib/types";

// Papers, newest first. Never list a paper as accepted before it is.
//
// The multi-view segmentation paper is under double-blind review, so its title and venue are
// withheld here. Once the review period allows (check with Prof. Garg), replace the
// placeholder title, set the venue, and add the PDF/arXiv link. The full citation is in
// Resume_SWE_v2.tex.
//
// Template for a new entry:
// {
//   id: "short-id-2027",
//   title: "Paper title",
//   authors: ["Mitaigar Mohammad Shabaj", "Co-author", "Prof. Sourav Garg"],
//   venue: "Conference or journal",
//   year: 2027,
//   status: "published", // "accepted" | "under-review" | "preprint"
//   abstract: "One paragraph.",
//   links: [{ label: "PDF", href: "https://..." }, { label: "DOI", href: "https://doi.org/..." }],
// },

/** How your name appears in author lists; it is set in bold. */
export const selfAuthorName = "Mitaigar Mohammad Shabaj";

export const publications: Publication[] = [
  {
    id: "multiview-instance-segmentation-2026",
    title: "A paper on multi-view 3D instance segmentation in cluttered scenes",
    authors: ["Mitaigar Mohammad Shabaj", "et al."],
    venue: "Under double-blind review at a robotics conference",
    year: 2026,
    status: "under-review",
    links: [],
    note: "The title, venue and a preprint will be added once the review process allows.",
  },
];
