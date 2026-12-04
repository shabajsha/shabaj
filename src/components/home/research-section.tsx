import Link from "next/link";
import { JitterFigure } from "@/components/research/jitter-figure";
import { PublicationList } from "@/components/research/publication-list";
import { FindingCallout, RuledList } from "@/components/research/research-parts";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DraftBadge, StatusDot } from "@/components/ui/badges";
import { SingleFigure } from "@/components/ui/figures";
import { Pipeline } from "@/components/ui/pipeline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getPublications, getResearch } from "@/lib/content";
import type { ResearchProject } from "@/lib/types";

export function ResearchSection() {
  const [featured, ...others] = getResearch();

  return (
    <Section
      id="research"
      index="03"
      title="Research"
      description="Perception for vision-language-action robots: what a robot needs to see before it can act on an instruction."
    >
      {featured && <FeaturedResearch project={featured} />}
      {others.map((project) => (
        <ResearchRow key={project.slug} project={project} />
      ))}

      <Reveal>
        <div id="publications" className="mt-20 scroll-mt-24 border-t border-rule pt-10">
          <h3 className="label text-muted">Publications</h3>
          <div className="mt-2">
            <PublicationList publications={getPublications()} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function FeaturedResearch({ project }: { project: ResearchProject }) {
  const href = `/research/${project.slug}`;
  const meta = [
    { term: "Group", value: `${project.group}, ${project.affiliation}` },
    { term: "Advisor", value: project.advisor },
    { term: "Programme", value: project.programme ?? "Research" },
    { term: "Period", value: project.period },
  ];

  return (
    <article aria-labelledby={`${project.slug}-title`}>
      <Reveal>
        <p className="label flex items-center gap-2.5 text-accent">
          <StatusDot pulse={project.status === "ongoing"} />
          {project.status === "ongoing" ? "Ongoing" : "Completed"} · {project.kicker}
          {project.draft && <DraftBadge />}
        </p>
        <h3
          id={`${project.slug}-title`}
          className="mt-5 max-w-3xl font-serif text-[1.95rem] leading-[1.12] tracking-[-0.01em] sm:text-[2.5rem]"
        >
          <Link href={href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-rule py-5 lg:grid-cols-4">
          {meta.map((item) => (
            <div key={item.term}>
              <dt className="label text-muted">{item.term}</dt>
              <dd className="mt-1 text-[0.92rem] leading-snug text-ink-soft">{item.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-3xl text-[1.06rem] leading-[1.75] text-ink-soft">{project.summary}</p>
      </Reveal>

      {project.pipeline && (
        <Reveal className="mt-14">
          <h4 className="label mb-7 text-muted">The pipeline, and where my work sits</h4>
          <Pipeline stages={project.pipeline} label="Perception pipeline for language-guided manipulation" />
        </Reveal>
      )}

      <Reveal className="mt-16 max-w-3xl">
        <h4 className="label mb-5 text-muted">Done so far</h4>
        <RuledList items={project.progress} />
      </Reveal>

      {project.finding && (
        <Reveal className="mt-14 grid items-start gap-x-10 gap-y-8 xl:grid-cols-2">
          <div className="max-w-[34rem]">
            <JitterFigure />
          </div>
          <FindingCallout finding={project.finding} id="finding" />
        </Reveal>
      )}

      <div className="mt-12">
        <ArrowLink href={href} className="font-medium">
          The full research page
        </ArrowLink>
      </div>
    </article>
  );
}

function ResearchRow({ project }: { project: ResearchProject }) {
  const href = `/research/${project.slug}`;
  return (
    <Reveal>
      <article
        aria-labelledby={`${project.slug}-title`}
        className="mt-20 grid gap-x-10 gap-y-8 border-t border-rule pt-10 lg:grid-cols-2"
      >
        <div>
          <p className="label flex items-center gap-2.5 text-muted">
            <StatusDot muted pulse={false} />
            {project.status === "ongoing" ? "Ongoing" : "Completed"} · {project.period}
            {project.draft && <DraftBadge />}
          </p>
          <h3 id={`${project.slug}-title`} className="mt-4 font-serif text-[1.65rem] leading-[1.15]">
            <Link href={href} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
          <p className="label mt-2 text-muted">{project.kicker}</p>
          <p className="mt-5 text-[0.98rem] leading-[1.7] text-ink-soft">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[0.92rem] font-medium">
            <ArrowLink href={href}>Details and figures</ArrowLink>
            {project.links.map((link) => (
              <ArrowLink key={link.href} href={link.href}>
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </div>
        {project.cover && (
          <Link href={href} className="block transition-opacity hover:opacity-90" tabIndex={-1} aria-hidden>
            <SingleFigure figure={project.cover} sizes="(min-width: 1024px) 420px, 100vw" />
          </Link>
        )}
      </article>
    </Reveal>
  );
}
