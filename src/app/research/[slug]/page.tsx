import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, DetailBlock, PrevNext, Prose, neighbours } from "@/components/detail/detail-parts";
import { RuledList, ThemeList } from "@/components/research/research-parts";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DraftBadge, StatusDot } from "@/components/ui/badges";
import { Container } from "@/components/ui/container";
import { FigurePair, ResultTable } from "@/components/ui/figures";
import { Pipeline } from "@/components/ui/pipeline";
import { getResearch, getResearchBySlug } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getResearch().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getResearchBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/research/${slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/research/${slug}` },
  };
}

export default async function ResearchPage(props: PageProps<"/research/[slug]">) {
  const { slug } = await props.params;
  const all = getResearch();
  const index = all.findIndex((project) => project.slug === slug);
  const project = all[index];
  if (!project) notFound();

  const meta = [
    { term: "Group", value: `${project.group}, ${project.affiliation}` },
    { term: "Advisor", value: project.advisor },
    ...(project.programme ? [{ term: "Programme", value: project.programme }] : []),
    { term: "Period", value: project.period },
    ...(project.collaborators ? [{ term: "With", value: project.collaborators.join(", ") }] : []),
  ];
  const { previous, next } = neighbours(all, index, (item) => ({
    href: `/research/${item.slug}`,
    title: item.title,
  }));

  return (
    <article>
      <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <BackLink href="/#research">Research</BackLink>
        <header className="mt-12 max-w-4xl">
          <p className="label flex flex-wrap items-center gap-2.5 text-accent">
            <StatusDot pulse={project.status === "ongoing"} muted={project.status !== "ongoing"} />
            {project.status === "ongoing" ? "Ongoing" : "Completed"} · {project.kicker}
            {project.draft && <DraftBadge />}
          </p>
          <h1 className="rise mt-6 font-serif text-[clamp(2.3rem,5.4vw,4rem)] leading-[1.05] tracking-[-0.02em]">
            {project.title}
          </h1>
          <p className="rise mt-8 max-w-3xl font-serif text-[1.3rem] leading-[1.5] text-ink-soft [animation-delay:100ms]">
            {project.summary}
          </p>
        </header>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-rule py-6 md:grid-cols-4">
          {meta.map((item) => (
            <div key={item.term}>
              <dt className="label text-muted">{item.term}</dt>
              <dd className="mt-1.5 text-[0.93rem] leading-snug text-ink-soft">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <DetailBlock title="Motivation">
        <Prose paragraphs={project.motivation} />
      </DetailBlock>

      <DetailBlock title="The problem">
        <div className="max-w-3xl space-y-4 font-serif text-[1.4rem] leading-[1.45] text-ink">
          {project.problem.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </DetailBlock>

      {project.pipeline && (
        <DetailBlock title="Approach">
          <p className="mb-10 max-w-2xl text-ink-soft">
            The system this work feeds into, from camera to action. Filled markers show where my own work sits.
          </p>
          <Pipeline stages={project.pipeline} label="Research pipeline" />
        </DetailBlock>
      )}

      <DetailBlock title={project.status === "ongoing" ? "Progress so far" : "What I did"}>
        <div className="max-w-3xl">
          <RuledList items={project.progress} />
        </div>
      </DetailBlock>

      {project.finding && (
        <DetailBlock title="Finding" id="finding">
          <div className="grid gap-x-12 gap-y-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              <p className="font-serif text-[4.5rem] leading-none tracking-[-0.03em]">{project.finding.headline}</p>
              <h3 className="mt-5 font-serif text-[1.5rem] leading-snug">{project.finding.title}</h3>
              <div className="mt-6">
                <Prose paragraphs={project.finding.body} />
              </div>
            </div>
            <div className="space-y-10">
              {project.finding.tables?.map((table) => (
                <ResultTable key={table.caption} table={table} />
              ))}
            </div>
          </div>
        </DetailBlock>
      )}

      {project.figures && project.figures.length > 0 && (
        <DetailBlock title="Figures">
          <div className="space-y-16">
            {project.figures.map((pair, figureIndex) => (
              <FigurePair key={pair.caption} pair={pair} number={figureIndex + 1} />
            ))}
          </div>
        </DetailBlock>
      )}

      {project.limitations && (
        <DetailBlock title="What didn't work">
          <Prose paragraphs={project.limitations} />
        </DetailBlock>
      )}

      {project.next && (
        <DetailBlock title="Next">
          <div className="max-w-3xl">
            <RuledList items={project.next} />
          </div>
        </DetailBlock>
      )}

      <DetailBlock title={project.status === "ongoing" ? "Themes" : "Topics"}>
        <ThemeList themes={project.themes} plain={project.status !== "ongoing"} />
      </DetailBlock>

      {project.links.length > 0 && (
        <DetailBlock title="Links">
          <div className="flex flex-wrap gap-x-8 gap-y-3 font-medium">
            {project.links.map((link) => (
              <ArrowLink key={link.href} href={link.href}>
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </DetailBlock>
      )}

      <PrevNext previous={previous} next={next} />
    </article>
  );
}
