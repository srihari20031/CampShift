import Link from "next/link";
import { byOwner } from "@/content/projects";
import { developers } from "@/content/site";
import ProjectCard from "@/components/work/ProjectCard";
import Reveal from "@/components/ui/Reveal";

function Head({ label, title, intro, color }: { label: string; title: string; intro: string; color: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="t-label" style={{ color }}>{label}</p>
        <h2 className="t-h2 mt-3">{title}</h2>
      </div>
      <p className="t-body max-w-md text-muted">{intro}</p>
    </div>
  );
}

export default function WorkTracks() {
  return (
    <section className="mx-auto max-w-[1440px] space-y-28 px-6 py-24 md:px-12">
      <Reveal>
        <Head label="Track 01" title="Sri Hari's Projects" intro={developers.sri.bio} color="var(--sri)" />
        <div className="grid gap-4 md:grid-cols-5">
          {byOwner("sri").map((p, i) => <ProjectCard key={p.slug} p={p} big={i === 0} className={i === 0 ? "md:col-span-3 md:row-span-2" : "md:col-span-2"} />)}
        </div>
      </Reveal>
      <Reveal>
        <Head label="Track 02" title="Harish's Projects" intro={developers.harish.bio} color="var(--harish)" />
        <div className="grid gap-4 md:grid-cols-5">
          {byOwner("harish").map((p, i) => <ProjectCard key={p.slug} p={p} big={i === 0} className={i === 0 ? "md:col-span-3 md:row-span-2 md:order-2" : "md:col-span-2 md:order-1"} />)}
        </div>
      </Reveal>
      <Reveal>
        <Head
          label="Track 03 / Flagship"
          title="Built Together."
          intro="The work where both of us are in the room: one product, two sets of hands, and a clear record of who did what."
          color="var(--text)"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {byOwner("both").map((p) => <ProjectCard key={p.slug} p={p} big />)}
        </div>
        <Link href="/work" className="mt-8 inline-block underline underline-offset-4">View all work →</Link>
      </Reveal>
    </section>
  );
}
