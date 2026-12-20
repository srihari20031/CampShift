"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { projects, type Owner } from "@/content/projects";
import ProjectCard from "./ProjectCard";

const tabs: { id: "all" | Owner; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sri", label: "Sri Hari" },
  { id: "harish", label: "Harish" },
  { id: "both", label: "Together" },
];

export default function WorkGrid() {
  const [f, setF] = useState<"all" | Owner>("all");
  const list = f === "all" ? projects : projects.filter((p) => p.owner === f);
  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={f === t.id}
            onClick={() => setF(t.id)}
            className="relative rounded-full border border-line px-5 py-2.5 text-sm"
          >
            {f === t.id && (
              <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-text" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className={`relative ${f === t.id ? "text-ink" : "text-muted"}`}>{t.label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </motion.div>
    </LayoutGroup>
  );
}
