import type { Metadata } from "next";
import { BackLink } from "@/components/detail/detail-parts";
import { NotesList } from "@/components/notes/notes-list";
import { Container } from "@/components/ui/container";
import { getNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes",
  description: "Notes on research papers, robotics, computer vision and things learned while building.",
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  return (
    <Container className="pb-24 pt-10 sm:pt-14">
      <BackLink href="/">Home</BackLink>
      <h1 className="rise mt-12 font-serif text-[clamp(2.6rem,6vw,4rem)] leading-[1.05] tracking-[-0.02em]">Notes</h1>
      <p className="mt-4 max-w-xl text-ink-soft">
        Writing on papers, experiments and things I learn while building.
      </p>
      <div className="mt-12">
        <NotesList notes={getNotes()} />
      </div>
    </Container>
  );
}
