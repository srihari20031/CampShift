import type { Owner } from "@/content/projects";

// Generated cover art until real screenshots exist: giant outlined initial, grid, orbit rings.
export default function ProjectCover({ title, owner, slug }: { title: string; owner: Owner; slug: string }) {
  const seed = [...slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const r1 = 30 + (seed % 25);
  const cx = 55 + (seed % 30);
  const bg = owner === "sri" ? "var(--sri)" : owner === "harish" ? "var(--harish)" : "var(--together)";
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-25 transition-opacity duration-700 group-hover:opacity-50" style={{ background: bg }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`g-${slug}`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M8 0H0V8" fill="none" stroke="currentColor" strokeWidth="0.15" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#g-${slug})`} className="text-text/20" />
        <circle cx={cx} cy="40" r={r1} fill="none" stroke="currentColor" strokeWidth="0.3" className="text-text/40 origin-center transition-transform duration-1000 group-hover:scale-110" />
        <circle cx={cx} cy="40" r={r1 * 0.6} fill="none" stroke="currentColor" strokeWidth="0.3" className="text-text/30" />
        <text x="96" y="92" textAnchor="end" fontSize="64" fontWeight="700" fill="none" stroke="currentColor" strokeWidth="0.35" className="font-display text-text/50">
          {title[0]}
        </text>
      </svg>
    </div>
  );
}
