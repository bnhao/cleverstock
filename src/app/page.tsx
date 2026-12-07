import { CaseStudy } from "@/components/CaseStudy";
import { DemoForm } from "@/components/DemoForm";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { Problem } from "@/components/Problem";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrustStrip } from "@/components/TrustStrip";

/**
 * The page is just an ordered list of sections, matching the plan doc.
 * Reordering the page = reordering these lines.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <HowItWorks />
        <Features />
        <CaseStudy />
        <Pricing />
        <Faq />
        <DemoForm />
      </main>
      <SiteFooter />
    </>
  );
}
