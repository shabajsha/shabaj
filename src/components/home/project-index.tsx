"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DraftBadge } from "@/components/ui/badges";
import type { Track } from "@/lib/types";

export type ProjectRow = {
  key: string;
  title: string;
  summary: string;
  /** Small caps line under the summary, e.g. category and context. */
  meta: string;
  dateLabel: string;
  /** Internal detail page, or an external repository when `external` is set. */
  href?: string;
  external: boolean;
  tracks: Track[];
  draft?: boolean;
};

type Filter = { id: Track | "all"; label: string };

/** The project list with filter buttons. Server-rendered showing everything. */
export function ProjectIndex({ rows, filters }: { rows: ProjectRow[]; filters: Filter[] }) {
  const [active, setActive] = useState<Filter["id"]>("all");
  const inFilter = (row: ProjectRow, id: Filter["id"]) => id === "all" || row.tracks.includes(id);
  const visible = rows.filter((row) => inFilter(row, active));
  const activeLabel = filters.find((filter) => filter.id === active)?.label ?? "All";

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
            className="label inline-flex items-center gap-2 border border-rule px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {filter.label}
            <span className="opacity-60">{rows.filter((row) => inFilter(row, filter.id)).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${visible.length} projects: ${activeLabel}`}
      </p>

      <ol className="mt-8 border-t border-rule">
        {visible.map((row, index) => (
          <li key={row.key} className="page-in border-b border-rule">
            <RowLink row={row}>
              <span className="label pt-2 text-muted transition-colors group-hover:text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-3 font-serif text-[1.45rem] leading-tight transition-colors group-hover:text-accent">
                  {row.title}
                  {row.draft && <DraftBadge />}
                </h3>
                <p className="mt-2 max-w-2xl text-[0.97rem] leading-relaxed text-ink-soft">{row.summary}</p>
                <p className="label mt-3 leading-relaxed text-muted">
                  {row.meta}
                  <span className="sm:hidden"> · {row.dateLabel}</span>
                </p>
              </div>
              <div className="label hidden items-center gap-3 whitespace-nowrap pt-2 text-muted sm:flex">
                {row.dateLabel}
                {row.href &&
                  (row.external ? (
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  ) : (
                    <ArrowRight
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  ))}
              </div>
            </RowLink>
          </li>
        ))}
      </ol>
    </>
  );
}

function RowLink({ row, children }: { row: ProjectRow; children: React.ReactNode }) {
  const className = "group grid grid-cols-[2.25rem_1fr] gap-x-3 py-6 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-5";
  if (!row.href) return <div className={className}>{children}</div>;
  if (row.external) {
    return (
      <a href={row.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <span className="sr-only">(repository, opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={row.href} className={className}>
      {children}
    </Link>
  );
}
