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
- **Forms** — `src/app/actions.ts` (enquiry + newsletter Server Actions with server-side validation and a honeypot), emailed via `src/lib/mailer.ts`.
- **Media** — `public/work/*` (cropped from the brand guidelines' social posts) and `public/video/cozy-canvas.mp4` (web-compressed from *Cozy Canvas Reel 01*).
- **Cloudinary media** — campaign films (home page) and event reels + the Brand New Day photo (Work page), listed in `src/content/media.ts` and delivered by `src/lib/cloudinary.ts`. Cards play a short silent excerpt while on screen; clicking opens a full-screen player with sound (`src/components/media/VideoGallery.tsx`).

## Connecting the forms

Enquiries and newsletter sign-ups are emailed straight to the EverGlow inbox over SMTP (`src/lib/mailer.ts`, Hostinger by default). Nothing else is needed: no webhook, Zapier or third-party form service.

Copy `.env.example` to `.env.local` (and add the same keys in Vercel → Project → Settings → Environment Variables):

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` (SSL). Use `587` if 465 is blocked |
| `SMTP_USER` | the full Hostinger mailbox address |
| `SMTP_PASS` | that mailbox's password |
| `CONTACT_TO` | optional: who receives the notifications (defaults to `SMTP_USER`; comma-separate several) |

Each enquiry arrives with **Reply-To set to the visitor**, so pressing Reply answers them directly.

Without `SMTP_USER`/`SMTP_PASS`, development logs submissions to the terminal; production tells the visitor to email/call directly rather than pretending the message was sent.

## Adding videos and photos (Cloudinary)

1. Upload to the `webapp` folder (or `webapp/Campaign`) in Cloudinary.
2. Copy the asset's **public ID** and add an entry to `src/content/media.ts`: title, kicker, length, the poster frame and a 10-second preview excerpt, in seconds.
3. Redeploy.

Cloudinary resizes and converts everything on delivery (4K originals arrive at phone size, in the best format for each browser), so upload the full-quality master. No Cloudinary keys are needed in Vercel: the site only uses public delivery URLs.

## Before launch

- [ ] **Testimonials are samples.** The copy deck marks them as written for layout. Replace them in `src/content/site.ts` with verified client quotes (or remove the section).
- [ ] **Contact details disagree in the deck.** Contact page: `events@everglow.com`, `+94 72 971 0162`, site `www.everglow.lk`. Footer: `event.everglow@gmail.com`, `+94 76 408 7752`. Confirm which are current — and that the email domain (`everglow.com`) matches the site (`everglow.lk`).
- [ ] Confirm the street address spelling (`35,18A Sri Vivekarama Mawatha, Wellampitiya 10600`) and office hours (not in the deck).
- [ ] Service SEO meta for Dinner Dances, Sports, AV and Signature Experiences was written to match the deck's pattern (the deck only covers the others) — review.
- [ ] Swap in higher-resolution project imagery (current tiles are cropped from the guidelines PDF) and the official vector logo.
- [ ] Add an Open Graph share image (`src/app/opengraph-image.png`).
- [ ] **Review the new media text** in `src/content/media.ts` (campaign heading and intro, film titles and captions, reel titles). It was written from the footage, not taken from the copy deck. Check in particular that the Halloween reel is a Cozy Canvas edition and that the meetup reel is from Brand New Day.
- [ ] Confirm the family in the rooftop birthday reel is happy for it to be public.
- [ ] Set the SMTP env vars in Vercel, redeploy, and send a test enquiry.
