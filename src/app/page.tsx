import { Hero } from "@/components/Hero";

/**
 * The page is just an ordered list of sections, like the plan doc.
 * Each section is its own component so you can build, review and reorder
 * them one at a time. Uncomment each line as you build that section.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      {/* <TrustStrip />    Phase 1: "Running daily at Chè Bông" + Works with Clover */}
      {/* <Problem />       Phase 1: three pain cards */}
      {/* <HowItWorks />    Phase 1: id="how-it-works", three steps with screenshots */}
      {/* <Features />      Phase 1: staff vs owner feature tiles */}
      {/* <CaseStudy />     Phase 1: Chè Bông quote, photo, real numbers */}
      {/* <Pricing />       Phase 1: per-store monthly + founding-shop deal */}
      {/* <DemoForm />      Phase 1: id="demo", Server Action -> leads table */}
    </main>
  );
}
