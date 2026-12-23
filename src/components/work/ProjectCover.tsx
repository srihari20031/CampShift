import type { Owner } from "@/content/projects";

// Stand-in until real screenshots exist: a quiet product-window mock, varied per project.
export default function ProjectCover({ owner, slug }: { title: string; owner: Owner; slug: string }) {
  const seed = [...slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const tint = owner === "harish" ? "var(--harish)" : "var(--sri)";
  const fill = owner === "both" ? "var(--together)" : tint;
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07]" style={{ background: fill }} />
      <div className="absolute left-[12%] right-[-6%] top-[14%] h-[72%] overflow-hidden rounded-xl border border-line bg-ink transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="flex gap-1.5 border-b border-line px-3 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-line" />)}
        </div>
        <div className="flex gap-3 p-3">
          <div className="w-1/5 space-y-2">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-2 rounded bg-surface-2" />)}
          </div>
          <div className="flex-1 space-y-3">
            <div className="h-3 w-1/3 rounded bg-surface-2" />
            <div className="flex h-20 items-end gap-1.5 rounded-lg border border-line p-2">
              {Array.from({ length: 14 }, (_, i) => (
                <div key={i} className="flex-1 rounded-sm opacity-60" style={{ height: `${25 + ((seed * (i + 3)) % 70)}%`, background: tint }} />
              ))}
            </div>
            {[0, 1, 2].map((i) => <div key={i} className="h-2 rounded bg-surface-2" style={{ width: `${90 - ((seed + i * 17) % 35)}%` }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
