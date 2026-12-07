import { hero } from "@/content/site";

/**
 * EXERCISE (Phase 1, step 2): build the hero.
 *
 * This is a Server Component: there is no "use client" at the top, so React
 * renders it to HTML on the server (at build time, since nothing here is
 * dynamic) and ships ZERO JavaScript for it. Before you add anything, answer
 * for yourself: which part of a hero would ever need JavaScript in the
 * browser? (Hint: links are just <a> tags.)
 *
 * What to build, top to bottom on mobile, side by side on desktop (md:):
 *   1. A small eyebrow line            -> hero.eyebrow
 *   2. The headline as the page's ONE <h1> -> hero.headline
 *   3. The sub-headline paragraph      -> hero.subheadline
 *   4. Two links styled as buttons     -> hero.primaryCta, hero.secondaryCta
 *        primary = filled (bg-brand), secondary = outlined
 *   5. The phone screenshot            -> hero.screenshot, using next/image
 *
 * Rules a senior reviewer will check:
 *   - Exactly one <h1> on the page (screen readers and Google use it as the title).
 *   - Use <Link> from "next/link" or <a>, never a <button> with onClick, for navigation.
 *   - <Image> needs width, height and a real alt text; add `priority` because the
 *     hero image is the first thing on screen (Next.js then preloads it).
 *   - Mobile first: write the phone layout with plain classes, then add md: classes.
 *   - No copy typed in this file. Every word comes from `hero`.
 *
 * Delete this comment block when you're done.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      {/* TODO(Mark): replace this placeholder with steps 1 to 5 above. */}
      <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight">
        {hero.headline}
      </h1>
    </section>
  );
}
