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

## Before launch

- [ ] Buy the domain and set `brand.contactEmail` in `src/content/site.ts`.
- [ ] Create CleverStock's own Supabase project, run `supabase/leads.sql`, and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel (see `.env.example`).
- [ ] Add Chè Bông's real quote and 2 or 3 real numbers to `caseStudy` (hidden until filled).
- [ ] Confirm the prices in `pricing`.
- [ ] Have the privacy page checked against PIPEDA.
- [ ] Optional: replace the drawn phone in `PhoneMockup.tsx` with a real screenshot using demo data.

Every place that needs you is marked `TODO(Mark)`: `grep -rn "TODO(Mark)" src`.

## How it's built

- Every section except the demo form is a Server Component, so the page is
  pre-rendered to static HTML (`○ (Static)` in the build output).
- `DemoForm.tsx` is the only client component. It posts to the Server Action
  in `src/app/actions/requestDemo.ts`, which validates input again on the
  server and inserts into the `leads` table with a server-only key.

## Where things go

| Path | What lives there |
| --- | --- |
| `src/content/site.ts` | All page copy. Edit words here, not in components. |
| `src/components/` | One component per page section. |
| `src/app/page.tsx` | The order of sections. |
| `src/app/actions/` | Server Actions (code that only runs on the server). |
| `supabase/leads.sql` | The leads table for demo requests. |
| `src/app/globals.css` | Brand colours and font as Tailwind tokens. |
| `public/` | Images: Chè Bông logo and bowl (used with permission). |
