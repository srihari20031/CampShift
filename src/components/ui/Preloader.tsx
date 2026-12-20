"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("preloaded") || reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(false);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done();
    };
    const done = () => {
      sessionStorage.setItem("preloaded", "1");
      setShow(false);
    };
    raf = requestAnimationFrame(tick);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && done();
    window.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          role="status"
          aria-label="Loading"
          onClick={() => { sessionStorage.setItem("preloaded", "1"); setShow(false); }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col justify-between bg-ink p-8 md:p-12"
        >
          <p className="t-label text-muted">CampShift / Loading</p>
          <div className="flex items-end justify-between">
            <p className="t-hero">
              <span style={{ color: "var(--sri)" }}>Camp</span>
              <span style={{ color: "var(--harish)" }}>Shift</span>
            </p>
            <p className="font-display text-6xl tabular-nums md:text-8xl">{n}</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 origin-left" style={{ transform: `scaleX(${n / 100})`, background: "var(--together)" }} />
          <p className="t-label absolute right-8 top-8 text-muted md:right-12 md:top-12">Click to skip</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
