import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { StatusDot } from "@/components/ui/badges";
import { Container } from "@/components/ui/container";
import { about, focusAreas, links, profile } from "@/content/site";
import { cvHref, getProjectBySlug, getResearchBySlug, hasCv } from "@/lib/content";

/** Resolves the focus-area links, dropping any whose target doesn't exist in this build. */
function resolveFocusLinks(area: (typeof focusAreas)[number]) {
  return area.links.flatMap((link) => {
    const target = link.kind === "project" ? getProjectBySlug(link.slug) : getResearchBySlug(link.slug);
    if (!target) return [];
    return [{ href: `/${link.kind === "project" ? "projects" : "research"}/${link.slug}`, label: link.label ?? target.title }];
  });
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="grid gap-x-14 gap-y-16 pb-24 pt-12 sm:pt-16 lg:grid-cols-12 lg:pb-32 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="rise label flex items-center gap-2.5 text-muted">
            <StatusDot pulse />
            <span>
              <span className="text-ink">Now</span> · {profile.currently}
            </span>
          </p>

          <h1
            id="hero-heading"
            className="rise mt-8 font-serif text-[clamp(4.5rem,15vw,9.5rem)] font-normal leading-[0.88] tracking-[-0.04em] [animation-delay:80ms]"
          >
            {profile.name}
            <span className="sr-only">, {profile.role}</span>
          </h1>

          <p className="rise label mt-7 text-accent [animation-delay:120ms]">
            {profile.role} · {profile.institution}
          </p>

          <p className="rise mt-5 max-w-[34rem] font-serif text-[1.45rem] leading-[1.42] text-ink-soft [animation-delay:160ms] sm:text-[1.65rem]">
            {profile.statement}
          </p>

          <p className="rise mt-6 text-[0.93rem] text-muted [animation-delay:200ms]">
            B.Tech, Electronics and Communication Engineering · {about.education.period}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-5 [animation-delay:260ms]">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2.5 bg-ink px-5 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-accent hover:text-accent-ink"
            >
              See my projects
              <ArrowRight
                aria-hidden
                strokeWidth={1.75}
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <ArrowLink href="#research" className="text-[0.92rem] font-medium">
              Research
            </ArrowLink>
            {hasCv && (
              <ArrowLink href={cvHref} className="text-[0.92rem] font-medium">
                CV
              </ArrowLink>
            )}
          </div>

          <ul className="rise label mt-10 flex flex-wrap gap-x-6 gap-y-3 text-muted [animation-delay:320ms]">
            {links.github && (
              <li>
                <ArrowLink href={links.github} className="hover:text-ink">
                  GitHub
                </ArrowLink>
              </li>
            )}
            {links.linkedin && (
              <li>
                <ArrowLink href={links.linkedin} className="hover:text-ink">
                  LinkedIn
                </ArrowLink>
              </li>
            )}
            {links.scholar && (
              <li>
                <ArrowLink href={links.scholar} className="hover:text-ink">
                  Scholar
                </ArrowLink>
              </li>
            )}
            <li>
              <a href={`mailto:${links.email}`} className="link-draw normal-case tracking-normal hover:text-ink">
                {links.email}
              </a>
            </li>
          </ul>
        </div>

        <aside
          aria-labelledby="focus-heading"
          className="rise max-w-[34rem] [animation-delay:300ms] lg:col-span-5 lg:max-w-none lg:pt-12"
        >
          <h2 id="focus-heading" className="label text-muted">
            What I work on
          </h2>
          <ol className="mt-4 border-t border-rule">
            {focusAreas.map((area, index) => {
              const areaLinks = resolveFocusLinks(area);
              return (
                <li key={area.title} className="grid grid-cols-[2.25rem_1fr] border-b border-rule py-6">
                  <span className="label pt-1.5 text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-[1.45rem] leading-tight">{area.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-soft">{area.detail}</p>
                    {areaLinks.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.86rem] text-muted">
                        {areaLinks.map((link) => (
                          <li key={link.href}>
                            <ArrowLink href={link.href} className="hover:text-ink">
                              {link.label}
                            </ArrowLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </aside>
      </Container>
    </section>
  );
}
