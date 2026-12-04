import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group label inline-flex items-center gap-2 text-muted transition-colors hover:text-ink">
      <ArrowLeft
        aria-hidden
        strokeWidth={1.5}
        className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
      />
      {children}
    </Link>
  );
}

/** A labelled block on a detail page: small label on the left, content on the right. */
export function DetailBlock({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-rule">
      <Container className="grid gap-x-10 gap-y-6 py-12 sm:py-16 md:grid-cols-12">
        <h2 id={headingId} className="label text-muted md:col-span-3 md:pt-1.5">
          {title}
        </h2>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </Container>
    </section>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-3xl space-y-5 text-[1.05rem] leading-[1.75] text-ink-soft">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
    </div>
  );
}

type Neighbour = { href: string; title: string } | null;

/** Previous / next navigation at the foot of a detail page. */
export function PrevNext({ previous, next }: { previous: Neighbour; next: Neighbour }) {
  if (!previous && !next) return null;
  return (
    <nav aria-label="More" className="border-t border-rule">
      <Container className="grid gap-px sm:grid-cols-2">
        <div className="py-10">
          {previous && (
            <Link href={previous.href} className="group block">
              <span className="label inline-flex items-center gap-2 text-muted">
                <ArrowLeft aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-x-1" />
                Previous
              </span>
              <span className="mt-2 block font-serif text-[1.35rem] leading-snug transition-colors group-hover:text-accent">
                {previous.title}
              </span>
            </Link>
          )}
        </div>
        <div className="py-10 sm:text-right">
          {next && (
            <Link href={next.href} className="group block">
              <span className="label inline-flex items-center gap-2 text-muted">
                Next
                <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-2 block font-serif text-[1.35rem] leading-snug transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </Container>
    </nav>
  );
}

/** Returns the neighbours of item `index` in a list, for PrevNext. */
export function neighbours<T>(items: T[], index: number, toLink: (item: T) => { href: string; title: string }) {
  return {
    previous: index > 0 ? toLink(items[index - 1]) : null,
    next: index < items.length - 1 ? toLink(items[index + 1]) : null,
  };
}
