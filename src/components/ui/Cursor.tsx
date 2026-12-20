"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "link" | "text">("idle");

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      const c = t?.closest<HTMLElement>("[data-cursor]");
      if (c) { setLabel(c.dataset.cursor ?? ""); setMode("text"); }
      else if (t?.closest("a, button, select, input, textarea, label")) { setLabel(""); setMode("link"); }
      else { setLabel(""); setMode("idle"); }
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const size = mode === "text" ? 88 : mode === "link" ? 64 : 36;
  return (
    <>
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-text mix-blend-difference" />
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] grid place-items-center rounded-full border border-text/60 text-[11px] font-medium uppercase tracking-wider mix-blend-difference"
        style={{
          width: size,
          height: size,
          background: mode === "text" ? "var(--text)" : "transparent",
          color: "var(--ink)",
          transition: "width .35s var(--ease), height .35s var(--ease), background .3s",
          opacity: 0.9,
        }}
      >
        {mode === "text" ? label : ""}
      </div>
    </>
  );
}
