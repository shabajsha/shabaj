import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Extra text for screen readers when the visible label is ambiguous, e.g. "GitHub". */
  srLabel?: string;
};

/** A text link with an arrow. External links open in a new tab and get a diagonal arrow. */
export function ArrowLink({ href, children, className = "", srLabel }: ArrowLinkProps) {
  const isExternal = /^https?:\/\//.test(href);
  const isPlainAnchor = isExternal || href.startsWith("mailto:") || href.endsWith(".pdf");
  const Icon = isExternal ? ArrowUpRight : ArrowRight;
  const classes = `group inline-flex items-center gap-1.5 ${className}`;

  const content = (
    <>
      <span className="link-draw">{children}</span>
      {srLabel && <span className="sr-only"> {srLabel}</span>}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
      <Icon
        aria-hidden
        strokeWidth={1.5}
        className={`size-[1.05em] shrink-0 transition-transform duration-300 ease-out-soft ${
          isExternal
            ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            : "group-hover:translate-x-1"
        }`}
      />
    </>
  );

  if (isPlainAnchor) {
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
