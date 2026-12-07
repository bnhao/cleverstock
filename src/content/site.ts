/**
 * All landing-page copy lives here, separate from the JSX.
 *
 * Why: words change far more often than layout. Keeping them in one plain
 * object is like keeping the menu on a chalkboard instead of carving it into
 * the wall: you (or a non-developer) can rewrite a headline without touching
 * any component. It also makes a future French or Vietnamese version easy.
 *
 * `as const` tells TypeScript these are fixed literal values, so a typo like
 * `hero.headlin` is a compile error, not a blank space on the live site.
 */
export const hero = {
  eyebrow: "Inventory for dessert, banh mi and boba shops",
  headline: "Never run out mid-shift again.",
  subheadline:
    "Simple inventory that works with Clover and runs on your staff's phones. Built inside a real Edmonton kitchen.",
  primaryCta: { label: "Book a 20-minute demo", href: "#demo" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  screenshot: {
    // TODO(Mark): export a real phone screenshot of /staff/dashboard from the
    // Che Bong IMS (use demo data, not live numbers) and save it here.
    src: "/screenshots/staff-dashboard.png",
    alt: "CleverStock staff dashboard showing low-stock and expiring-soon alerts",
    width: 390,
    height: 844,
  },
} as const;
