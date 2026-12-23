# FitnessbyKSR website — 2027 rebuild plan and progress

Working branch: `claude/website-2027`. **Nothing is published until Kallum says so** (one Netlify deploy at the end to save build credits).

## Key facts (read first)
- Live site: https://www.fitnessbyksr.co.uk (Netlify). The live site did NOT match any GitHub branch; commit 5244609 on this branch is an exact copy of the live site taken on 2026-12-21. Always build on this branch, never on `main` (main is an old, smaller version whose homepage is a redirect to guide.html).
- Old branch `claude/phase1-on-main` was built on `main` — do not merge it. Its useful changes (WhatsApp, CIMSPA) were re-applied here; the live site already had a working Formspree form and a privacy policy.
- Contact details: email ksrfitnessmanc@gmail.com, phone/WhatsApp 07399 799 359. Domain: www.fitnessbyksr.co.uk.
- Qualifications: Level 3 PT, CIMSPA registered (not REPS). 100+ clients helped is accurate.
- Copy style: hyphens, not em dashes. Real reviews only, word for word (see context/brand.md).
- Brand/positioning/reviews: `context/brand.md`, `context/brand-voice.md`. Research: `docs/research/`.

## Before publishing (deployment checklist)
- [x] Update context/brand.md: prices are now public.
- [x] /docs/ is blocked by _redirects; context/, output/, .claude/ are not on this branch.
- [ ] Confirm in Netlify which branch/folder is deployed, or deploy manually.
- [x] Sitemap lastmod set to 2026-12-21. Live site checked 2026-12-21: unchanged since our copy. All internal links OK. Unused original photos (60MB, some with phone location data) moved to docs/originals (blocked from the web).
- [x] PUBLISHED 2026-12-21 16:26 UTC via Netlify API (deploy 6b29532402a2a552e95ccfd0, site capable-cascaron-cf, id 57d64d2e-3c39-4ffe-bdcf-181ad32f703c). Netlify is NOT linked to GitHub (Netlify Drop site). How to publish next time: build a zip of claude/website-2027 without docs/ and *.md, then POST it to api.netlify.com/api/v1/sites/<id>/deploys (token saved as a network secret on the fitnessbyksr-website environment). Previous live version (10 Jun 2026) can be restored in Netlify > Deploys.
- [ ] Next: Kallum's new photos (swap the dark hero photo).
- [ ] Note: guide.fitnessbyksr.co.uk (GitHub Pages) shows a github.io certificate - security warning. Not linked from the main site.
- [x] Contact form tested live 2026-12-21: email arrived. (Formspree reCAPTCHA blocked AJAX; forms now fall back to a normal post. Optional: turn reCAPTCHA off in Formspree for the smoother thank-you page flow.)

