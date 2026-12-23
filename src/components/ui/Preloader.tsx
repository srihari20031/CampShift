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
      const p = Math.min((t - start) / 800, 1);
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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
        >
          <p className="text-lg font-semibold tracking-tight">CampShift</p>
          <div className="mt-4 h-px w-40 bg-line">
            <div className="h-px origin-left bg-text" style={{ transform: `scaleX(${n / 100})` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
