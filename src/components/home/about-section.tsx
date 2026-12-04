import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { about } from "@/content/site";

export function AboutSection() {
  const [lede, ...rest] = about.paragraphs;

  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-9">
        <Reveal className="lg:col-span-5">
          <p className="font-serif text-[1.45rem] leading-[1.45] text-ink">{lede}</p>
          {rest.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-6 text-[1.04rem] leading-[1.75] text-ink-soft">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal className="space-y-10 lg:col-span-4">
          <div>
            <h3 className="label text-muted">Education</h3>
            <p className="mt-3 font-medium leading-snug">{about.education.institution}</p>
            <p className="mt-1 text-[0.95rem] text-ink-soft">{about.education.degree}</p>
            <p className="label mt-2 text-muted">{about.education.period}</p>
          </div>

          <div>
            <h3 className="label text-muted">So far</h3>
            <ol className="mt-3 border-t border-rule">
              {about.timeline.map((item) => (
                <li
                  key={item.what}
                  className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-rule py-2.5 text-[0.92rem]"
                >
                  <span className="label pt-[0.2rem] text-muted">{item.when}</span>
                  <span className="leading-snug text-ink-soft">{item.what}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="label text-muted">Coursework</h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">{about.coursework.join(" · ")}</p>
          </div>

          <p className="label leading-relaxed text-muted">{about.extras}</p>
        </Reveal>
      </div>
    </Section>
  );
}
