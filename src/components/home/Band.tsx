import { stack } from "@/content/site";

export default function Band() {
  return (
    <section aria-label="Technologies we use" className="overflow-hidden border-b border-line py-7 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className="marquee flex w-max gap-16 whitespace-nowrap text-sm font-medium text-muted">
        {[...stack, ...stack].map(([name], i) => (
          <span key={i} aria-hidden={i >= stack.length}>{name}</span>
        ))}
      </div>
    </section>
  );
}
