# Personal website

Source for Shabaj's research and engineering site. Next.js 16 (App Router), React 19,
TypeScript, Tailwind CSS 4, Motion and Lucide icons. Every page is prerendered as static
HTML from the data files in `src/content/`, so updating the site means editing data, not
components.

## Running it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, drafts visible
npm run build      # production build, drafts removed
npm start          # serve the production build
npm run lint
```

`npm run dev` shows anything marked `draft: true` with an orange **Draft** badge. A
production build (what Vercel deploys) leaves drafts off the site entirely. They are still
in the source code, so anyone can read them if the GitHub repository is public; make the
repository private if that matters.

## Where things live

```
src/content/
  site.ts           name, role, statement, hero focus areas, links, About text
  research.ts       research projects (the first one is featured on the home page)
  projects.ts       projects (with filter tracks) and repository-only archive entries
  publications.ts   papers (shown at the end of the Research section)
  skills.ts         the Skills section
  notes/index.ts    list of notes
  notes/*.mdx       the notes themselves
public/
  research/         research figures (WebP)
  cv.pdf            your CV, once you add it (see below)
src/app/globals.css colours, fonts and shared text styles
```

Lines marked `CONFIRM` in the content files are facts that still need checking before they
go public.

## Updating your profile

Edit `src/content/site.ts`.

- `profile.role` ("Software developer") appears under your name, in the header and footer.
  `profile.statement` is the large sentence in the hero. `profile.currently` is the small
  "Now" line above your name.
- `focusAreas` is the "What I work on" panel in the hero: three areas, each linking to
  projects or research by slug. A link whose slug doesn't exist (or is a draft) is skipped.
- `links` holds email, GitHub, LinkedIn, Google Scholar and Codeforces. Set any of them to
  `null` to hide it everywhere. Google Scholar is `null` until you have a profile.
- `about.paragraphs`, `about.timeline` and `about.coursework` fill the About section.

## Adding a research project

Add an object to the `research` array in `src/content/research.ts`. The first non-draft
entry is the featured one on the home page; the rest appear as smaller rows under it. Each
gets a page at `/research/<slug>`.

The fields, in the order the page shows them:

| Field | What it's for |
|---|---|
| `title`, `kicker`, `status`, `period` | Heading. `status` is `"ongoing"` or `"completed"`. |
| `group`, `affiliation`, `advisor`, `programme`, `collaborators` | The details strip. |
| `summary` | The paragraph under the title (also the page description for search engines). |
| `motivation`, `problem` | Why it matters, and the question in one or two sentences. |
| `pipeline` | Optional diagram. Mark stages `"focus"` (your part), `"next"` or `"context"`. |
| `progress`, `next` | What you've done, as finished facts, and what comes next. |
| `finding` | Optional callout with a big number, highlights and results tables. |
| `figures` | Optional image pairs (input and output) with captions. |
| `themes` | `"active"`, `"next"` or `"exploring"`. Shown grouped for ongoing work. |
| `links` | Reports, project pages, code. |

For images, put WebP files under `public/research/<slug>/` (about 1600 px wide is plenty)
and give the real `width` and `height`. To convert a PNG:

```bash
python3 -c "from PIL import Image; im=Image.open('in.png').convert('RGB'); im.thumbnail((1600,1600)); im.save('out.webp', quality=82)"
```

## Adding a project

Add an object to `projects` in `src/content/projects.ts`; it gets a page at
`/projects/<slug>`. The home page lists projects in the order of that array.

- `tracks` decides which filter buttons it appears under: `"backend"`, `"ml"` or
  `"robotics"` (labels are in `trackLabels` at the top of the file). Use more than one if it
  fits, as AgCalender does.
- `metrics` is only for numbers you can back with real output.
- `improvements` fills "What I'd change next": known weaknesses and how you'd fix them.
  Interviewers ask about these, so they're worth stating.
- `notes` is for caveats: team splits, AI assistance, why there's no code link.

For small work that doesn't need a page, add a line to `archive` instead (tracks, title,
year, one sentence, stack, link). It joins the end of the same list and links to the
repository.

Project claims follow `~/Documents/Interview/Project Interview Guide.md`, which was checked
against the code. The comment at the top of `projects.ts` lists the claims it found false.

PairArchive is a draft: the guide says to list it only once you can answer its questions
without notes, and it isn't on GitHub yet. Push it, add the link and delete `draft: true`.

The NYC crash analytics and smart dustbin projects are drafts. No code for either was found
on this laptop or on GitHub, so fill in the bracketed `[CONFIRM …]` text, add a repository
link and delete the `draft: true` line when they're ready.

## Adding a publication

Add an object to `publications` in `src/content/publications.ts` (there is a commented
template at the top of the file). `status` is one of `"published"`, `"accepted"`,
`"under-review"` or `"preprint"`. Your name is set in bold wherever it matches
`selfAuthorName`.

The current entry is the multi-view segmentation paper, deliberately anonymised because it
is under double-blind review. Add its real title, venue and preprint link only once Prof.
Garg agrees.

## Writing a note

1. Create `src/content/notes/<slug>.mdx`. Plain Markdown works, including tables.
2. Add `{ slug, title, date, summary, tags }` to `src/content/notes/index.ts`.

Keep `draft: true` while writing. `four-millimetres.mdx` is a starter draft built from your
honours results. Rewrite it in your own words, or delete both the file and its entry.

## Your CV

Export a PDF and save it as `public/cv.pdf`. The CV links in the hero, contact section and
footer switch on automatically at the next build; until then they read "CV on request" and
open an email.

Make a public version first. The resume PDFs in `~/Documents/Resumes` include your phone
number, which shouldn't be on a public website.

## Deploying on Vercel

1. Commit the code and push it to a new GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository. The defaults (Next.js,
   `npm run build`) are correct; no environment variables are required.
3. Every push to `main` redeploys. Pull requests get preview URLs.

Canonical links, the sitemap and link previews use the Vercel production URL automatically.
If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) in the
Vercel project's environment variables and redeploy.

From the terminal instead: `npx vercel` for a preview, `npx vercel --prod` for production.

## Design notes

- Colours are CSS variables at the top of `src/app/globals.css`, with a separate dark
  palette. The accent is a moss green (`--accent`).
- Type: Newsreader for headings and editorial text, IBM Plex Sans for body text, IBM Plex
  Mono for labels and metadata. Fonts are loaded in `src/app/layout.tsx`.
- Entrance animations use CSS only (`.rise` and `.reveal`), so content is never hidden
  waiting for JavaScript, and they switch off under `prefers-reduced-motion`.
- Home page order: hero, About, Projects, Research (with Publications inside it), Skills,
  Notes, Contact. The section numbers are set in each `src/components/home/*-section.tsx`.
- The interactive figure in the Research section (`src/components/research/jitter-figure.tsx`)
  is a schematic of the 4 mm jitter finding, not real data. Its caption says so.
- Cache Components is turned off in `next.config.ts`: the site is fully static, and with it
  on, an empty notes list would fail the build.
