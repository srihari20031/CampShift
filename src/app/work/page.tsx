import type { Metadata } from "next";
import WorkGrid from "@/components/work/WorkGrid";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-6 pb-32 pt-40 md:px-12">
      <p className="t-label text-muted">Selected work</p>
      <h1 className="t-hero mb-16">Work.</h1>
      <WorkGrid />
    </main>
  );
}
