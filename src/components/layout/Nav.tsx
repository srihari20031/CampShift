"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { nav, site } from "@/content/site";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last.current && y > 120 && !open);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="shrink-0 font-display text-lg font-semibold tracking-tight">
          Camp<span style={{ color: "var(--sri)" }}>Shift</span>
          <span style={{ color: "var(--harish)" }}>.</span>
        </Link>
        <nav aria-label="Primary" className="hidden gap-6 whitespace-nowrap xl:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="group relative text-sm text-muted transition-colors hover:text-text"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-text transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
          <Link
            href="/contact"
            className="hidden rounded-full px-5 py-2.5 text-sm font-medium text-[color:var(--on-sri)] sm:block"
            style={{ background: "var(--sri)" }}
          >
            Let&apos;s talk
          </Link>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-2 border-t border-line bg-ink px-6 py-8 xl:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="t-h2 py-1">{n.label}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 w-fit rounded-full px-6 py-3 font-medium text-[color:var(--on-sri)]" style={{ background: "var(--sri)" }}>
            Let&apos;s talk
          </Link>
        </nav>
      )}
      <span className="sr-only">{site.name}</span>
    </motion.header>
  );
}
