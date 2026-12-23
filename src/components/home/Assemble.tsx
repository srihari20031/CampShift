"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

// Scattered interface pieces snap into one product as you scroll. Sri Hari's and Harish's parts carry their accents.
type Piece = {
  id: string;
  label: string;
  who: "sri" | "harish";
  box: [left: number, top: number, width: number, height: number]; // final place, % of the window
  from: [x: number, y: number, rotate: number]; // start offset: vw, vh, degrees
  body: "bars" | "lines" | "button" | "tiles";
};

const pieces: Piece[] = [
  { id: "nav", label: "Interface", who: "harish", box: [2, 3, 96, 12], from: [0, -55, -6], body: "lines" },
  { id: "side", label: "Data model", who: "sri", box: [2, 18, 20, 79], from: [-50, 10, -14], body: "lines" },
  { id: "chart", label: "API", who: "sri", box: [24, 18, 48, 48], from: [-25, 55, 10], body: "bars" },
  { id: "card", label: "Motion", who: "harish", box: [74, 18, 24, 48], from: [50, -20, 16], body: "tiles" },
  { id: "table", label: "Payments", who: "sri", box: [24, 69, 48, 28], from: [10, 60, -8], body: "lines" },
  { id: "cta", label: "Design system", who: "harish", box: [74, 69, 24, 28], from: [45, 45, 20], body: "button" },
];

function Body({ kind, color }: { kind: Piece["body"]; color: string }) {
  if (kind === "bars")
    return (
      <div className="flex h-full items-end gap-[3%]">
        {[35, 55, 42, 70, 58, 82, 66, 94].map((h, i) => (
          <div key={i} className="flex-1 rounded-sm opacity-70" style={{ height: `${h}%`, background: color }} />
        ))}
      </div>
    );
  if (kind === "tiles")
    return (
      <div className="grid h-full grid-rows-3 gap-2">
        {[0, 1, 2].map((i) => <div key={i} className="rounded-md bg-surface-2" />)}
      </div>
    );
  if (kind === "button")
    return <div className="mt-auto h-1/2 max-h-9 w-full rounded-md opacity-80" style={{ background: color }} />;
  return (
    <div className="space-y-2">
      {[90, 65, 78].map((w) => <div key={w} className="h-1.5 rounded bg-surface-2" style={{ width: `${w}%` }} />)}
    </div>
  );
}

function Block({ p, progress }: { p: Piece; progress: MotionValue<number> }) {
  const [left, top, width, height] = p.box;
  const [fx, fy, fr] = p.from;
  const x = useTransform(progress, [0, 1], [`${fx}vw`, "0vw"]);
  const y = useTransform(progress, [0, 1], [`${fy}vh`, "0vh"]);
  const rotate = useTransform(progress, [0, 1], [fr, 0]);
  const opacity = useTransform(progress, [0, 0.5], [0.25, 1]);
  const color = `var(--${p.who})`;
  return (
    <motion.div
      className="absolute flex flex-col gap-2 overflow-hidden rounded-lg border border-line bg-surface p-2 shadow-xl shadow-black/20 motion-reduce:!transform-none motion-reduce:!opacity-100 md:p-3"
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, x, y, rotate, opacity }}
    >
      <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
        <span className="truncate">{p.label}</span>
      </span>
      <div className="flex min-h-0 flex-1 flex-col">
        <Body kind={p.body} color={color} />
      </div>
    </motion.div>
  );
}

export default function Assemble() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const progress = useSpring(raw, { stiffness: 110, damping: 26 });
  const frame = useTransform(progress, [0.85, 1], [0, 1]);

  return (
    <section ref={ref} className="relative h-[260vh] motion-reduce:h-auto" aria-label="How our work comes together">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <p className="t-label text-muted">Built together</p>
        <h2 className="t-h2 mt-3 text-center">Separate strengths. One product.</h2>
        <div className="relative mt-10 aspect-[16/10] w-full max-w-4xl">
          <motion.div aria-hidden className="absolute inset-0 rounded-2xl border border-line motion-reduce:!opacity-100" style={{ opacity: frame }} />
          <div aria-hidden className="absolute inset-0">
            {pieces.map((p) => <Block key={p.id} p={p} progress={progress} />)}
          </div>
        </div>
        <div className="mt-8 flex gap-8 text-sm text-muted">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: "var(--sri)" }} />Sri Hari</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: "var(--harish)" }} />Harish</span>
        </div>
      </div>
    </section>
  );
}
