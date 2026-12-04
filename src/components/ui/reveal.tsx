type RevealProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Fades content up as it scrolls into view, using CSS scroll-driven animations (see the
 * `.reveal` rule in globals.css). Content is never hidden waiting for JavaScript: browsers
 * without support, and visitors who prefer reduced motion, simply see it in place.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
