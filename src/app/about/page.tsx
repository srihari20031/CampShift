import type { Metadata } from "next";
import { process } from "@/content/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "About" };

const values = [
  ["Craft over speed", "TODO: A line about caring for details."],
  ["Honest communication", "TODO: A line about clear, frequent updates."],
  ["Own the outcome", "TODO: A line about accountability."],
];

export default function About() {
  return (
    <main className="mx-auto max-w-[1440px] px-6 pb-32 pt-40 md:px-12">
      <p className="t-label text-muted">About</p>
      <h1 className="t-hero mt-4">Our story.</h1>
      <p className="t-h3 mt-12 max-w-3xl text-muted">
        TODO: How Sri Hari and Harish met, why they started CampShift, and what they believe good software feels like.
      </p>
      <h2 className="t-h2 mb-10 mt-32">Values</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {values.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-line bg-surface p-8">
              <h3 className="t-h3">{t}</h3>
              <p className="t-body mt-3 text-muted">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <h2 className="t-h2 mb-10 mt-32">Process</h2>
      <ol className="divide-y divide-line border-y border-line">
        {process.map((p) => (
          <li key={p.step} className="flex flex-col gap-2 py-8 md:flex-row md:gap-16">
            <span className="font-display text-3xl" style={{ color: "var(--sri)" }}>{p.step}</span>
            <div><h3 className="t-h3">{p.title}</h3><p className="t-body mt-2 text-muted">{p.text}</p></div>
          </li>
        ))}
      </ol>
    </main>
  );
}
