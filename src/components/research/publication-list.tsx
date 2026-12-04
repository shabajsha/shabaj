import { ArrowLink } from "@/components/ui/arrow-link";
import { DraftBadge, StatusDot } from "@/components/ui/badges";
import { selfAuthorName } from "@/content/publications";
import type { Publication, PublicationStatus } from "@/lib/types";

const statusLabel: Record<PublicationStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  "under-review": "Under review",
  preprint: "Preprint",
};

/** Papers, newest first, with an empty state. Your own name is set in bold. */
export function PublicationList({ publications }: { publications: Publication[] }) {
  if (publications.length === 0) {
    return <p className="mt-4 text-ink-soft">Nothing published yet. Papers will appear here as they come out.</p>;
  }
  return (
    <ol>
      {publications.map((publication) => (
        <PublicationItem key={publication.id} publication={publication} />
      ))}
    </ol>
  );
}

function PublicationItem({ publication }: { publication: Publication }) {
  const pending = publication.status === "under-review";
  return (
    <li className="grid gap-x-6 gap-y-3 border-b border-rule py-8 last:border-b-0 sm:grid-cols-[4rem_1fr]">
        <span className="label pt-1 text-muted">{publication.year}</span>
        <div>
          <p className={`label flex items-center gap-2.5 ${pending ? "text-muted" : "text-accent"}`}>
            <StatusDot muted={pending} />
            {statusLabel[publication.status]}
            {publication.draft && <DraftBadge />}
          </p>
          <h3 className="mt-3 max-w-2xl font-serif text-[1.4rem] leading-snug">{publication.title}</h3>
          <p className="mt-2 text-[0.94rem] text-ink-soft">
            {publication.authors.map((author, index) => (
              <span key={author}>
                {author === selfAuthorName ? <strong className="font-semibold text-ink">{author}</strong> : author}
                {index < publication.authors.length - 1 && (publication.authors[index + 1] === "et al." ? " " : ", ")}
              </span>
            ))}
          </p>
          <p className="mt-1 text-[0.94rem] italic text-muted">{publication.venue}</p>

          {publication.abstract && (
            <details className="group mt-4 max-w-2xl">
              <summary className="label cursor-pointer list-none text-muted transition-colors hover:text-ink">
                <span className="group-open:hidden">+ Abstract</span>
                <span className="hidden group-open:inline">− Abstract</span>
              </summary>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{publication.abstract}</p>
            </details>
          )}

          {publication.links.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem] font-medium">
              {publication.links.map((link) => (
                <ArrowLink key={link.href} href={link.href}>
                  {link.label}
                </ArrowLink>
              ))}
            </div>
          )}

          {publication.note && (
            <p className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-muted">{publication.note}</p>
          )}
        </div>
    </li>
  );
}
