import type { ArchiveEntry, Project, Track } from "@/lib/types";

/** Filter labels for the Projects section, in the order the buttons appear. */
export const trackLabels: Record<Track, string> = {
  backend: "Backend & systems",
  ml: "ML & vision",
  robotics: "Robotics & hardware",
};

// Every project with its own page, in the order the Projects list shows them (archive
// entries follow). `tracks` decides which filters a project appears under.
//
// Sources: the `%` comments in Resume_DS_eBay.tex and ~/Documents/Interview/Project Interview
// Guide.md (audited against the code on 1 Nov 2026). Don't add claims the guide marks false:
// no WAL/crash recovery for the transaction manager, no "100 concurrent clients" for the file
// system, no "5 roles" or "2,000 registrations" for Felicity, no full RV64I for the CPU.
//
// Entries marked `draft: true` show up in `npm run dev` with a "Draft" badge and are left
// out of production builds. Fill in the CONFIRM items, then delete the `draft` line.

export const projects: Project[] = [
  {
    slug: "distributed-file-system",
    tracks: ["backend"],
    title: "Distributed network file system",
    summary:
      "A multi-server file system in C with replication, failover, atomic commits and signed access tickets.",
    category: "Systems",
    date: "2025-12",
    stack: ["C", "TCP sockets", "POSIX threads", "OpenSSL"],
    problem:
      "How do you let several people edit shared files spread across machines without corrupting them, and keep serving when a storage server dies?",
    // The audit fixes (merged to main in PR #1, 1 Nov 2026) and the client code were written
    // with AI help, and the repo says so. Only claim what you can explain without notes.
    contribution: [
      "Split the system into a name server (metadata, permissions, routing) and multithreaded storage servers that clients talk to directly, over a newline-framed JSON-over-TCP protocol with 12 commands.",
      "Locked edits per sentence, so several people can work on one file. Each commit reloads the file under a per-file lock, merges the change and saves atomically (mkstemp, fsync, rename); a commit whose sentence changed meanwhile is refused with a conflict.",
      "Kept a backup copy of every file on a second server, with heartbeats every 5 seconds and failover to the backup when the primary goes quiet.",
      "Replaced trust-the-username requests with PBKDF2 password login and short-lived HMAC-signed tickets that every storage server verifies.",
      "Covered it with 15 integration tests and checked it under ThreadSanitizer.",
    ],
    pipeline: [
      { label: "Client", detail: "Logs in and asks the name server where a file lives." },
      { label: "Name server", detail: "Metadata, permissions, signed tickets." },
      { label: "Storage servers", detail: "Primary and backup copies of each file." },
      { label: "Heartbeats", detail: "Detect failure and route clients to the backup." },
    ],
    metrics: [
      { value: "12", label: "Protocol commands" },
      { value: "15", label: "Integration tests, ThreadSanitizer-checked" },
    ],
    improvements: [
      "Encrypt the traffic with TLS. The project already links OpenSSL.",
      "Use more than two copies with quorum writes. With only two, a network split could let both sides accept writes.",
      "Cache file locations on the client, and keep one connection per client instead of one per command.",
    ],
    notes: [
      "Parts of the client code and the later fixes were written with AI assistance; the repository marks them, and its beginner's guide explains the design.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/shabajsha/Distributed-Network-File-System" }],
  },
  {
    slug: "greenhome",
    tracks: ["ml"],
    title: "GreenHome",
    summary:
      "Predicting UK home energy ratings from 140K real certificates, with calibrated uncertainty and retrofit recommendations.",
    category: "Machine learning",
    date: "2026-10",
    context: "Megathon 2026 finalist · team of three · I wrote the ML",
    stack: ["Python", "scikit-learn", "pandas", "Streamlit"],
    problem:
      "The hackathon brief was a Green Home Score and retrofit recommendation engine: help a homeowner see how efficient their home is today, which retrofits are worth doing, and how those would change energy use, emissions and value, with honest uncertainty attached.",
    contribution: [
      "Trained a gradient-boosting model (HistGradientBoosting) on 140,369 real 2025 UK Energy Performance Certificates to predict a home's energy-efficiency rating.",
      "Wrapped every prediction in a conformal 80% interval, so the app says how sure it is instead of giving a single number.",
      "Built the retrofit recommendation engine and the evaluation pipeline, which checks estimated savings against observed savings in the UK government's NEED data.",
      "Wrote the rating, energy and value models, the feature engineering, training and evaluation code. The team reached the final round.",
    ],
    pipeline: [
      { label: "EPC records", detail: "140K real certificates lodged in 2025." },
      { label: "Features", detail: "Fabric, heating, glazing and property attributes." },
      { label: "Gradient boosting", detail: "Predicts the efficiency rating.", status: "focus" },
      { label: "Conformal intervals", detail: "A calibrated 80% range per home.", status: "focus" },
      { label: "Retrofit engine", detail: "Ranks feasible measures and estimates savings.", status: "focus" },
      { label: "Streamlit app", detail: "What the homeowner sees." },
    ],
    metrics: [
      { value: "3.30", label: "Test MAE in rating points, against 5.70 for the best median baseline" },
      { value: "42%", label: "Lower error than that baseline" },
      { value: "0.78", label: "R² on 29,811 held-out certificates" },
      { value: "80.8%", label: "Test coverage of the 80% conformal interval" },
    ],
    notes: ["The repository belongs to the hackathon organisation and is private, so there is no public code link."],
    links: [],
  },
  {
    slug: "agcalender",
    tracks: ["backend", "ml"],
    title: "AgCalender",
    summary:
      "A local-LLM agent that reads my college email and turns deadlines and meetings into calendar events, with an approval step.",
    category: "Machine learning",
    date: "2026-09",
    stack: ["Python", "Ollama", "SQLite", "Google Calendar API", "Telegram"],
    problem:
      "College email is full of deadlines, talks and meetings that never reach a calendar. A cloud LLM could pull them out, but I didn't want my inbox leaving my laptop, and small local models like to invent details.",
    contribution: [
      "Built an email-to-calendar pipeline on a local model (gemma2:9b through Ollama) with a keyword pre-filter, validated JSON output, and rule-based date parsing rather than trusting the model with dates.",
      "Every proposed event goes to Telegram for approval before it touches Google Calendar or Tasks.",
      "Benchmarked three local models on labelled emails: gemma2:9b got 13 of 13 right with nothing invented, while qwen2.5:3b got 9 and invented 6 events.",
      "It has processed 515 real emails and is covered by 244 tests.",
    ],
    pipeline: [
      { label: "Gmail", detail: "College mail forwarded to one inbox." },
      { label: "Pre-filter", detail: "Keywords drop obvious non-events." },
      { label: "gemma2:9b", detail: "Extracts events as JSON, locally." },
      { label: "Validation", detail: "JSON checks and rule-based dates." },
      { label: "Telegram", detail: "I approve or reject each event." },
      { label: "Calendar", detail: "Google Calendar and Tasks." },
    ],
    metrics: [
      { value: "515", label: "Real emails processed" },
      { value: "13/13", label: "Correct extractions for gemma2:9b on the labelled set" },
      { value: "244", label: "Automated tests" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/shabajsha/AgCalender" }],
  },
  {
    slug: "felicity",
    tracks: ["backend"],
    title: "Felicity event platform",
    summary:
      "A MERN platform for running a college fest: events, team registration, merchandise orders and emailed tickets for three kinds of users.",
    category: "Full stack",
    date: "2026-02",
    context: "Solo project",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Nodemailer"],
    problem:
      "Felicity is IIIT Hyderabad's college fest. The goal was a platform for it: participants browse events, register and buy merchandise; organizers create events, approve payments and check people in; admins manage clubs and organizer accounts.",
    contribution: [
      "Built the Express and MongoDB backend: 73 REST endpoints over 8 models, with dashboards for participants, organizers and admins.",
      "Added JWT authentication and role-based access control: route middleware checks the role, and each controller checks that an organizer only edits their own events. Passwords are hashed with bcrypt.",
      "Built email-invite team registration. When the last teammate accepts, everyone gets a registration and a QR-code ticket by email.",
      "Built merchandise orders with per-variant stock and an organizer payment-approval flow, and a registration-form builder with 9 field types.",
    ],
    pipeline: [
      { label: "React app", detail: "Separate dashboards per role; deployed on Vercel." },
      { label: "Express API", detail: "73 endpoints behind JWT and role middleware." },
      { label: "MongoDB", detail: "8 models: events, teams, registrations and more." },
      { label: "Nodemailer", detail: "Invites and QR-code tickets by email." },
    ],
    metrics: [
      { value: "73", label: "REST endpoints" },
      { value: "8", label: "MongoDB models" },
      { value: "3", label: "User roles" },
      { value: "9", label: "Form-builder field types" },
    ],
    improvements: [
      "Make the stock update atomic. Approval reads the stock, subtracts in JavaScript and saves, so two approvals at the same moment can sell the last item twice; one conditional decrement in MongoDB fixes it.",
      "Move the token from localStorage to an httpOnly cookie, with short-lived access tokens and refresh tokens.",
      "Sign the QR code and scan it at check-in. Today organizers type the ticket ID.",
    ],
    notes: ["Tested with seeded accounts. It wasn't used for the real fest."],
    links: [{ label: "GitHub", href: "https://github.com/shabajsha/Felicity-Management" }],
  },
  {
    slug: "ml-from-scratch",
    tracks: ["ml"],
    title: "Machine learning from scratch",
    summary:
      "Random forests, SVMs, PCA, Gaussian mixtures and an MLP written in NumPy, then tested on real datasets.",
    category: "Machine learning",
    date: "2026-10",
    context: "Statistical Methods in AI coursework",
    stack: ["Python", "NumPy", "pandas", "Matplotlib", "PyTorch", "CVXOPT"],
    problem:
      "Libraries make it easy to call a model without knowing what it does. This coursework meant writing the algorithms myself and checking that they hold up on real data rather than toy examples.",
    contribution: [
      "Implemented random forests, SVMs (solving the dual QP with CVXOPT), Naive Bayes, KNN, PCA, Gaussian mixture models and an MLP from scratch, on datasets including UCI Adult (49K rows) and CIFAR-10.",
      "Tuned my own random forest with out-of-bag error to 86.4% test accuracy on census income, against a 76.4% majority baseline, and ranked features by permutation importance.",
      "Found that the top three eigenfaces mostly encode lighting. Dropping them lifted accuracy on relit faces from 25% to 81%.",
    ],
    metrics: [
      { value: "86.4%", label: "Random-forest test accuracy on UCI Adult (baseline 76.4%)" },
      { value: "25 → 81%", label: "Relit-face accuracy after dropping the lighting eigenfaces" },
    ],
    notes: ["Course assignments, so the notebooks aren't public."],
    links: [],
  },
  {
    slug: "transaction-manager",
    tracks: ["backend"],
    title: "Transaction manager engine",
    summary:
      "A simulator of how a database interleaves concurrent transactions under shared and exclusive locks, with deadlock detection.",
    category: "Systems",
    date: "2026-04",
    context: "Team of two · I built the parser, data store and scheduler",
    stack: ["C++17", "CMake"],
    problem:
      "What happens inside a database when several transactions touch the same data at once? The project simulates it: transactions are interleaved round-robin, every read and write asks for a lock, and deadlocks are detected and broken.",
    // The strict-2PL and lock-upgrade work and the 24 tests are only in the local
    // Transaction_manager_fixed folder. Add them here once they're pushed and building.
    contribution: [
      "Built the parser that turns transaction scripts such as T1: R(x), W(x) into lists of operations.",
      "Built the in-memory key-value store and the round-robin scheduler, which requests a shared lock for every read and an exclusive lock for every write.",
      "Integrated the scheduler with my teammate's lock manager and wait-for-graph deadlock detector, which finds cycles by depth-first search and aborts the transaction that closes one.",
    ],
    pipeline: [
      { label: "Transaction script", detail: "One transaction per line." },
      { label: "Parser", detail: "Lines become operation lists.", status: "focus" },
      { label: "Scheduler", detail: "Round-robin interleaving, one lock request per operation.", status: "focus" },
      { label: "Lock manager", detail: "Shared and exclusive locks." },
      { label: "Wait-for graph", detail: "DFS cycle detection; aborts a victim." },
    ],
    improvements: [
      "Retry a blocked operation in the next round instead of dropping it.",
      "Keep old values so an aborted transaction's writes can be rolled back.",
      "Pick the youngest transaction as the deadlock victim, with timestamps (wait-die or wound-wait) so the same one isn't aborted forever.",
    ],
    notes: ["A single-threaded simulation built by two people. The lock manager and deadlock detector are my teammate's work."],
    links: [{ label: "Team repository", href: "https://github.com/nischal202006/Transaction_manager" }],
  },
  {
    slug: "risc-v-cpu",
    tracks: ["robotics"],
    title: "Pipelined RISC-V CPU",
    summary:
      "A five-stage pipelined processor in Verilog for a nine-instruction subset of RV64I, with forwarding, load-use stalls and branch prediction.",
    category: "Hardware",
    date: "2026-03",
    stack: ["Verilog", "Icarus Verilog", "Python"],
    problem:
      "Pipelining keeps five instructions in flight at once, but only if the CPU handles hazards: an instruction that needs a value not yet written back, or a branch whose direction isn't known yet.",
    contribution: [
      "Built the five stages with pipeline registers between them, following Patterson and Hennessy, for add, sub, and, or, slt, addi, ld, sd and beq.",
      "Added forwarding from EX/MEM and MEM/WB into execute, a register-file bypass, and a one-cycle stall when an instruction needs the result of the load just before it.",
      "Added a 64-entry table of 2-bit counters with a branch target buffer, so fetch can follow predicted branches.",
      "Wrote a small Python assembler that turns test programs into hex for the instruction memory.",
    ],
    pipeline: [
      { label: "Fetch", detail: "PC, instruction memory, branch prediction." },
      { label: "Decode", detail: "Register read, load-use hazard check." },
      { label: "Execute", detail: "ALU with forwarding; branches resolved." },
      { label: "Memory", detail: "Loads and stores." },
      { label: "Write-back", detail: "Results into the register file." },
    ],
    improvements: [
      "Fix the predictor: when it predicts “taken”, the branch itself gets flushed too, so a wrong “taken” guess is never caught. The prediction should travel down the pipeline and be checked in execute.",
      "Decode funct3 to support bne, blt and andi, and add jal.",
      "Add a Python reference simulator so test programs check their own results.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/shabajsha/5-Stage-Pipelined-RISC-V-Processor" }],
  },
  {
    slug: "unix-shell",
    tracks: ["backend"],
    title: "Unix shell",
    summary: "A small bash-like shell in C with its own built-ins, pipes, redirection and background jobs.",
    category: "Systems",
    date: "2025-06",
    stack: ["C", "POSIX"],
    problem:
      "What does a shell actually do between reading a line and running a program? Building one means handling processes, file descriptors, process groups and signals directly.",
    contribution: [
      "Wrote 12 built-ins, including directory navigation, file listing and search, command history and process information. They run inside the shell process, since a child can't change the shell's directory.",
      "Built multi-stage pipes and I/O redirection (<, >, >>) with pipe and dup2, closing every unused descriptor so each command sees end-of-file.",
      "Ran background jobs in their own process groups and reaped them with a SIGCHLD handler, so no zombies are left.",
    ],
    improvements: [
      "Write a real tokenizer and call execvp directly. External commands currently go through /bin/sh -c.",
      "Fix job control: send SIGCONT to the whole process group, and have the shell ignore SIGTTOU and SIGTTIN.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/shabajsha/Advanced-C-Shell" }],
  },
  {
    // Built with AI pair programming in one evening (20 Oct 2026) and not on GitHub yet.
    // Your interview guide says to list it only once you can answer its PairArchive questions
    // without notes. When you can, push it, add the link and delete `draft: true`.
    draft: true,
    slug: "pairarchive",
    tracks: ["backend"],
    title: "PairArchive",
    summary:
      "A self-hosted, end-to-end encrypted photo album for two people, built on Matrix so the server stores only ciphertext.",
    category: "Web",
    date: "2026-10",
    stack: ["React", "TypeScript", "Matrix", "WebAssembly", "Docker Compose", "Vitest", "Playwright"],
    problem:
      "A private photo album for two people where the server can never see the photos, without inventing any cryptography.",
    contribution: [
      "Built an installable web app on Matrix, using its Olm/Megolm encryption from the Rust crypto compiled to WebAssembly. Each photo is encrypted on the device with a fresh AES key before upload, and the key travels inside an end-to-end encrypted message.",
      "Locked down the Synapse server (no federation, registration off, and a module that admits only the two accounts) and deployed it with Docker Compose alongside Postgres and nginx.",
      "Wrote about 185 tests, including integration tests that search the server's database, logs and media store for any plaintext.",
    ],
    improvements: [
      "Strip EXIF and GPS data from photos before encrypting them; today the location travels with the original.",
      "The server still sees metadata: who posted, when, and how big each file is.",
    ],
    notes: ["Built with AI pair programming."],
    links: [],
  },
  {
    // CONFIRM everything here. No code for this project was found on this laptop or on
    // github.com/shabajsha, so it stays a draft until you add a link and real details.
    draft: true,
    slug: "nyc-crash-analytics",
    tracks: ["ml"],
    title: "NYC crash analytics dashboard",
    summary:
      "An analysis of roughly 100,000 New York City traffic-crash records with Python, pandas and NumPy.",
    category: "Data analysis",
    date: "2026-01", // CONFIRM: real month
    stack: ["Python", "pandas", "NumPy"],
    problem: "[CONFIRM: the question you set out to answer, in one or two sentences.]",
    contribution: [
      "Cleaned and processed about 100,000 crash records with pandas and NumPy. [CONFIRM the count]",
      "[CONFIRM: what you analysed, what the dashboard shows and what tool it was built in.]",
    ],
    notes: ["Draft: add the repository link and confirm the details before publishing."],
    links: [],
  },
  {
    // CONFIRM everything here; same situation as the NYC project above.
    draft: true,
    slug: "smart-dustbin",
    tracks: ["robotics"],
    title: "Smart dustbin",
    summary: "An IoT bin with separate wet and dry compartments and fill-level monitoring.",
    category: "IoT",
    date: "2025-01", // CONFIRM: real month
    stack: ["Arduino UNO", "ESP32", "Ultrasonic sensors", "Servo motors", "MIT App Inventor"],
    problem: "[CONFIRM: the problem it solved, e.g. mixed waste or overflowing bins.]",
    contribution: [
      "Built separate wet and dry compartments, with ultrasonic sensors measuring how full each one is.",
      "[CONFIRM: what the servo motors moved, and how the ESP32 talked to the MIT App Inventor app.]",
    ],
    notes: ["Draft: add photos, the team size and a link before publishing."],
    links: [],
  },
];

