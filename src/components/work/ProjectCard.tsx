"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { ownerName } from "@/content/projects";

const accent = (o: Project["owner"]) =>
  o === "sri" ? "var(--sri)" : o === "harish" ? "var(--harish)" : "var(--together)";

export default function ProjectCard({ p, big = false }: { p: Project; big?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, mx: 0, my: 0, on: false });

  return (
    <motion.div layout transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1000 }}>
      <Link
        ref={ref}
        href={`/work/${p.slug}`}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          setTilt({ x: (py - 0.5) * -8, y: (px - 0.5) * 8, mx: e.clientX - r.left, my: e.clientY - r.top, on: true });
        }}
        onMouseLeave={() => setTilt((t) => ({ ...t, x: 0, y: 0, on: false }))}
        className={`group relative block overflow-hidden rounded-3xl border border-line bg-surface transition-transform duration-300 ease-out ${big ? "min-h-[26rem]" : "min-h-[20rem]"}`}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-60"
          style={{ background: accent(p.owner) }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
        <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-7">
          <div className="flex items-center justify-between">
            <span className="t-label text-muted">{p.year}</span>
            {p.owner === "both" && (
              <span
                className="t-label rounded-full px-3 py-1 text-[color:var(--on-sri)]"
                style={{ background: "var(--together)" }}
              >
                Collab
              </span>
            )}
          </div>
          <div>
            <h3 className={big ? "t-h2" : "t-h3"}>{p.title}</h3>
            <p className="t-body mt-3 max-w-md text-muted">{p.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="t-label rounded-full border border-line px-3 py-1 text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-text text-xs font-medium text-ink transition-opacity duration-200"
          style={{ left: tilt.mx, top: tilt.my, opacity: tilt.on ? 1 : 0 }}
        >
          View
        </span>
        <span className="sr-only">By {ownerName(p.owner)}</span>
      </Link>
    </motion.div>
  );
}
