# Progress

### 2026-12-03 (later)
- **Design page** at `/design` (nav: Design): the studio side of the work, from designbyrich. Synergetic 3D
  render, Bidii brochure, Best Kenya College social, the Jendie and "Pole pole" spec pieces (labelled
  Concept), and four explainer videos (`preload="none"`, so they only download on play). Media lives in
  `public/design/`, copy in `content.ts` (`designPage`, `designWork`, `designVideos`). Prerendered as
  `design.html` like the other pages, with a `/design` rewrite in `vercel.json`.
- **Custom domain: https://richmaina.co.ke** (registered at HostAfrica, nameservers switched to Vercel DNS).
  `siteUrl` changed in `content.ts`; prerender now swaps whatever origin `index.html`'s canonical uses, so
  a future move is still one edit. The old vercel.app address keeps working; canonicals point to the new domain.

### 2026-12-03
- **SEO pass.** New `scripts/prerender.mjs` runs after `vite build` and writes a real HTML file per page
  (`story.html`, `projects.html`, `about.html`, `contact.html`, plus `index.html`) with its own title,
  description, canonical, link-preview tags, JSON-LD (Person + WebSite + ProfilePage/WebPage) and the
  page's text inside `#root`, so Google, WhatsApp and AI crawlers read words instead of an empty div.
  React replaces that text on load. `vercel.json` maps `/story` → `/story.html` etc. before the SPA fallback.
- `siteUrl` in `content.ts` is now the one place the domain lives: sitemap.xml and robots.txt are generated
  from it (removed from `public/`), and llms.txt is rewritten from it. Change it there if a custom domain is added.
- Sharper keyword titles + a `pageDescriptions` entry per page; `useDocumentTitle("story")` now takes a page
  key and also updates description/canonical/og:url on client-side navigation.
- Footer links to the design studio (designbyrich.co.ke) and Instagram @designsby.rich; JSON-LD `worksFor`
  links the two sites. designbyrich.co.ke/websites/ links back here.
- Share `portfolio-at-the-spice.vercel.app`, not the long `portfolio-xxxx-...vercel.app` deployment URLs.

### 2026-11-12
- **Jendie Automobiles website added** (slug `jendie-website`, Client, live link https://jendie.co.ke):
  the rebuild of their public site in Astro, live since 2026-11-12. New Story stop 13 "A website that
  follows the calendar" (`live`, so `$RICH` rises by 40, now about ▲425%), in a new Story part 4
  "Going public" since part 3 already had four stops. Home eyebrow now says "13 stops".
- Cover is a screenshot of the live homepage (short rains season), `src/assets/projects/jendie-website/cover.jpg`.
- Story part picker now says "1 stop" instead of "1 stops".
- Kept out on purpose: anything about the server, back office internals or security work for the client.

### 2026-10-28
- **Dobi Go is now anika** (slug `anika`): the PHP build was retired on 2026-09-27 for a
  React + Supabase offline-first PWA that replaces the laundry notebook. Card, Story stop 9,
  the About before/after and "coming next" copy rewritten to match. Live link
  https://anika.co.ke (public landing page).
- **Bidii is live**: live link https://bidiidrivingschool.co.ke, Story stop 3 moved from
  `building` to `live` (so `$RICH` rises by 25), stack corrected to Next.js on Cloudflare
  Workers. Dropped "SMS reminders" / Africa's Talking: not built in Bidii yet.
- Live links checked: anika, Bidii, Katiba OS, TrackMyKid return 200. **Nyumbani's link
  (`nyumbani-8jusljhtu-at-the-spice.vercel.app`) now returns 404**: a per-deployment Vercel
  URL that no longer exists. Needs the project's current production URL.
- Deployment Protection is off: the portfolio itself returns 200 publicly.

### 2026-09-27
- Rebuilt Home around a story: globe hero (photo pinned to Nairobi, click to "launch" into
  `/story`), a chaptered road-map replacing the old scrolling project marquee, a new
  interactive About page (Before/After switch, counting stats, tabbed toolbox), and the
  "What's slowing your work down?" problem box (`api/problem.ts`, emails via Resend).
- Added the **$RICH "invest in me" chart** to Home: a stock-style card whose price is
  rebuilt from the real Story stops (`chapters` in `content.ts`, `+40` live / `+25`
  finished / `+15` building), with a dashed "coming next" point for the unstarted Gikomba
  project, a scrubbable chart, a navbar pill (`$RICH ▲360%`) linking to it from every page,
  per-stop `$RICH +N` badges on the Story map/book, and an "earnings report" block on
  About. Clear disclaimer that it isn't a real coin/share and never asks for money.
- Added a plain-words privacy note under the problem box (what's collected, that it's
  emailed via Resend in the US so it leaves Kenya, how to ask for deletion, Data Protection
  Act reference) and a consent line by the send button.
- Real WhatsApp/Facebook/X link preview: a designed 1200x630 JPG (`public/og-image.jpg`),
  absolute-URL `og:`/`twitter:` tags, no em dashes in the title.
- Mobile-data pass: every page except Home and the WebGL globe now code-splits
  (`React.lazy`/`Suspense`), and the two real photos were resized to display size and
  converted to WebP (276 kB → 106 kB combined).
- Ran the `pre-launch-checklist` skill before pushing: `npm audit fix` (4 vulnerabilities,
  3 high, down to 0), added `vercel.json` (SPA rewrite so deep links like `/story` don't
  404, plus a CSP and security headers, tested against the built site with those headers
  applied), `robots.txt`/`sitemap.xml`/`llms.txt`/Person JSON-LD, a real `<title>` per page,
  a `/*` 404 page, and brighter low-contrast text to meet WCAG AA.
- Committed `b053e32`, pushed to `origin/master`. Vercel build succeeded.

**Blocker:** Vercel **Deployment Protection** is still ON for this project. Every URL
(including the ones WhatsApp's preview bot would fetch) 302s to a Vercel login page, so
the site is not actually visible to the public yet. Fix is one setting: Vercel dashboard
→ this project → **Settings → Deployment Protection** → disable "Vercel Authentication".
Also unconfirmed: whether `RESEND_API_KEY` is set in Vercel's env vars (needed for the
problem box to actually send email in production, not just locally).

**Next:**
- User to disable Deployment Protection, confirm `RESEND_API_KEY` is set, then verify the
  WhatsApp preview and the live problem-box send end to end.
- User sending real project screenshots "probably at the end of the week" — drop into
  `src/assets/projects/<slug>/cover.*` or add to `scripts/sync-screenshots.mjs`'s
  `MANIFEST` (see README).
- Mini-game: pitched three ideas, awaiting the user's pick before building:
  1. **"Beat the notebook"** (recommended) — a 30-second drag-race on Home matching
     M-Pesa messages to tenants by hand vs. the app doing it instantly, ending at the
     problem box. Reuses the About page's Before/After framing; least build effort.
  2. **Road-map runner** — tap-to-jump runner along the Story road, checkpoints at each
     stop add their `$RICH` value to a score. Most build effort, needs care to feel good
     on cheap phones.
  3. **Stack the Wi-Fi** — small coverage puzzle on stop 1 (building Wi-Fi). Least tied to
     the app portfolio itself.
  Whatever's picked: touch + keyboard playable, skippable, respects reduced-motion, and
  loads only on tapping "Play" (no cost when not played).
