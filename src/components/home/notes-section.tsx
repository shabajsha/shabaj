import { NotesList } from "@/components/notes/notes-list";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getNotes } from "@/lib/content";

const SHOWN_ON_HOME = 3;

export function NotesSection() {
  const notes = getNotes();

  return (
    <Section
      id="notes"
      index="05"
      title="Notes"
      description="Writing on systems, ML and things I learn while building."
    >
      <Reveal>
        <NotesList notes={notes.slice(0, SHOWN_ON_HOME)} />
        {notes.length > SHOWN_ON_HOME && (
          <ArrowLink href="/notes" className="mt-8 font-medium">
            All notes
          </ArrowLink>
        )}
      </Reveal>
    </Section>
  );
}
