"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { developers, nav, site } from "@/content/site";

function LocalTime({ tz, name }: { tz: string; name: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <p className="t-label text-muted">
      {name} <span className="text-text">{t}</span>
    </p>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 md:grid-cols-3 md:px-12">
        <div>
          <p className="t-h3">{site.name}</p>
          <p className="t-body mt-3 max-w-xs text-muted">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block underline underline-offset-4">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-muted transition-colors hover:text-text">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3">
          <LocalTime tz={developers.sri.timezone} name="Sri Hari" />
          <LocalTime tz={developers.harish.timezone} name="Harish" />
          <button
            className="mt-6 w-fit text-sm underline underline-offset-4"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top ↑
          </button>
        </div>
      </div>
      <p aria-hidden className="select-none overflow-hidden whitespace-nowrap text-center font-display text-[17vw] font-bold uppercase leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--muted)]">CampShift</p>
      <p className="border-t border-line py-6 text-center text-xs text-muted">
        © 2025 {site.name}
      </p>
    </footer>
  );
}
