import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/detail/detail-parts";
import { DraftBadge } from "@/components/ui/badges";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/site";
import { formatDay, getNoteBySlug, getNotes } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata(props: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const note = getNoteBySlug(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      url: `/notes/${slug}`,
      publishedTime: note.date,
      authors: [profile.fullName],
    },
  };
}

export default async function NotePage(props: PageProps<"/notes/[slug]">) {
  const { slug } = await props.params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const { default: Content } = await import(`@/content/notes/${slug}.mdx`);

  return (
    <article>
      <Container className="pb-24 pt-10 sm:pt-14">
        <BackLink href="/#notes">Notes</BackLink>
        <header className="mx-auto mt-14 max-w-[42rem]">
          <p className="label flex flex-wrap items-center gap-3 text-muted">
            <time dateTime={note.date}>{formatDay(note.date)}</time>
            <span aria-hidden>·</span>
            <span>{note.tags.join(" · ")}</span>
            {note.draft && <DraftBadge />}
          </p>
          <h1 className="rise mt-5 font-serif text-[clamp(2.4rem,6vw,3.6rem)] leading-[1.05] tracking-[-0.02em]">
            {note.title}
          </h1>
          <p className="rise mt-6 font-serif text-[1.3rem] leading-[1.5] text-ink-soft [animation-delay:100ms]">
            {note.summary}
          </p>
        </header>
        <div className="prose-note mx-auto mt-12 max-w-[42rem] border-t border-rule pt-10">
          <Content />
        </div>
      </Container>
    </article>
  );
}
