"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { developers } from "@/content/site";

const list = [
  { d: developers.sri, href: "/team/sri-hari", color: "var(--sri)", on: "var(--on-sri)" },
  { d: developers.harish, href: "/team/harish", color: "var(--harish)", on: "var(--on-harish)" },
];

export default function DuoCards() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-32 md:px-12">
      <p className="t-label text-muted">Meet the duo</p>
      <h2 className="t-h2 mt-4 max-w-3xl">Two people. Two crafts. One bar for quality.</h2>
      <div className="mt-16 flex flex-col gap-4 md:h-[34rem] md:flex-row">
        {list.map(({ d, href, color, on }, i) => (
          <motion.div
            key={d.id}
            onHoverStart={() => setHover(i)}
            onHoverEnd={() => setHover(null)}
            animate={{ flexGrow: hover === i ? 1.6 : 1, opacity: hover !== null && hover !== i ? 0.5 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 overflow-hidden rounded-3xl border border-line bg-surface"
          >
            <div aria-hidden className="absolute inset-0 opacity-20" style={{ background: color }} />
            <Link href={href} className="relative flex h-full min-h-[24rem] flex-col justify-between p-8">
              <div
                aria-hidden
                className="grid h-20 w-20 place-items-center rounded-full font-display text-2xl font-semibold"
                style={{ background: color, color: on }}
              >
                {d.short[0]}
              </div>
              {/* TODO: replace the initial avatar with a real photo via next/image */}
              <div>
                <p className="t-label" style={{ color }}>
                  {d.role}
                </p>
                <h3 className="t-h2 mt-2">{d.name}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {d.skills.map((s) => (
                    <li key={s} className="t-label rounded-full border border-line px-3 py-1 text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm underline underline-offset-4">See {d.short}&apos;s page →</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
