import type { PipelineStage } from "@/lib/types";

const legend: Record<NonNullable<PipelineStage["status"]>, string> = {
  focus: "My part",
  next: "Next",
  context: "Wider system",
};

function nodeClass(status: PipelineStage["status"]) {
  if (status === "focus") return "border-accent bg-accent";
  if (status === "next") return "border-dashed border-accent bg-paper";
  return "border-rule-strong bg-paper";
}

/**
 * A left-to-right flow of stages (top-to-bottom on small screens). Used for the research
 * pipeline and for project architecture sketches.
 */
export function Pipeline({ stages, label }: { stages: PipelineStage[]; label: string }) {
  // Unmarked stages draw like "context", so they count toward the legend once anything is marked.
  const marked = stages.some((stage) => stage.status);
  const statuses = marked ? [...new Set(stages.map((stage) => stage.status ?? "context"))] : [];

  return (
    <figure>
      <ol
        aria-label={label}
        className="grid lg:grid-cols-[repeat(var(--stages),minmax(0,1fr))]"
        style={{ "--stages": stages.length } as React.CSSProperties}
      >
        {stages.map((stage, index) => {
          const last = index === stages.length - 1;
          return (
            <li key={stage.label} className="relative pb-7 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-7">
              {!last && (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-[5px] top-3 w-px bg-rule-strong lg:bottom-auto lg:left-3 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto"
                />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-[0.4rem] size-[11px] border lg:top-0 ${nodeClass(stage.status)}`}
              />
              <p className="label text-muted">
                {String(index + 1).padStart(2, "0")}
                {stage.status === "next" && <span className="text-accent"> · next</span>}
              </p>
              <p
                className={`mt-1.5 text-[0.95rem] font-medium leading-snug ${
                  stage.status === "focus" ? "text-ink" : "text-ink-soft"
                }`}
              >
                {stage.label}
                {stage.status && <span className="sr-only"> ({legend[stage.status]})</span>}
              </p>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{stage.detail}</p>
            </li>
          );
        })}
      </ol>
      {statuses.length > 1 && (
        <figcaption aria-hidden className="label mt-8 flex flex-wrap gap-x-6 gap-y-2 text-muted">
          {statuses.map((status) => (
            <span key={status} className="inline-flex items-center gap-2">
              <span className={`size-[9px] border ${nodeClass(status)}`} />
              {legend[status]}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
