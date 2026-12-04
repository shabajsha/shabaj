// Shared content types. Everything the site displays is described by these shapes and
// lives in src/content/, so updating the site means editing data, not components.

/** Year and month, e.g. "2026-04". */
export type YearMonth = `${number}-${number}`;

export type ExternalLink = {
  label: string;
  href: string;
};

export type Figure = {
  /** Path under /public, e.g. "/research/summer-2026/gc6d-rgb.webp". */
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** A pair of figures shown side by side, e.g. input and output. */
export type FigurePair = {
  before: Figure;
  after: Figure;
  caption: string;
};

export type PipelineStage = {
  label: string;
  detail: string;
  /** "focus" marks where my own work sits; "next" is planned; "context" is the wider system. */
  status?: "focus" | "next" | "context";
};

export type Metric = {
  value: string;
  label: string;
};

export type ThemeStatus = "active" | "next" | "exploring";

export type ResearchTheme = {
  label: string;
  status: ThemeStatus;
};

/** A results table: one header row and any number of body rows. */
export type ResultTable = {
  caption: string;
  columns: string[];
  rows: string[][];
};

export type Finding = {
  /** Short, large-type figure for the callout, e.g. "4 mm". */
  headline: string;
  title: string;
  body: string[];
  /** Two or three numbers for the compact callout on the home page. */
  highlights: Metric[];
  tables?: ResultTable[];
};

export type Draftable = {
  /** Drafts show in `npm run dev` with a badge and are left out of production builds. */
  draft?: boolean;
};

export type ResearchProject = Draftable & {
  slug: string;
  title: string;
  /** One line under the title. */
  kicker: string;
  status: "ongoing" | "completed";
  /** Free text, e.g. "Apr 2026 – present" or "Summer 2026". */
  period: string;
  group: string;
  affiliation: string;
  advisor: string;
  /** Co-authors or collaborators, as they should be credited. */
  collaborators?: string[];
  programme?: string;
  summary: string;
  motivation: string[];
  problem: string[];
  /** What I have actually done so far, written as finished facts. */
  progress: string[];
  next?: string[];
  pipeline?: PipelineStage[];
  themes: ResearchTheme[];
  finding?: Finding;
  figures?: FigurePair[];
  limitations?: string[];
  links: ExternalLink[];
  /** Image for the home-page teaser; optional. */
  cover?: Figure;
};

export type ProjectCategory =
  | "Machine learning"
  | "Data analysis"
  | "Systems"
  | "Robotics"
  | "Hardware"
  | "Web"
  | "Full stack"
  | "IoT";

/** The interest areas projects are filtered by. Labels live in src/content/projects.ts. */
export type Track = "backend" | "ml" | "robotics";

export type Project = Draftable & {
  slug: string;
  /** Which filters the project shows under; can be more than one. */
  tracks: Track[];
  title: string;
  /** One sentence for lists and link previews. */
  summary: string;
  category: ProjectCategory;
  date: YearMonth;
  /** e.g. "Team of 3, Megathon 2026 finalist". */
  context?: string;
  stack: string[];
  problem: string;
  contribution: string[];
  pipeline?: PipelineStage[];
  metrics?: Metric[];
  /** Known weaknesses and how you'd fix them, shown as "What I'd change next". */
  improvements?: string[];
  /** Caveats worth stating plainly: team splits, scope, what is unfinished. */
  notes?: string[];
  figures?: Figure[];
  links: ExternalLink[];
};

/** Smaller work listed in a compact table instead of getting its own page. */
export type ArchiveEntry = Draftable & {
  tracks: Track[];
  title: string;
  year: number;
  description: string;
  stack: string[];
  href?: string;
};

export type PublicationStatus = "published" | "accepted" | "under-review" | "preprint";

export type Publication = Draftable & {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: PublicationStatus;
  abstract?: string;
  links: ExternalLink[];
  /** Shown under the entry, e.g. why details are withheld. */
  note?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Note = Draftable & {
  /** Must match the file name in src/content/notes/<slug>.mdx */
  slug: string;
  title: string;
  date: `${number}-${number}-${number}`;
  summary: string;
  tags: string[];
};
