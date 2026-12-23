"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { process, results, services, site, stack, testimonials } from "@/content/site";
import CountUp from "@/components/ui/CountUp";

export function Services() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="t-label text-muted">Services</p>
      <h2 className="t-h2 mt-3">What we do</h2>
      <div className="mt-12 grid border-l border-t border-line md:grid-cols-2">
        {services.map((s, i) => (
          <div key={s.title} className="border-b border-r border-line p-8 transition-colors hover:bg-surface">
            <span className="t-label text-muted">0{i + 1}</span>
            <h3 className="t-h3 mt-8">{s.title}</h3>
            <p className="t-body mt-2 max-w-sm text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  return (
    <section ref={ref} className="relative h-[300vh]" aria-label="Our process">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12">
          <p className="t-label text-muted">Process</p>
          <h2 className="t-h2 mt-4">Discover. Design. Build. Launch.</h2>
        </div>
        <motion.div style={{ x }} className="mt-14 flex gap-6 pl-6 md:pl-12">
          {process.map((p) => (
            <div key={p.step} className="w-[78vw] shrink-0 rounded-2xl border border-line bg-surface p-10 md:w-[42vw]">
              <p className="font-display text-4xl" style={{ color: "var(--sri)" }}>{p.step}</p>
              <h3 className="t-h3 mt-10">{p.title}</h3>
              <p className="t-body mt-3 text-muted">{p.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px px-6 py-24 md:grid-cols-4 md:px-12">
        {results.map((r) => (
          <div key={r.label} className="p-4">
            <p className="font-display text-6xl tracking-tight md:text-7xl">
              <CountUp to={r.value} suffix={r.suffix} />
            </p>
            <p className="t-label mt-3 text-muted">{r.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <p className="t-label text-muted">Kind words</p>
        <h2 className="t-h2 mt-4">What clients say.</h2>
      </div>
      <div ref={ref} className="mt-14 overflow-hidden px-6 md:px-12">
        <motion.div drag="x" dragConstraints={ref} className="flex w-max cursor-grab gap-4 active:cursor-grabbing">
          {testimonials.map((t, i) => (
            <figure key={i} className="w-[80vw] select-none rounded-2xl border border-line bg-surface p-10 md:w-[34rem]">
              <blockquote className="t-h3">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="t-label mt-8 text-muted">{t.who}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
      <p className="mx-auto mt-6 max-w-[1440px] px-6 text-xs text-muted md:px-12">Drag to browse.</p>
    </section>
  );
}

export function StackGrid() {
  const [tip, setTip] = useState<string | null>(null);
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-12">
      <p className="t-label text-muted">Tech stack</p>
      <h2 className="t-h2 mt-4 max-w-3xl">Tools we trust.</h2>
      <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {stack.map(([name, desc]) => (
          <button
            key={name}
            onMouseEnter={() => setTip(desc)}
            onMouseLeave={() => setTip(null)}
            onFocus={() => setTip(desc)}
            onBlur={() => setTip(null)}
            className="rounded-2xl border border-line bg-surface p-6 text-left font-display text-lg transition-all hover:-translate-y-1 hover:bg-surface-2"
          >
            {name}
          </button>
        ))}
      </div>
      <p className="mt-6 h-6 text-muted" aria-live="polite">{tip ?? "Hover a tool to see why we use it."}</p>
    </section>
  );
}

export function CtaBand() {
  const [copied, setCopied] = useState(false);
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-2xl border border-line bg-surface p-10 md:p-16">
        <h2 className="t-h2 max-w-2xl">Have a project in mind?</h2>
        <p className="t-body mt-4 text-muted">{site.replyPromise}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-lg bg-text px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-85">{site.ctaPrimary}</Link>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(site.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="rounded-lg border border-line px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            {copied ? "Copied ✓" : `Copy ${site.email}`}
          </button>
        </div>
      </div>
    </section>
  );
}
