# CleverStock website

Marketing site for CleverStock, inventory for small food shops in Edmonton.
This is the "shop window". The product itself (the IMS) lives in a separate
repo and will move to `app.<domain>` later.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; check the route table it prints
```

## Your first exercise: the hero

1. Open `src/components/Hero.tsx` and read the comment block.
2. Build the hero using the copy in `src/content/site.ts`.
3. Add a real screenshot at `public/screenshots/staff-dashboard.png`.
4. Run `npm run build`. In the route table, `/` should be marked `○ (Static)`.
   That symbol means Next.js rendered the page to HTML once at build time.
   If it ever shows `ƒ (Dynamic)`, something made the page per-request; find out what.
5. Push your branch and ask for a review.

## Where things go

| Path | What lives there |
| --- | --- |
| `src/content/site.ts` | All page copy. Edit words here, not in components. |
| `src/components/` | One component per page section. |
| `src/app/page.tsx` | The order of sections. |
| `src/app/globals.css` | Brand colours and font as Tailwind tokens. |
| `public/screenshots/` | Product screenshots (demo data only, never live shop numbers). |
