import { hero } from "@/content/site";
import { PhoneMockup } from "./PhoneMockup";

/**
 * Server Component: no "use client", so this renders to HTML at build time
 * and ships zero JavaScript. Links are plain <a> tags; nothing here needs
 * the browser to run code.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
        <div>
          <p className="mb-4 inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">
            {hero.eyebrow}
          </p>
          {/* The page's only <h1>: screen readers and Google treat it as the title. */}
          <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted text-pretty">{hero.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-full bg-brand px-6 py-3 font-medium text-white shadow-sm hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-full border border-stone-300 bg-white px-6 py-3 font-medium hover:border-ink"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <PhoneMockup />
      </div>
    </section>
  );
}
