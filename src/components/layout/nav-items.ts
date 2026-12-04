// Primary navigation. `id` is the section id on the home page; `route` marks the detail
// pages that should light up the same item.
export const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Projects", href: "/#projects", route: "/projects" },
  { id: "research", label: "Research", href: "/#research", route: "/research" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "notes", label: "Notes", href: "/#notes", route: "/notes" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export function navIdForPath(pathname: string): NavId | null {
  const match = navItems.find((item) => "route" in item && pathname.startsWith(item.route));
  return match ? match.id : null;
}
