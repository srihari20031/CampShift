export default function Marquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label="Technologies we use">
      <div className="marquee flex w-max gap-12 font-display text-2xl text-muted">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
