import { Container } from "@/components/ui/container";
import { profile } from "@/content/site";
import { getContactEntries } from "@/lib/contact";

export function SiteFooter() {
  const entries = getContactEntries();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 sm:items-end">
        <div>
          <p className="font-serif text-[1.35rem] leading-tight">{profile.fullName}</p>
          <p className="label mt-2 text-muted">
            {profile.role} · {profile.institution}
          </p>
        </div>
        <ul className="label flex flex-wrap gap-x-5 gap-y-2 text-muted sm:justify-end">
          {entries.map((entry) => (
            <li key={entry.label}>
              <a
                href={entry.href}
                className="link-draw transition-colors hover:text-ink"
                {...(entry.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {entry.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="label flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-rule py-5 text-muted">
        <span>© {year} {profile.fullName}</span>
        <span>Set in Newsreader and IBM Plex</span>
      </Container>
    </footer>
  );
}
