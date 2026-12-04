import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { links } from "@/content/site";
import { getContactEntries } from "@/lib/contact";
import { CopyButton } from "./copy-button";

export function ContactSection() {
  const entries = getContactEntries().filter((entry) => entry.label !== "Email");

  return (
    <Section id="contact" index="06" title="Contact">
      <Reveal>
        <p className="max-w-2xl font-serif text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.18] tracking-[-0.01em]">
          If you have a backend or ML internship, work on robot perception, or just want to talk about
          something you&apos;ve built, I&apos;d be glad to hear from you.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={`mailto:${links.email}`}
            className="link-draw font-mono text-[1.05rem] text-ink sm:text-[1.2rem]"
          >
            {links.email}
          </a>
          <CopyButton value={links.email} />
        </div>

        <ul className="mt-12 grid border-t border-rule sm:grid-cols-2">
          {entries.map((entry) => {
            const external = entry.href.startsWith("http");
            const Icon = external ? ArrowUpRight : ArrowRight;
            return (
              <li key={entry.label} className="border-b border-rule sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                <a
                  href={entry.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="font-medium transition-colors group-hover:text-accent">{entry.label}</span>
                  <span className="label flex items-center gap-2 text-muted">
                    {entry.detail}
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
