import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DraftBadge } from "@/components/ui/badges";
import { formatDay } from "@/lib/content";
import type { Note } from "@/lib/types";

export function NotesList({ notes }: { notes: Note[] }) {
  if (notes.length === 0) {
    return (
      <div className="border border-dashed border-rule-strong p-8 sm:p-10">
        <p className="font-serif text-[1.5rem] leading-snug">Nothing published yet.</p>
        <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">
          I plan to write short notes here: on backend and systems problems, papers I&apos;m reading,
          ML and computer vision, and experiments that didn&apos;t go the way I expected.
        </p>
      </div>
    );
  }

  return (
    <ol className="border-t border-rule">
      {notes.map((note) => (
        <li key={note.slug} className="border-b border-rule">
          <Link
            href={`/notes/${note.slug}`}
            className="group grid gap-x-6 gap-y-2 py-7 sm:grid-cols-[9rem_1fr_auto]"
          >
            <time dateTime={note.date} className="label pt-1.5 text-muted">
              {formatDay(note.date)}
            </time>
            <div>
              <h3 className="flex flex-wrap items-center gap-3 font-serif text-[1.45rem] leading-snug transition-colors group-hover:text-accent">
                {note.title}
                {note.draft && <DraftBadge />}
              </h3>
              <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">{note.summary}</p>
              <p className="label mt-3 text-muted">{note.tags.join(" · ")}</p>
            </div>
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="mt-2 hidden size-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
