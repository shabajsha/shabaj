// Re-mounts on every navigation, so each page fades in. Pure CSS: nothing waits on JS.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
