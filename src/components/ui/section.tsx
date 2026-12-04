import { Container } from "./container";

type SectionProps = {
  id: string;
  /** Two-digit section number, e.g. "02". */
  index: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

/** A home-page section: a sticky side heading on wide screens, stacked on small ones. */
export function Section({ id, index, title, description, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-rule">
      <Container className="grid gap-x-10 gap-y-10 py-20 sm:py-28 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="md:sticky md:top-28">
            <p className="label text-accent">§ {index}</p>
            <h2
              id={`${id}-heading`}
              className="mt-3 font-serif text-[2.2rem] leading-[1.05] tracking-[-0.015em] sm:text-[2.6rem]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-muted">{description}</p>
            )}
          </div>
        </div>
        <div className="min-w-0 md:col-span-8 lg:col-span-9">{children}</div>
      </Container>
    </section>
  );
}
