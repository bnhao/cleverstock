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

export const brand = {
  name: "CleverStock",
  // TODO(Mark): replace once you buy the domain.
  contactEmail: "hello@cleverstock.example",
  city: "Edmonton",
} as const;

export const nav = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  eyebrow: "Inventory for dessert, banh mi and boba shops",
  headline: "Never run out mid-shift again.",
  subheadline:
    "Simple inventory that works with Clover and runs on your staff's phones. Built inside a real Edmonton kitchen.",
  primaryCta: { label: "Book a 20-minute demo", href: "#demo" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
} as const;

export const trust = {
  lead: "Running every day at",
  client: "Chè Bông Dessert & Snacks",
  logo: { src: "/chebong-logo.png", alt: "Chè Bông Dessert & Snacks logo", width: 2048, height: 799 },
  badges: ["Works with Clover", "Installs on iPhone and Android", "No new hardware"],
} as const;

export const problem = {
  heading: "Sound familiar?",
  cards: [
    {
      quote: "We ran out of coconut milk in the middle of the lunch rush.",
      answer: "CleverStock warns your staff before an ingredient runs low, not after.",
    },
    {
      quote: "I know we throw food away. I just don't know how much.",
      answer: "Every discard is logged with a reason, so waste shows up in dollars.",
    },
    {
      quote: "Counting stock takes forever, so nobody does it.",
      answer: "A five-minute count at close, with mismatches highlighted in red.",
    },
  ],
} as const;

export const howItWorks = {
  heading: "Three habits. Five minutes a day.",
  sub: "CleverStock follows the rhythm your shop already has.",
  steps: [
    {
      title: "Restock in seconds",
      body: "When a delivery arrives, staff pick the item, type the quantity, and the expiry date fills itself in. Oldest stock gets used first.",
    },
    {
      title: "Count at close",
      body: "Closing staff count a few key items. Anything that doesn't match the system turns red, so you catch spills and shrinkage the same night.",
    },
    {
      title: "Get your shopping list",
      body: "CleverStock compares what you have with how fast you use it and writes tomorrow's grocery list for you.",
    },
  ],
} as const;

export const features = {
  heading: "Everything a small kitchen needs. Nothing it doesn't.",
  groups: [
    {
      audience: "For your staff",
      items: [
        { title: "Low-stock and expiry alerts", body: "A banner on the home screen shows what's running low and what expires in the next 48 hours." },
        { title: "First in, first out", body: "Each delivery is tracked as its own batch with an expiry date, so older stock is used first." },
        { title: "Waste in one tap", body: "Log spoiled or dropped items with a reason code. Stock updates instantly." },
      ],
    },
    {
      audience: "For you, the owner",
      items: [
        { title: "Clover sales deduct ingredients", body: "Map each menu item to its recipe once. Daily sales then subtract the ingredients they used." },
        { title: "Snap your end-of-day report", body: "Take a photo of the Clover end-of-day report and AI reads the sales counts for you." },
        { title: "Food cost you can trust", body: "Inventory value, waste losses and count variances in one dashboard, with CSV export for your bookkeeper." },
      ],
    },
  ],
} as const;

export const caseStudy = {
  eyebrow: "Case study",
  heading: "Built behind the counter at Chè Bông",
  body: [
    "Chè Bông is a Vietnamese dessert and banh mi shop in Edmonton. Their kitchen runs on dozens of perishable ingredients, from coconut milk and jellies to tapioca and fruit purees, many with short shelf lives.",
    "CleverStock was designed with their staff, on their phones, during real shifts. Every screen had to work for someone holding a ladle in the other hand.",
  ],
  uses: [
    "Daily restock and FIFO batch tracking",
    "Nightly cycle counts at close",
    "Clover sales mapped to recipes",
    "Auto-generated grocery lists",
  ],
  // TODO(Mark): paste the owner's real words and name here. While this is
  // null the quote block is hidden, so the page never shows a made-up quote.
  quote: null as null | { text: string; name: string; role: string },
  // TODO(Mark): add 2 or 3 real numbers pulled from Che Bong's data, e.g.
  // { value: "40+", label: "ingredients tracked" }. Hidden while empty.
  stats: [] as { value: string; label: string }[],
};

export const pricing = {
  heading: "Simple pricing, per store",
  sub: "Prices in CAD. No contracts. Cancel any time.",
  // TODO(Mark): these are starting points inside the $49 to $99 range you chose.
  plans: [
    {
      name: "Essentials",
      price: "$49",
      period: "per store / month",
      blurb: "Everything your staff need every shift.",
      features: ["Restock, waste and cycle counts", "Low-stock and expiry alerts", "Auto grocery list", "Unlimited staff accounts"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$99",
      period: "per store / month",
      blurb: "For owners who want food cost under control.",
      features: ["Everything in Essentials", "Clover recipe deduction", "AI end-of-day report scan", "Reports and CSV export"],
      highlighted: true,
    },
  ],
  founding: {
    title: "Founding shop offer",
    body: "The first 10 Edmonton shops get setup done for them at no cost: we enter your ingredients, map your Clover menu and train your staff in person.",
  },
} as const;

export const faq = {
  heading: "Questions owners ask",
  items: [
    { q: "Do I need new hardware?", a: "No. CleverStock runs in the browser and installs to the home screen of the phones or tablets you already have." },
    { q: "Does it work without Clover?", a: "Yes. Restock, waste, counts and alerts work with any POS. Clover lets sales deduct ingredients automatically." },
    { q: "How long does setup take?", a: "Most of it is entering your ingredients and recipes. With the founding shop offer we do that for you, usually in one visit." },
    { q: "Who can see my data?", a: "Only people you invite to your store. Your stock and sales data is never shared with other shops." },
    { q: "Is my staff going to use it?", a: "It was designed with non-technical staff during real shifts. Most daily tasks take three taps." },
  ],
} as const;

export const demo = {
  heading: "See it with your own menu",
  sub: "Book a 20-minute demo. We'll show you CleverStock set up for a shop like yours, and answer every question.",
  posOptions: ["Clover", "Square", "Toast", "Other", "No POS yet"],
  successTitle: "Thanks, we got it.",
  successBody: "We'll reach out within one business day to pick a time.",
} as const;
