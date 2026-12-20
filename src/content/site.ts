// All site copy lives here. Search for "TODO:" to find placeholders to replace.

export const site = {
  name: "CampShift",
  tagline: "Two developers. One shift in how software ships.",
  url: "https://campshift.dev", // TODO: real domain
  email: "hello@campshift.dev", // TODO: real email
  replyPromise: "We reply within 24 hours.",
  calendarUrl: "https://cal.com/campshift", // TODO: real calendar link
  ctaPrimary: "Start a project",
  ctaSecondary: "See our work",
};

export const developers = {
  sri: {
    id: "sri",
    name: "Sri Hari Narayan V",
    short: "Sri Hari",
    role: "TODO: role, e.g. Full-stack Engineer",
    skills: ["TODO: skill 1", "TODO: skill 2", "TODO: skill 3"],
    bio: "TODO: two-sentence intro about Sri Hari.",
    timezone: "Asia/Kolkata", // TODO: confirm
    photo: "/team/sri.jpg", // TODO: add photo
    socials: { github: "TODO:", linkedin: "TODO:" },
  },
  harish: {
    id: "harish",
    name: "Harish Suriya S",
    short: "Harish",
    role: "TODO: role, e.g. Frontend / Creative Engineer",
    skills: ["TODO: skill 1", "TODO: skill 2", "TODO: skill 3"],
    bio: "TODO: two-sentence intro about Harish.",
    timezone: "Asia/Kolkata", // TODO: confirm
    photo: "/team/harish.jpg", // TODO: add photo
    socials: { github: "TODO:", linkedin: "TODO:" },
  },
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/team/sri-hari", label: "Sri Hari" },
  { href: "/team/harish", label: "Harish" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  { title: "Product engineering", text: "TODO: From idea to a shipped, scalable web app." },
  { title: "Interface & motion", text: "TODO: Interfaces that feel fast, clear and a little surprising." },
  { title: "Backend & APIs", text: "TODO: Reliable data models, APIs and integrations." },
  { title: "Launch & care", text: "TODO: Performance, SEO, analytics and ongoing support." },
];

export const process = [
  { step: "01", title: "Discover", text: "TODO: We learn your users, goals and constraints." },
  { step: "02", title: "Design", text: "TODO: Flows, system and prototypes you can click." },
  { step: "03", title: "Build", text: "TODO: Weekly demos, typed code, tested releases." },
  { step: "04", title: "Launch", text: "TODO: Ship, measure, and keep improving." },
];

export const results = [
  { value: 8, suffix: "+", label: "Projects shipped" }, // TODO: real numbers
  { value: 95, suffix: "+", label: "Lighthouse score" },
  { value: 24, suffix: "h", label: "Reply time" },
  { value: 2, suffix: "", label: "Developers, one standard" },
];

export const testimonials = [
  { quote: "TODO: A real client quote about working with CampShift.", who: "TODO: Name, Company" },
  { quote: "TODO: Another quote about speed and communication.", who: "TODO: Name, Company" },
  { quote: "TODO: A third quote about results.", who: "TODO: Name, Company" },
];

export const stack = [
  ["Next.js", "The React framework we ship most products on."],
  ["TypeScript", "Types everywhere, fewer surprises."],
  ["Tailwind", "Design tokens as utilities."],
  ["Framer Motion", "UI animation and layout transitions."],
  ["GSAP", "Scroll storytelling."],
  ["Three.js", "WebGL when it earns its place."],
  ["PostgreSQL", "Relational data, done properly."],
  ["Node.js", "APIs and tooling."],
  ["Vercel", "Deploys and edge."],
  ["Stripe", "Payments."],
  ["Supabase", "Auth and realtime."],
  ["Figma", "Design handoff."],
] as const;
