"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { ownerName } from "@/content/projects";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ p, big = false, className = "" }: { p: Project; big?: boolean; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <motion.div layout transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1000 }} className={className}>
      <Link
        ref={ref}
        href={`/work/${p.slug}`}
        data-cursor="View"
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -6, y: ((e.clientX - r.left) / r.width - 0.5) * 6 });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className={`group relative block h-full overflow-hidden rounded-3xl border border-line bg-surface transition-transform duration-300 ease-out ${big ? "min-h-[28rem]" : "min-h-[22rem]"}`}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <ProjectCover title={p.title} owner={p.owner} slug={p.slug} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-7">
          <div className="flex items-center justify-between">
            <span className="t-label rounded-full border border-line bg-ink/60 px-3 py-1 backdrop-blur">
              {ownerName(p.owner)} · {p.year}
            </span>
            {p.owner === "both" && (
              <span className="t-label rounded-full px-3 py-1 text-[color:var(--on-sri)]" style={{ background: "var(--together)" }}>
                Collab
              </span>
            )}
          </div>
          <div>
            <h3 className={big ? "t-h2" : "t-h3"}>{p.title}</h3>
            <p className="t-body mt-3 max-w-md text-muted">{p.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="t-label rounded-full border border-line bg-ink/40 px-3 py-1 text-muted backdrop-blur">{s}</li>
              ))}
            </ul>
            <p className="mt-5 translate-y-2 text-sm opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              Open case study →
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
