# EverGlow — website

Marketing site for **EverGlow**, a Colombo-based creative event management and production house.
Built with Next.js 16 (App Router, Cache Components), [Lenis](https://lenis.dev) smooth scrolling and a three.js hero.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home — hero, about teaser, why EverGlow, services, process, featured projects, testimonials, closing CTA (order from the copy deck's *Homepage Content Flow*) |
| `/about` | Company story, the name, mission & vision, differentiators |
| `/services` | All eight disciplines + process |
| `/services/[slug]` | One page per service (statically generated), with its own SEO meta and CTA (weddings / corporate / universal) |
| `/work` | NEXUS 26’, The Cozy Canvas, National Moments + the “In Action” social gallery |
| `/contact` | Enquiry form (Server Action) + direct contact details. `?type=<service-slug>` preselects the event type |

Also generated: `sitemap.xml`, `robots.txt`, `icon.svg` favicon, Organization/LocalBusiness JSON-LD on the home page.

## Where things live

- **All copy** — `src/content/site.ts`, taken word for word from *EverGlow Website Copywriting & Content Deck*. Edit text there, not in components.
- **Logo mark** — `src/content/brand-mark.ts` (paths) → `EGMark` / `Wordmark` in `src/components/ui/Logo.tsx`. Traced from the brand guidelines artwork; replace the paths with the official vector export when you have it (everything — favicon aside — updates from this one file; regenerate `src/app/icon.svg` and `public/brand/eg-mark.svg` too).
- **Design tokens** — `src/app/globals.css` (palette Void `#040F0C`, Abyss `#031A14`, Forest `#052E22`, Teal `#00C49A`, Glow `#00E5B0`; Righteous for display, DM Sans for body).
- **Hero 3D scene** — `src/components/three/HeroCanvas.tsx`: an aurora shader built on the signature radial gradient, the EG mark extruded in 3D, drifting light motes. Loaded client-side only; pauses off-screen and in hidden tabs; static frame under `prefers-reduced-motion`; CSS gradient fallback without WebGL.
- **Smooth scroll** — `src/components/providers/SmoothScroll.tsx` (Lenis root + same-page `#anchor` links + route sync).
- **Scroll effects** — `data-reveal` (fade/rise on enter) and `data-spotlight` (cursor glow) are wired globally by `src/components/providers/Effects.tsx`; the pinned horizontal process lives in `src/components/sections/Process.tsx`.
- **Forms** — `src/app/actions.ts` (enquiry + newsletter Server Actions with server-side validation and a honeypot).
- **Media** — `public/work/*` (cropped from the brand guidelines' social posts) and `public/video/cozy-canvas.mp4` (web-compressed from *Cozy Canvas Reel 01*).

## Connecting the forms

Copy `.env.example` to `.env.local` and set:

- `ENQUIRY_WEBHOOK_URL` — receives each enquiry as JSON (Zapier, Make, a Slack workflow, a CRM, an email relay…).
- `NEWSLETTER_WEBHOOK_URL` — receives `{ email }` sign-ups.

Without them, development logs submissions to the terminal; production tells the visitor to email/call directly rather than pretending the message was sent.

## Before launch

- [ ] **Testimonials are samples.** The copy deck marks them as written for layout. Replace them in `src/content/site.ts` with verified client quotes (or remove the section).
- [ ] **Contact details disagree in the deck.** Contact page: `events@everglow.com`, `+94 72 971 0162`, site `www.everglow.lk`. Footer: `event.everglow@gmail.com`, `+94 76 408 7752`. Confirm which are current — and that the email domain (`everglow.com`) matches the site (`everglow.lk`).
- [ ] Confirm the street address spelling (`35,18A Sri Vivekarama Mawatha, Wellampitiya 10600`) and office hours (not in the deck).
- [ ] Service SEO meta for Dinner Dances, Sports, AV and Signature Experiences was written to match the deck's pattern (the deck only covers the others) — review.
- [ ] Swap in higher-resolution project imagery (current tiles are cropped from the guidelines PDF) and the official vector logo.
- [ ] Add an Open Graph share image (`src/app/opengraph-image.png`).
- [ ] Set the webhook env vars on the host.
