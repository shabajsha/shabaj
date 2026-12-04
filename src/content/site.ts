// Profile, links and the About section. Sources: Resume_SWE_v2.tex / Resume_DS_eBay.tex
// (Nov 2026) and the Summer Project Report 2026. Lines marked CONFIRM still need a check.

export const profile = {
  /** Display name used in the hero, navigation and page titles. */
  name: "Shabaj",
  fullName: "Mitaigar Mohammad Shabaj",
  role: "Software developer",
  degree: "B.Tech in Electronics and Communication Engineering",
  institution: "IIIT Hyderabad",
  institutionLong: "International Institute of Information Technology, Hyderabad",
  lab: "Robotics Research Center",
  location: "Hyderabad, India",
  /** The one-sentence answer to "what do you work on?" Shown large in the hero. */
  statement:
    "I build backend systems and machine-learning software, and I research perception for vision-language-action (VLA) robots.",
  /** Short status line in the hero. Keep it factual. */
  currently: "Building perception for a VLA manipulation robot",
  interests: ["Backend systems", "VLA models", "Machine learning", "Computer vision"],
  /** Used for <meta name="description"> and link previews. */
  description:
    "Shabaj is a software developer and B.Tech student at IIIT Hyderabad who builds backend systems and machine-learning software, and researches perception for vision-language-action robots.",
};

/**
 * The three areas in the hero panel. `links` point at project or research slugs; any slug
 * that doesn't exist (or is a draft in production) is skipped, so links never break.
 */
export const focusAreas: {
  title: string;
  detail: string;
  links: { kind: "project" | "research"; slug: string; label?: string }[];
}[] = [
  {
    title: "Backend and systems",
    detail: "Distributed storage, REST APIs, locking and concurrency.",
    links: [
      { kind: "project", slug: "distributed-file-system", label: "Distributed file system" },
      { kind: "project", slug: "felicity", label: "Felicity" },
      { kind: "project", slug: "transaction-manager", label: "Transaction manager" },
    ],
  },
  {
    title: "Machine learning and vision",
    detail: "Models trained and checked against real data, and LLMs that run locally.",
    links: [
      { kind: "project", slug: "greenhome" },
      { kind: "project", slug: "agcalender" },
      { kind: "project", slug: "ml-from-scratch", label: "ML from scratch" },
    ],
  },
  {
    title: "VLA robot perception",
    detail: "3D perception for robots that act on natural-language instructions.",
    links: [
      { kind: "research", slug: "material-aware-3d-perception", label: "Honours research" },
      { kind: "research", slug: "open-vocabulary-3d-scene-graphs", label: "3D scene graphs" },
    ],
  },
];

/**
 * Contact links. Set a value to null to hide it everywhere.
 * The CV link appears automatically once public/cv.pdf exists (see README).
 */
export const links: {
  email: string;
  github: string | null;
  linkedin: string | null;
  scholar: string | null;
  codeforces: string | null;
} = {
  email: "shabajmitaigar@gmail.com",
  github: "https://github.com/shabajsha",
  linkedin: "https://www.linkedin.com/in/shabajsha/",
  // Add once you have a Google Scholar profile, e.g. "https://scholar.google.com/citations?user=..."
  scholar: null,
  codeforces: "https://codeforces.com/profile/sha_x",
};

export const about = {
  paragraphs: [
    "I'm a software developer in my third year of a B.Tech in Electronics and Communication Engineering at IIIT Hyderabad. I like knowing how things work underneath, not just how to use them.",
    "Most of what I build is backend and systems work: a distributed file system in C with replication and failover, the scheduler of a transaction engine, a REST backend with 73 endpoints, and a local-LLM agent that turns my college email into calendar entries.",
    "The other half is machine learning and computer vision. Since April 2026 I've been an undergraduate researcher at the Robotics Research Center with Prof. Sourav Garg, building perception for vision-language-action (VLA) robots: turning a few camera views of a cluttered table into 3D objects a robot can act on.",
    "Whatever I'm building, I try to measure whether it actually works. I also enjoy competitive programming.",
  ],
  education: {
    institution: "International Institute of Information Technology, Hyderabad",
    degree: "B.Tech, Electronics and Communication Engineering",
    // CONFIRM: expected graduation month/year (the resume says May 2028)
    period: "2024 – 2028 (expected)",
  },
  // Only courses on the transcript (Nov 2026). SMAI and Robotics: Dynamics and Control are in progress.
  coursework: [
    "Data Structures and Algorithms",
    "Computer Programming",
    "Statistical Methods in AI",
    "Intro to Robotics: Perception and Planning",
    "Robotics: Dynamics and Control",
    "Intro to Processor Architecture",
    "Linear Algebra",
    "Probability and Random Processes",
    "Signal Processing",
  ],
  timeline: [
    { when: "2024", what: "Started a B.Tech in ECE at IIIT Hyderabad" },
    { when: "Oct 2025", what: "Megathon 2025: a car-damage detection app, as a team" },
    { when: "Apr 2026", what: "Joined the Robotics Research Center for honours research" },
    { when: "Summer 2026", what: "Summer project on open-vocabulary 3D scene graphs" },
    { when: "Oct 2026", what: "Megathon 2026 finalist, team of three" },
  ],
  extras: "Codeforces Pupil · 300+ problems solved on Codeforces and LeetCode",
};
