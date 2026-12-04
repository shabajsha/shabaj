import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { skills } from "@/content/skills";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      index="04"
      title="Skills"
      description="Languages, libraries and tools I've used in research or in a project."
    >
      <Reveal>
        <div className="border-t border-rule">
          {skills.map((group) => (
            <div
              key={group.title}
              className="grid gap-x-8 gap-y-2 border-b border-rule py-5 sm:grid-cols-[13rem_1fr]"
            >
              <h3 className="label pt-1 text-muted">{group.title}</h3>
              <ul className="flex flex-wrap gap-y-1 text-[0.97rem] leading-relaxed text-ink-soft">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="after:mx-2.5 after:text-rule-strong after:content-['/'_/_''] last:after:content-none"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
