"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/content/site";
import ThemeToggle from "@/components/ui/ThemeToggle";

// Sliding pill behind the hovered (or current) link. usePathname needs Suspense under cacheComponents.
function Links() {
  const path = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ?? path;
  return (
    <div className="flex" onMouseLeave={() => setHover(null)}>
      {nav.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          onMouseEnter={() => setHover(n.href)}
          aria-current={path === n.href ? "page" : undefined}
          className="relative px-3.5 py-1.5 text-[13px]"
        >
          {active === n.href && (
            <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-surface-2" transition={{ type: "spring", stiffness: 450, damping: 36 }} />
          )}
          <span className="relative">{n.label}</span>
        </Link>
      ))}
    </div>
  );
}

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
      animate={{ y: hidden ? "-150%" : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 flex flex-col items-center px-3"
    >
      <div className="flex h-13 w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-line bg-ink/75 py-1.5 pl-5 pr-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <Link href="/" className="shrink-0 font-display text-base font-semibold tracking-tight">
          Camp<span style={{ color: "var(--sri)" }}>Shift</span>
          <span style={{ color: "var(--harish)" }}>.</span>
        </Link>
        <nav aria-label="Primary" className="hidden whitespace-nowrap md:block">
          <Suspense fallback={null}>
            <Links />
          </Suspense>
        </nav>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-sm md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
          <Link
            href="/contact"
            className="hidden h-9 items-center rounded-full px-4 text-[13px] font-semibold text-[color:var(--on-sri)] sm:flex"
            style={{ background: "var(--sri)" }}
          >
            Let&apos;s talk
          </Link>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 flex w-full flex-col rounded-3xl border border-line bg-ink p-6 md:hidden"
          >
            {[...nav].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="t-h3 py-2">
                {n.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
