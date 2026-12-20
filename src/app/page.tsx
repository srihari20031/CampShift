import Hero from "@/components/home/Hero";
import DuoCards from "@/components/home/DuoCards";
import WorkTracks from "@/components/home/WorkTracks";
import Marquee from "@/components/ui/Marquee";
import { Services, Process, Results, Testimonials, StackGrid, CtaBand } from "@/components/home/Sections";
import { stack } from "@/content/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee items={stack.map((s) => s[0])} />
      <DuoCards />
      <WorkTracks />
      <Services />
      <Process />
      <Results />
      <Testimonials />
      <StackGrid />
      <CtaBand />
    </main>
  );
}
