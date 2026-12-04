/** A technology or topic name. Kept in its original case, unlike section labels. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-rule px-2 py-[3px] font-mono text-[0.72rem] leading-tight text-muted">
      {children}
    </span>
  );
}

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** A small dot, optionally with a slow pulse for things that are happening now. */
export function StatusDot({ pulse = false, muted = false }: { pulse?: boolean; muted?: boolean }) {
  const colour = muted ? "bg-muted" : "bg-accent";
  return (
    <span aria-hidden className="relative inline-flex size-[7px] shrink-0">
      {pulse && (
        <span
          className={`motion-pulse absolute inset-0 rounded-full ${colour} animate-[pulse-ring_2.6s_cubic-bezier(0.22,1,0.36,1)_infinite]`}
        />
      )}
      <span className={`relative size-[7px] rounded-full ${colour}`} />
    </span>
  );
}

/** Marks unpublished content. Only ever rendered in development. */
export function DraftBadge() {
  return (
    <span className="label inline-flex items-center border border-draft px-1.5 py-0.5 text-draft">
      Draft
    </span>
  );
}
