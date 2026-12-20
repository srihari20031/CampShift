"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { site } from "@/content/site";

const words = ["Two", "developers.", "One", "studio."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 });
  const sy = useSpring(my, { stiffness: 40, damping: 20 });
  const x1 = useTransform(sx, [0, 1], ["-12%", "12%"]);
  const y1 = useTransform(sy, [0, 1], ["-10%", "10%"]);
  const x2 = useTransform(sx, [0, 1], ["12%", "-12%"]);
  const y2 = useTransform(sy, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      className="relative flex min-h-[100svh] items-end overflow-hidden px-6 pb-20 pt-32 md:px-12"
    >
      {/* CSS gradient mesh: GPU-friendly, reacts to the mouse, works on low-power devices */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-1/4 top-0 h-[70vmax] w-[70vmax] rounded-full opacity-60 blur-[100px]"
          style={{ background: "var(--sri)", x: x1, y: y1, animation: "drift 14s ease-in-out infinite" }}
        />
        <motion.div
          className="absolute -right-1/4 bottom-0 h-[60vmax] w-[60vmax] rounded-full opacity-55 blur-[100px]"
          style={{ background: "var(--harish)", x: x2, y: y2, animation: "drift 18s ease-in-out infinite reverse" }}
        />
        <div className="absolute inset-0 bg-ink/40" />
      </div>

      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="t-label inline-flex items-center gap-2 rounded-full border border-line bg-ink/50 px-4 py-2 backdrop-blur">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "var(--sri)" }} /><span className="relative h-2 w-2 rounded-full" style={{ background: "var(--sri)" }} /></span>
            Booking projects for 2026
          </span>
          <span className="t-label text-muted">{site.name} / Studio / Est. 2025</span>
        </div>
        <h1 className="t-hero" aria-label="Two developers. One studio.">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] -mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                aria-hidden
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                style={{ color: i === 2 ? "var(--sri)" : i === 3 ? "var(--harish)" : undefined }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="t-body max-w-lg text-muted">
            Sri Hari Narayan V and Harish Suriya S design and build fast, memorable web products. Solo craft,
            shared standards. {site.replyPromise}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full px-7 py-4 font-medium text-[color:var(--on-sri)] transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--sri)" }}
            >
              {site.ctaPrimary}
            </Link>
            <Link
              href="/work"
              className="rounded-full border border-line px-7 py-4 font-medium transition-colors hover:bg-surface-2"
            >
              {site.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