// Smaller work without its own page; listed after the projects, linking to its repository.
// Descriptions were checked against the code in each repository (Nov 2026).
export const archive: ArchiveEntry[] = [
  {
    tracks: ["robotics"],
    title: "Object fetching via waypoint navigation",
    year: 2026,
    description:
      "A simulated TurtleBot3 that follows waypoints, finds a pickup marker and delivers the object, built on ROS 2 Nav2 with AMCL localisation.",
    stack: ["ROS 2", "Nav2", "Gazebo", "Python"],
    href: "https://github.com/shabajsha/Object-Fetching-via-Waypoint-Navigation",
  },
  {
    tracks: ["robotics"],
    title: "Simulated mobile robot",
    year: 2026,
    description:
      "A differential-drive robot described in URDF/xacro for ROS 2, fitted with a lidar, a camera and a depth camera and simulated in Gazebo. Started from a ROS 2 package template.",
    stack: ["ROS 2", "Gazebo", "URDF"],
    href: "https://github.com/shabajsha/my_bot",
  },
  {
    tracks: ["robotics"],
    title: "PIxelate LED matrix",
    year: 2026,
    description:
      "Animated eyes on a 19×19 WS2812B LED matrix driven by an ESP32 with FastLED, prototyped in the Wokwi simulator.",
    stack: ["ESP32", "C++", "FastLED", "Wokwi"],
    href: "https://github.com/shabajsha/PIxelate",
  },
  {
    // Only milestone 1 (time triggers and a text-to-speech action) is on GitHub; the
    // LLM part is still a plan. Publish once more of it is pushed and you can explain it.
    draft: true,
    tracks: ["backend"],
    title: "FlowDroid",
    year: 2026,
    description:
      "An Android automation engine in Kotlin, early stage: time-based triggers fire actions such as text-to-speech from a background service, with automations stored in Room. The plan is for an LLM to compile automations ahead of time, so none runs on the phone.",
    stack: ["Kotlin", "Jetpack Compose", "Room"],
    href: "https://github.com/shabajsha/FlowDroid",
  },
  {
    // CONFIRM: team size and which parts were yours (the repo history is file uploads).
    tracks: ["ml"],
    title: "Car damage detection",
    year: 2025,
    description:
      "Megathon 2025, team project: a Streamlit app that classifies car-damage severity and type with ResNet models, and flags reused or edited photos using perceptual hashes, ORB feature matching and error-level analysis.",
    stack: ["PyTorch", "OpenCV", "Streamlit"],
    href: "https://github.com/shabajsha/Megathon_Project",
  },
  {
    tracks: ["robotics"],
    title: "Manchester carry look-ahead adder",
    year: 2025,
    description: "A 5-bit domino-logic adder in 180 nm CMOS, with pre- and post-layout timing analysis.",
    stack: ["NGSPICE", "Magic VLSI", "Verilog"],
    href: "https://github.com/shabajsha/5bit-Manchester-CLA-Adder",
  },
  {
    // CONFIRM: whether this was a team project (the repository is called Team_IQ).
    tracks: ["backend"],
    title: "Choco Rush",
    year: 2024,
    description:
      "A first-year C project: a four-player grid game, played over TCP sockets with a multithreaded server, where a ghost chases whoever holds the chocolate.",
    stack: ["C", "TCP sockets", "POSIX threads"],
    href: "https://github.com/shabajsha/Team_IQ",
  },
];
