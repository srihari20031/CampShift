const words = ["Product engineering", "Motion design", "Web apps", "3D & WebGL", "Built together"];

function Row({ reverse }: { reverse?: boolean }) {
  return (
    <div className="marquee flex w-max items-center gap-8 whitespace-nowrap" style={reverse ? { animationDirection: "reverse" } : undefined}>
      {[...words, ...words, ...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-8 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
          {w} <span aria-hidden>✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Band() {
  return (
    <section aria-label="What we do" className="relative h-44 overflow-hidden md:h-60">
      <div className="absolute -inset-x-8 top-1/2 -translate-y-1/2 rotate-3 border-y border-line bg-surface py-3 text-muted">
        <Row reverse />
      </div>
      <div className="absolute -inset-x-8 top-1/2 -translate-y-1/2 -rotate-3 py-3 text-[color:var(--on-sri)]" style={{ background: "var(--sri)" }}>
        <Row />
      </div>
    </section>
  );
}
