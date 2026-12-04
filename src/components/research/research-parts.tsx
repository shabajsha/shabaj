import type { Finding, ResearchTheme, ThemeStatus } from "@/lib/types";

const themeGroups: { status: ThemeStatus; label: string }[] = [
  { status: "active", label: "Working on" },
  { status: "next", label: "Up next" },
  { status: "exploring", label: "Reading about" },
];

function ThemeMarker({ status }: { status: ThemeStatus }) {
  const style =
    status === "active"
      ? "border-accent bg-accent"
      : status === "next"
        ? "border-dashed border-accent"
        : "border-rule-strong";
  return <span aria-hidden className={`size-[9px] shrink-0 border ${style}`} />;
}

/**
 * Research themes grouped by how far along they are. For finished work the grouping means
 * nothing, so `plain` lists them as topics instead.
 */
export function ThemeList({ themes, plain = false }: { themes: ResearchTheme[]; plain?: boolean }) {
  if (plain) {
    return (
      <ul className="flex flex-wrap gap-1.5">
        {themes.map((theme) => (
          <li key={theme.label} className="border border-rule px-2.5 py-1 text-[0.9rem] text-ink-soft">
            {theme.label}
          </li>
        ))}
      </ul>
    );
  }

  const groups = themeGroups
    .map((group) => ({ ...group, items: themes.filter((theme) => theme.status === group.status) }))
    .filter((group) => group.items.length > 0);

  return (
    <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
      {groups.map((group) => (
        <div key={group.status}>
          <dt className="label flex items-center gap-2 text-muted">
            <ThemeMarker status={group.status} />
            {group.label}
          </dt>
          <dd className="mt-3">
            <ul className="space-y-1.5 text-[0.95rem] leading-snug text-ink-soft">
              {group.items.map((theme) => (
                <li key={theme.label}>{theme.label}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The compact version of a research finding: a big number and the two or three that matter. */
export function FindingCallout({ finding, id }: { finding: Finding; id?: string }) {
  return (
    <aside id={id} aria-labelledby={id ? `${id}-title` : undefined} className="border border-rule bg-raised/60 p-6 sm:p-7">
      <p className="label text-accent">A finding</p>
      <p className="mt-4 font-serif text-[3.75rem] leading-none tracking-[-0.03em]">{finding.headline}</p>
      <h4 id={id ? `${id}-title` : undefined} className="mt-4 font-medium leading-snug text-ink">
        {finding.title}
      </h4>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">{finding.body[1]}</p>
      <dl className="mt-6 border-t border-rule">
        {finding.highlights.map((highlight) => (
          <div
            key={highlight.label}
            className="grid grid-cols-[8.5rem_1fr] items-baseline gap-4 border-b border-rule py-3 last:border-b-0 last:pb-0"
          >
            <dt className="order-2 text-[0.85rem] leading-snug text-muted">{highlight.label}</dt>
            <dd className="order-1 whitespace-nowrap font-mono text-[1rem] tabular-nums text-ink">{highlight.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** A plain list with short accent rules as markers. */
export function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1.25rem_1fr] text-[0.98rem] leading-relaxed text-ink-soft">
          <span aria-hidden className="mt-[0.8em] h-px w-2.5 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
