import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, DetailBlock, PrevNext, Prose, neighbours } from "@/components/detail/detail-parts";
import { RuledList } from "@/components/research/research-parts";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DraftBadge, TagList } from "@/components/ui/badges";
import { Container } from "@/components/ui/container";
import { SingleFigure } from "@/components/ui/figures";
import { Pipeline } from "@/components/ui/pipeline";
import { formatMonth, getProjectBySlug, getProjects } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${slug}` },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const all = getProjects();
  const index = all.findIndex((project) => project.slug === slug);
  const project = all[index];
  if (!project) notFound();

  const { previous, next } = neighbours(all, index, (item) => ({
    href: `/projects/${item.slug}`,
    title: item.title,
  }));

  return (
    <article>
      <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <BackLink href="/#projects">Projects</BackLink>
        <header className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label flex flex-wrap items-center gap-2.5 text-accent">
              {project.category} · {formatMonth(project.date)}
              {project.draft && <DraftBadge />}
            </p>
            <h1 className="rise mt-6 font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.025em]">
              {project.title}
            </h1>
            <p className="rise mt-7 max-w-2xl font-serif text-[1.3rem] leading-[1.5] text-ink-soft [animation-delay:100ms]">
              {project.summary}
            </p>
          </div>
          <dl className="space-y-6 border-t border-rule pt-6 lg:col-span-4 lg:mt-12 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {project.context && (
              <div>
                <dt className="label text-muted">Context</dt>
                <dd className="mt-1.5 text-[0.93rem] leading-snug text-ink-soft">{project.context}</dd>
              </div>
            )}
            <div>
              <dt className="label text-muted">Stack</dt>
              <dd className="mt-2.5">
                <TagList items={project.stack} />
              </dd>
            </div>
            <div>
              <dt className="label text-muted">Code</dt>
              <dd className="mt-1.5 text-[0.93rem] font-medium">
                {project.links.length > 0 ? (
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {project.links.map((link) => (
                      <ArrowLink key={link.href} href={link.href}>
                        {link.label}
                      </ArrowLink>
                    ))}
                  </div>
                ) : (
                  <span className="font-normal text-muted">Not public</span>
                )}
              </dd>
            </div>
          </dl>
        </header>
      </Container>

      <DetailBlock title="The problem">
        <p className="max-w-3xl font-serif text-[1.4rem] leading-[1.45] text-ink">{project.problem}</p>
      </DetailBlock>

      <DetailBlock title="What I built">
        <div className="max-w-3xl">
          <RuledList items={project.contribution} />
        </div>
      </DetailBlock>

      {project.pipeline && (
        <DetailBlock title="How it fits together">
          <Pipeline stages={project.pipeline} label={`${project.title} architecture`} />
        </DetailBlock>
      )}

      {project.metrics && (
        <DetailBlock title="Results">
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col bg-paper p-6">
                <dt className="order-2 mt-2 text-[0.88rem] leading-snug text-muted">{metric.label}</dt>
                <dd className="order-1 font-serif text-[2.4rem] leading-none tracking-[-0.02em] tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </DetailBlock>
      )}

      {project.improvements && (
        <DetailBlock title="What I'd change next">
          <div className="max-w-3xl">
            <RuledList items={project.improvements} />
          </div>
        </DetailBlock>
      )}

      {project.figures && project.figures.length > 0 && (
        <DetailBlock title="Figures">
          <div className="grid gap-10 sm:grid-cols-2">
            {project.figures.map((figure) => (
              <SingleFigure key={figure.src} figure={figure} sizes="(min-width: 640px) 45vw, 100vw" />
            ))}
          </div>
        </DetailBlock>
      )}

      {project.notes && (
        <DetailBlock title="Notes">
          <Prose paragraphs={project.notes} />
        </DetailBlock>
      )}

      <PrevNext previous={previous} next={next} />
    </article>
  );
}
