"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { developers, site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (delay: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* faint engineering grid, fading out */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]" />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
        <motion.p {...up(0)} className="t-label text-muted">Independent studio · Available for new projects</motion.p>
        <motion.h1 {...up(0.08)} className="t-hero mt-6 max-w-4xl">
          Web products, designed and engineered with care.
        </motion.h1>
        <motion.p {...up(0.16)} className="t-body mt-6 max-w-xl text-muted">
          {site.name} is {developers.sri.name} and {developers.harish.name}. We take projects from first sketch to launch, on our own or as a team.
        </motion.p>
        <motion.div {...up(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/contact" className="rounded-lg bg-text px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-85">{site.ctaPrimary}</Link>
          <Link href="/work" className="rounded-lg border border-line bg-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2">{site.ctaSecondary}</Link>
          <span className="ml-1 text-sm text-muted">{site.replyPromise}</span>
        </motion.div>
      </div>
    </section>
  );
}
