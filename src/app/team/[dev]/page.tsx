import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { byOwner } from "@/content/projects";
import { developers } from "@/content/site";
import ProjectCard from "@/components/work/ProjectCard";

const map = { "sri-hari": developers.sri, harish: developers.harish } as const;
type Key = keyof typeof map;

export function generateStaticParams() {
  return (Object.keys(map) as Key[]).map((dev) => ({ dev }));
}

export async function generateMetadata({ params }: { params: Promise<{ dev: string }> }): Promise<Metadata> {
  const d = map[(await params).dev as Key];
  return d ? { title: d.name, description: d.bio } : {};
}

export default async function DevPage({ params }: { params: Promise<{ dev: string }> }) {
  const d = map[(await params).dev as Key];
  if (!d) notFound();
  const color = d.id === "sri" ? "var(--sri)" : "var(--harish)";
  return (
    <main className="mx-auto max-w-[1440px] px-6 pb-32 pt-40 md:px-12">
      <p className="t-label" style={{ color }}>{d.role}</p>
      <h1 className="t-hero mt-4">{d.name}</h1>
      <p className="t-body mt-8 max-w-2xl text-muted">{d.bio}</p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {d.skills.map((s) => (
          <li key={s} className="t-label rounded-full border border-line px-3 py-1 text-muted">{s}</li>
        ))}
      </ul>
      <h2 className="t-h2 mb-10 mt-24">Projects</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {byOwner(d.id).map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
    </main>
  );
}
