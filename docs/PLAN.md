# FitnessbyKSR website — 2027 rebuild plan and progress

Working branch: `claude/website-2027`. **Nothing is published until Kallum says so** (one Netlify deploy at the end to save build credits).

## Key facts (read first)
- Live site: https://www.fitnessbyksr.co.uk (Netlify). The live site did NOT match any GitHub branch; commit 5244609 on this branch is an exact copy of the live site taken on 2026-12-21. Always build on this branch, never on `main` (main is an old, smaller version whose homepage is a redirect to guide.html).
- Old branch `claude/phase1-on-main` was built on `main` — do not merge it. Its useful changes (FormSubmit contact form, WhatsApp button, privacy page, CIMSPA) are being re-applied here.
- Contact details: email ksrfitnessmanc@gmail.com, phone/WhatsApp 07399 700350. Domain: www.fitnessbyksr.co.uk.
- Qualifications: Level 3 PT, CIMSPA registered (not REPS). 100+ clients helped is accurate.
- Copy style: hyphens, not em dashes. Real reviews only, word for word (see context/brand.md).
- Brand/positioning/reviews: `context/brand.md`, `context/brand-voice.md`. Research: `docs/research/`.

## Before publishing (deployment checklist)
- [ ] Set a publish folder so `context/`, `docs/`, `output/`, `.claude/` and raw photos are NOT public (context/brand.md holds internal pricing).
- [ ] Confirm in Netlify which branch/folder is deployed, or deploy manually.
- [ ] After going live: send a test enquiry and click FormSubmit's activation email in Gmail.

## Phases
1. [x] Competitor research (`docs/research/competitor-research-2026-12.md`)
2. [ ] Fix enquiries and speed: working contact form, WhatsApp/call buttons, compress images, CIMSPA, privacy, footer
3. [ ] Online coaching page: plans, application form, proof, FAQ
4. [ ] January offer + urgency across the site
5. [ ] Location pages: U.P.-style structure, local proof, new towns (Audenshaw, Dukinfield, Stalybridge, Haughton Green, Gee Cross, Reddish)
6. [ ] Technical SEO: redirects for old URLs, hide /coach, consistent URLs, review schema, sitemap
7. [ ] Design polish
8. [ ] Google Business Profile checklist for Kallum

## Decisions waiting on Kallum
- Show in-person prices (full, "from £X", or none)?
- Online coaching price/tiers (currently £200/month; market £75-£145)?
- January offer?
