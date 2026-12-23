"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { developers, site } from "@/content/site";
import { projects } from "@/content/projects";
import ProjectCover from "@/components/work/ProjectCover";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <motion.span className="block" initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 1, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

function Chip({ who, color, delay }: { who: keyof typeof developers; color: string; delay: number }) {
  const d = developers[who];
  return (
    <motion.span
      initial={{ scale: 0, rotate: -20 }}
      animate={{ scale: 1, rotate: who === "sri" ? -6 : 6 }}
      whileHover={{ rotate: 0, scale: 1.08 }}
      transition={{ type: "spring", delay, stiffness: 220, damping: 16 }}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-4 align-middle font-sans text-sm tracking-normal"
    >
      {/* TODO: swap the initial for a photo */}
      <span className="grid h-8 w-8 place-items-center rounded-full font-display font-bold" style={{ background: color, color: "var(--ink)" }}>
        {d.short[0]}
      </span>
      {d.short}
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const reel = [...projects, ...projects.slice(0, 4)];

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[80%]" style={{ background: "radial-gradient(60% 55% at 18% 0%, color-mix(in srgb, var(--sri) 22%, transparent), transparent), radial-gradient(55% 55% at 85% 10%, color-mix(in srgb, var(--harish) 22%, transparent), transparent)" }} />

      <div className="mx-auto max-w-6xl px-5 text-center">
        <span className="t-label inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: "var(--sri)" }} />
          Booking projects for 2027
        </span>

        <h1 className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]">
          <Line delay={0.1}>Two developers</Line>
          <Line delay={0.2}>
            one{" "}
            <span className="relative inline-block font-serif text-[1.12em] font-normal normal-case italic tracking-tight" style={{ color: "var(--sri)" }}>
              obsessed
              <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.22em] w-full">
                <motion.path d="M4 18C70 4 190 2 296 12" fill="none" stroke="var(--harish)" strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.1, duration: 0.9, ease }} />
              </svg>
            </span>
          </Line>
          <Line delay={0.3}>studio</Line>
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Chip who="sri" color="var(--sri)" delay={0.9} />
          <span className="font-serif text-2xl italic text-muted">&amp;</span>
          <Chip who="harish" color="var(--harish)" delay={1} />
        </div>
        <p className="t-body mx-auto mt-6 max-w-xl text-muted">
          We design and build fast, memorable web products. Solo craft, shared standards. {site.replyPromise}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="group flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-semibold text-[color:var(--on-sri)]" style={{ background: "var(--sri)" }}>
            {site.ctaPrimary}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-text transition-transform duration-500 group-hover:rotate-45">↗</span>
          </Link>
          <Link href="/work" className="flex items-center rounded-full border border-line px-7 py-4 font-medium transition-colors hover:bg-surface-2">
            {site.ctaSecondary}
          </Link>
        </div>
      </div>

      {/* Work reel: tilted covers that slide as you scroll */}
      <div className="mt-20 -rotate-3 pb-20">
        <motion.div style={{ x }} className="flex w-max gap-4 px-4">
          {reel.map((p, i) => (
            <Link key={i} href={`/work/${p.slug}`} data-cursor="View" tabIndex={i >= projects.length ? -1 : 0} className={`group relative h-52 w-72 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface md:h-72 md:w-[26rem] ${i % 2 ? "translate-y-6" : ""}`}>
              <ProjectCover title={p.title} owner={p.owner} slug={`${p.slug}-${i}`} />
              <span className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                <span className="font-display text-xl font-semibold">{p.title}</span>
                <span className="t-label text-muted">{p.year}</span>
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
