import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { Hero } from "@/components/home/hero";
import { NotesSection } from "@/components/home/notes-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ResearchSection } from "@/components/home/research-section";
import { SkillsSection } from "@/components/home/skills-section";
import { links, profile } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

// Structured data so search engines can connect this page to the person and their profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  url: siteUrl,
  email: `mailto:${links.email}`,
  jobTitle: profile.role,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: profile.institutionLong,
  },
  knowsAbout: ["Backend development", "Distributed systems", "Machine learning", "Computer vision", "Vision-language-action models", "Robotics"],
  sameAs: [links.github, links.linkedin, links.scholar, links.codeforces].filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ResearchSection />
      <SkillsSection />
      <NotesSection />
      <ContactSection />
    </>
  );
}
