"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { ownerName } from "@/content/projects";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ p, big = false, className = "" }: { p: Project; big?: boolean; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.div layout transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={className}>
      <Link
        ref={ref}
        href={`/work/${p.slug}`}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        className={`group relative block h-full overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-muted/50 ${big ? "min-h-[28rem]" : "min-h-[22rem]"}`}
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
          </div>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 hidden rounded-full bg-text px-3.5 py-2 text-xs font-medium text-ink opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 [@media(pointer:fine)]:block"
          style={{ transform: `translate(${pos.x + 14}px, ${pos.y + 14}px)` }}
        >
          View project ↗
        </span>
      </Link>
    </motion.div>
  );
}
