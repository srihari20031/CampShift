// Add a project = add one object to this array. Every entry is placeholder content (TODO:).

export type Owner = "sri" | "harish" | "both";

export type Project = {
  slug: string;
  title: string;
  owner: Owner;
  year: number;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  images: string[];
  video?: string;
  liveUrl: string;
  repoUrl: string;
  // required when owner === "both"
  contributions?: { sri: string; harish: string };
};

const base = {
  images: [] as string[], // TODO: add screenshots in /public/projects/<slug>/
  liveUrl: "#", // TODO: live URL
  repoUrl: "#", // TODO: repo URL
};

export const projects: Project[] = [
  {
    ...base,
    slug: "ledgerline",
    title: "Ledgerline",
    owner: "sri",
    year: 2025,
    role: "Full-stack engineer",
    summary: "TODO: A finance dashboard that reconciles invoices in seconds.",
    problem: "TODO: Small teams lost hours each week matching invoices to bank lines.",
    solution: "TODO: A rules engine and a fast keyboard-first UI that auto-matches 90% of lines.",
    stack: ["Next.js", "PostgreSQL", "tRPC"],
    metrics: [{ label: "Hours saved / week", value: "12" }, { label: "Auto-match rate", value: "90%" }],
  },
  {
    ...base,
    slug: "tracepath",
    title: "Tracepath",
    owner: "sri",
    year: 2024,
    role: "Backend engineer",
    summary: "TODO: Lightweight request tracing for small APIs.",
    problem: "TODO: Existing APM tools were too heavy and too expensive for side projects.",
    solution: "TODO: A drop-in middleware with a tiny dashboard.",
    stack: ["Node.js", "Redis", "TypeScript"],
    metrics: [{ label: "Overhead", value: "<2ms" }, { label: "GitHub stars", value: "TODO:" }],
  },
  {
    ...base,
    slug: "quietdesk",
    title: "QuietDesk",
    owner: "sri",
    year: 2024,
    role: "Full-stack engineer",
    summary: "TODO: A calm support inbox for founders.",
    problem: "TODO: Support tools felt noisy and built for big teams.",
    solution: "TODO: One inbox, three views, zero notification spam.",
    stack: ["React", "Supabase", "Resend"],
    metrics: [{ label: "Avg. reply time", value: "-38%" }],
  },
  {
    ...base,
    slug: "frameloom",
    title: "Frameloom",
    owner: "harish",
    year: 2025,
    role: "Creative developer",
    summary: "TODO: A motion-first landing page builder.",
    problem: "TODO: Designers couldn't ship scroll animations without a developer.",
    solution: "TODO: A timeline editor that exports clean GSAP code.",
    stack: ["React", "GSAP", "Three.js"],
    metrics: [{ label: "Pages published", value: "TODO:" }, { label: "Lighthouse", value: "98" }],
  },
  {
    ...base,
    slug: "pocketatlas",
    title: "PocketAtlas",
    owner: "harish",
    year: 2024,
    role: "Frontend engineer",
    summary: "TODO: An offline-first travel journal.",
    problem: "TODO: Travelers lose notes when connectivity drops.",
    solution: "TODO: A PWA with local-first sync and map-based memories.",
    stack: ["Next.js", "IndexedDB", "Mapbox"],
    metrics: [{ label: "Offline sessions", value: "100%" }],
  },
  {
    ...base,
    slug: "tonecheck",
    title: "ToneCheck",
    owner: "harish",
    year: 2023,
    role: "Frontend engineer",
    summary: "TODO: A design-token auditor for Figma and code.",
    problem: "TODO: Tokens drifted between design files and production CSS.",
    solution: "TODO: A CLI plus a visual diff report.",
    stack: ["TypeScript", "Figma API", "Tailwind"],
    metrics: [{ label: "Drift caught", value: "TODO:" }],
  },
  {
    ...base,
    slug: "campshift-platform",
    title: "CampShift Platform",
    owner: "both",
    year: 2025,
    role: "Product, design and engineering",
    summary: "TODO: Our flagship: a scheduling platform for camps and workshops.",
    problem: "TODO: Organisers juggled spreadsheets, forms and chat groups for every session.",
    solution: "TODO: One workspace for sign-ups, shifts, payments and announcements.",
    stack: ["Next.js", "PostgreSQL", "GSAP", "Stripe"],
    metrics: [{ label: "Organisers", value: "TODO:" }, { label: "Sign-ups handled", value: "TODO:" }],
    contributions: {
      sri: "TODO: Backend, payments, data model, infrastructure.",
      harish: "TODO: Interface, motion system, design tokens, front-end.",
    },
  },
  {
    ...base,
    slug: "orbit-studio",
    title: "Orbit Studio",
    owner: "both",
    year: 2024,
    role: "Full build for a client",
    summary: "TODO: A 3D product configurator for a lifestyle brand.",
    problem: "TODO: The client's catalogue pages converted poorly.",
    solution: "TODO: A real-time WebGL configurator with a fast checkout.",
    stack: ["React Three Fiber", "Next.js", "Shopify"],
    metrics: [{ label: "Conversion lift", value: "TODO:" }],
    contributions: {
      sri: "TODO: Shopify integration, performance, API layer.",
      harish: "TODO: 3D scene, interaction design, animations.",
    },
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const byOwner = (owner: Owner) => projects.filter((p) => p.owner === owner);
export const ownerName = (o: Owner) =>
  o === "sri" ? "Sri Hari" : o === "harish" ? "Harish" : "Together";