## Phases
1. [x] Competitor research (`docs/research/competitor-research-2026-12.md`)
2. [x] Enquiries and speed: photos 19.4MB -> 2MB, WhatsApp/booking buttons visible immediately, CIMSPA, footer year (contact form already worked via Formspree; privacy policy already existed)
3. [x] Online coaching page (/online-coaching): plans, application form (Formspree), reviews, FAQ + schema, January banner; menu link on every page. After 3 months it rolls monthly with 30 days' notice (confirmed by Kallum).
4. [x] In-person prices on /services#prices (+ schema, FAQ answer, homepage card); January banner on all pages, auto-hides after 31 Jan 2027 (data-until)
5. [x] Location pages: all 6 existing pages gained How it starts, real results (Zak/Jackie/Brian), prices, local FAQ + FAQPage schema. New pages: Audenshaw, Dukinfield, Stalybridge, Haughton Green, Reddish (footer, Manchester page, sitemap). Schema address now The PT Factory, Holland Street, Denton M34 3WF (check it matches the Google Business Profile). All 25 review quotes site-wide were reworded or invented on the live site; now verbatim excerpts from real Google reviews. Gee Cross skipped (part of Hyde).
6. [x] Technical SEO: clean canonical URLs + sitemap; _redirects for old URLs (/faqs, /home, old GLP-1 blog, old weight-loss page); /docs blocked (404); /coach noindex (it only stores data in the visitor's own browser); _headers caching + security; robots.txt. Review stars skipped: Google ignores self-published reviews for local businesses.
7. [x] Design polish: emoji -> one line-icon set (38), sentence-case labels, weights 400-700 only (lighter font load), buttons 10px radius, no hover lifts or coloured glows, neutral "Sound familiar" boxes, location tag "The PT Factory · Denton M34", hero main button = Book a free consultation, nav button = Free consultation (all pages), trust bar 2x2 on phones, square results carousel, footer town names, real image sizes in HTML. Suggested next: brighter hero photo with Kallum's face; logo redesign.
8. [x] Google Business Profile checklist: docs/google-business-profile-checklist.md (Kallum to work through)

## Decisions made (2026-12-21)
**In-person PT prices (show on site, full prices):**
- Pay as you go: £40 a session
- 1 session a week: £35 a session (£140 per 4 weeks)
- 2 sessions a week: £32.50 a session (£260 per 4 weeks)
- 3 sessions a week: £30 a session (£360 per 4 weeks)
- The 10-session £350 pack is dropped.

**Online coaching (3 plans, 3-month minimum, delivered through Trainerize):**
- Essentials £99/month: Trainerize training plan + fortnightly check-in
- Coaching £149/month: weekly check-ins, nutrition, WhatsApp access
- Hybrid £229/month: everything in Coaching + 2 in-person sessions a month at The PT Factory

**January offer:** "January intake - 8 spaces." Anyone starting a 4-week block or an online plan in January gets a free personalised nutrition plan and shopping list.

**Page structure:** Kallum wants the Ultimate Performance Manchester page structure (who it's for -> what you get -> local results -> how it works -> reviews -> FAQ -> offer) with his own personality and twist. Follow their structure, not their wording or design.

## 2026-12-22 – Extra improvements (not yet published)
- Logo refresh paused: Kallum isn't happy with the concepts yet (files in scratchpad, not on site).
- 3 new blog posts for January searches: blog-personal-trainer-cost-manchester, blog-first-pt-session, blog-online-coaching-worth-it (FAQ schema on two). Added to blog index, sitemap, and linked from services, contact and online-coaching.
- Blog fixes: duplicate "min read" labels and duplicate "More from the blog" sections removed; read times now match real length.
- llms.txt added (summary for AI search tools).
- Speed: images below the first one on each page lazy-load; menu/footer logo now a 6KB file instead of 23KB at 1131px.
- Still to do by Kallum: Google Business Profile checklist; guide.fitnessbyksr.co.uk certificate (GitHub Pages steps); send new photos.
- Photos (2026-12-22): new homepage hero (kallum-with-client-pt-factory.webp); new photos on 6 blog cards and their share images. All resized, rotated, metadata stripped. Kallum confirmed all adults agreed. Photos of children deliberately left off the site (no written parental consent) - keep for social media only.
- Enquiry tracking (2026-12-22): GA4 events for form sends, WhatsApp/phone/email taps, consultation buttons and guide sign-ups. Google Consent Mode added so Analytics only sets cookies after Accept (Decline previously did nothing). Privacy policy and banner wording updated. Kallum's GA setup steps: docs/analytics-setup.md.
- Fixed Search Console "Duplicate unique property": homepage address had postalCode twice.
- Over 50s page (2026-12-22): personal-trainer-over-50-manchester (Service + FAQ schema), real reviews from Jacqueline, Brian, Nikki & Roy; linked from every footer, homepage, services and the over-50 blog post; in sitemap and llms.txt. Also fixed: .services-grid had no CSS, so cards on all town pages stacked in one column; paragraph spacing; Denton FAQ wording.
- To confirm with Kallum: he teaches chair-based classes for older adults (page says so, based on the group photo).
- Gym anxiety page (2026-12-22): personal-trainer-gym-anxiety-manchester, Kallum's story (from About page), reviews from Hannah, Chris, Maria, Zak (verbatim). Linked from every footer, homepage and the gym anxiety blog post; sitemap and llms.txt.
- Accuracy fixes: Chris Blenkinsop quote in gym anxiety blog made verbatim; removed an invented "drove home" detail from the first-session post. Removed test screenshots accidentally committed.
- Free guide emails (2026-12-22): docs/email-sequence-free-guide.md - 9 emails updated from the old draft, claims checked (removed "hundreds of people", invented "lost 30kg" clients, "wish I'd done it sooner", consultation length), added booking links, WhatsApp, online coaching and a January P.S. Plus MailerLite setup steps. Waiting on Kallum: what's currently set up in MailerLite.
- Technical polish (2026-12-22): shortened 29 page titles to fit Google results (~60 chars) and fixed 4 descriptions; Lighthouse fixes - cookie banner link contrast, bigger carousel dot tap areas, footer headings now h2 (heading order), Google Font loaded with preconnect instead of CSS @import, smaller headshot (45KB) via srcset. Lighthouse now: accessibility 100, SEO 100, performance 97-99 on tested pages.
- Results page (2026-12-22): stats strip (3 clients lost 30kg+, 100+ clients, 26 reviews, 2 award winners), Zak/Jacqueline/David quotes made verbatim, embellished captions toned down, child photo (Ollie) removed from Results and About (replaced with consented adult photos), new sections: floor-to-push-ups story, "In their own words" (Haliima, Nikki & Roy, Ria), online coaching clients (Jess, Nathan), links to over-50s/gym anxiety/online pages. Email 8 now uses the real "3 clients lost over 30kg" fact.
- Contact form (2026-12-22): phone number now optional (Kallum agreed). Tested: sends without phone and lands on thank-you. Online coaching application still requires phone (WhatsApp support). Also fixed "hundreds of beginners" on Ashton page and a leftover emoji on contact.
- Weight loss page (2026-12-22): weight-loss-personal-trainer-manchester (targets "weight loss personal trainer Manchester", 200-400/mo). Stats, Kallum's story, 6 approach cards, Zak/Dave/Mash before-afters, verbatim reviews (Zak, Haliima, Nikki & Roy), prices, 6 FAQs incl. GLP-1, FAQ + Service schema. Linked from every footer, homepage, services, results, two blog posts; sitemap + llms.txt.
- Blog linking (2026-12-22): "Where to next" line at the end of all 16 posts linking to the most relevant service pages; Article schema on 13 older posts now has image, dateModified and author URL.
- Business details + About (2026-12-22): homepage LocalBusiness schema now has image, logo, Facebook, founder and offers (£40 PT, £99 online). About page: fixed "first-week quitter" vs "quit after 3 weeks" contradiction, removed "turned back at the door every time", softened "every week" claim, Nikki & Roy name.

- Online prices changed (2026-12-22, Kallum's decision after price test): Essentials £99, Coaching £129 (was £149), Hybrid £199 (was £229 = £129 + 2 sessions at £35). 'Most popular' badge changed to 'Recommended' (no data yet).
- Pre-publish (2026-12-22): Kallum approved the 3 blog posts and confirmed he teaches chair-based classes. All remaining January offer wording (online coaching button/notes/og description, services note, sticky button) now switches off automatically after 31 Jan 2027 - tested with a simulated 1 Feb date. No February deploy needed.
- PUBLISHED 2026-12-22 12:00 UTC: Netlify deploy 6b2a667285bcfa7b1fc82996 (one deploy). Live checks passed: all key pages 200, old links redirect, docs blocked, new prices live, homepage structured data valid, no JS errors or overflow on phone/desktop. Rollback: Netlify Deploys -> 'Fix contact form sending' (21 Dec) -> Publish deploy.
- Wording (2026-12-22): Kallum also wants to train athletes and gym lovers. Removed 'not athletes / not people who already love the gym' lines (about, index x2, results, services), added an 'athlete or regular gym-goer' card on services, updated llms.txt. Brand hook 'PT for people who hate the gym' kept. Not yet published.
- New reviews (2026-12-22): Em Rashi, Emily Nuttall, Mohammed Qureshi added (homepage carousel, Results grid now 6, gym anxiety page swaps Maria for Em, Services athlete card quote). Full text in docs/new-reviews-2026-12.md. Review count '26' not yet updated - waiting for Kallum's new total. Not yet published.
- Review count updated 26 -> 29 everywhere (26 spots incl. homepage schema reviewCount, llms.txt). Kallum aims to get more in the next couple of weeks: update the count again before the next publish.
- PUBLISHED 2026-12-22: deploy 6b2a692064a347100f7c55ee (new reviews, 29 count, athletes welcome). Live checks passed. Rollback: 'Website 2027 part 2' deploy.
- PUBLISHED 2026-12-23: deploy 6b2badfb10d10ba6e3e14043 (phone hero photo, linked business data, Kallum credentials). Live checks passed. Nothing else waiting.
