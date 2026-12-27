# Risiti — eTIMS Compliance Platform (marketing site)

Pre-launch pilot-signup site for "Risiti" (working name — see `eTIMS_Platform_Requirements_v1`),
built on the same template pattern as the Quality Care / NexaGen / Shamza Care sites: Next.js 16,
Tailwind 4, one typeface pair (Montserrat for headings/labels, Inter for body), square light buttons.

```bash
npm install
npm run dev   # http://localhost:3300
```

## Structure

- `src/content/site.ts` — every fact on the site (stats, segments, pricing, FAQ). All figures come
  from the requirements spec and financial model; nothing is invented. Pricing is explicitly labelled
  "proposed" because the spec itself marks it "to validate".
- `src/app/api/pilot-signup/route.ts` — the "Join the pilot" form posts here. There is no backend yet,
  so submissions are appended to a gitignored `data/pilot-signups.jsonl`. Swap this for a call to the
  Frappe app's REST API once it exists, in-place — the request shape won't need to change.
- `src/components/` — shared UI (header, footer, buttons, logo, cards).

## Open items

- **Brand name**: "Risiti" is a suggested working name, not a confirmed/registered brand. Easy
  find-and-replace in `src/content/site.ts` if a different name is chosen.
- Phone number and WhatsApp number in `site.ts` are placeholders (`+254 7XX XXX XXX`) — replace with
  a real business line before sharing the site.
- No photography is used anywhere (by design — this is B2B software pre-launch; stock photos of
  "someone using software" tend to look AI-generated and add nothing). If that should change, follow
  the imagery rules used on the other sites (task-led, no stranger's-face hero, real product
  screenshots only once there's a real product).
- Domain `risiti.co.ke` in `site.ts` is a placeholder, not a registered domain.
# risiti
