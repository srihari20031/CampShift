import Hero from "@/components/home/Hero";
import DuoCards from "@/components/home/DuoCards";
import WorkTracks from "@/components/home/WorkTracks";
import Band from "@/components/home/Band";
import { Services, Process, Results, Testimonials, StackGrid, CtaBand } from "@/components/home/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Band />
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
