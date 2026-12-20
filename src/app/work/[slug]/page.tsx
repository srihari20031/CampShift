import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlug, ownerName, projects } from "@/content/projects";
import { developers } from "@/content/site";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const color = p.owner === "sri" ? "var(--sri)" : p.owner === "harish" ? "var(--harish)" : "var(--together)";

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-40 md:px-12">
        <p className="t-label text-muted">{ownerName(p.owner)} · {p.year}</p>
        <h1 className="t-hero mt-4">{p.title}</h1>
        <div className="mt-12 aspect-[16/8] rounded-3xl border border-line" style={{ background: color, opacity: 0.35 }} aria-hidden />
        {/* TODO: replace with hero image from p.images[0] using next/image */}
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-6 py-16 md:grid-cols-[1fr_2fr] md:px-12">
        <aside className="h-fit space-y-6 rounded-3xl border border-line bg-surface p-8 md:sticky md:top-28">
          <div><p className="t-label text-muted">Role</p><p>{p.role}</p></div>
          <div><p className="t-label text-muted">Year</p><p>{p.year}</p></div>
          <div><p className="t-label text-muted">Stack</p><p>{p.stack.join(", ")}</p></div>
          <div className="flex gap-4 text-sm underline underline-offset-4">
            <a href={p.liveUrl}>Live site</a>
            <a href={p.repoUrl}>Repository</a>
          </div>
        </aside>
        <div className="space-y-20">
          <Reveal><p className="t-label text-muted">Problem</p><p className="t-h3 mt-3">{p.problem}</p></Reveal>
          <Reveal><p className="t-label text-muted">Solution</p><p className="t-h3 mt-3">{p.solution}</p></Reveal>
          <Reveal>
            <p className="t-label text-muted">Result</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {p.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-line bg-surface p-6">
                  <p className="font-display text-5xl">{m.value}</p>
                  <p className="t-label mt-2 text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          {p.owner === "both" && p.contributions && (
            <Reveal>
              <p className="t-label text-muted">Who did what</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(["sri", "harish"] as const).map((k) => (
                  <div key={k} className="rounded-2xl border border-line bg-surface p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        aria-hidden
                        className="grid h-10 w-10 place-items-center rounded-full font-display font-semibold"
                        style={{ background: `var(--${k})`, color: "var(--ink)" }}
                      >
                        {developers[k].short[0]}
                      </span>
                      <p className="font-medium">{developers[k].short}</p>
                    </div>
                    <p className="text-muted">{p.contributions![k]}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group mt-16 block border-t border-line px-6 py-32 text-center md:px-12">
        <p className="t-label text-muted">Next project</p>
        <p className="t-hero mt-4 transition-transform duration-500 group-hover:translate-x-4">{next.title} →</p>
      </Link>
    </main>
  );
}
