import Hero from "@/components/home/Hero";
import DuoCards from "@/components/home/DuoCards";
import Assemble from "@/components/home/Assemble";
import WorkTracks from "@/components/home/WorkTracks";
import Band from "@/components/home/Band";
import { Services, Process, Results, Testimonials, StackGrid, CtaBand } from "@/components/home/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Band />
      <DuoCards />
      <Assemble />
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
