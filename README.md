# DMR Constructions

Interactive static website for DMR Constructions — residential, commercial, interiors and renovation services, with a swipeable Work Done deck (completed / ongoing / upcoming) and a client testimonial attached to every project.

## Stack

- **[Astro](https://astro.build)** — static site generator (ships plain HTML, great SEO, component-based)
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility styling via `@tailwindcss/vite`, theme tokens in `src/styles/global.css`
- **Vanilla TypeScript** — interactions in `src/scripts/main.ts` (swipe deck, filters, lightbox, before/after slider, quote form)
- **Hosting: Cloudflare Pages** (free) + custom domain

## Local development

Requires Node.js 22.12+ (Node 24 works).

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # output in dist/
npm run preview    # preview the production build locally
```

## Project structure

```text
public/images/          Project & section photos (referenced as /images/…)
src/
  data/
    site.ts             Company name, contact details (fill in phone/WhatsApp/email)
    services.ts         The 4 services shown as cards
    projects.ts         Work Done deck — one entry per building, testimonial attached
    content.ts          Process steps, Why DMR, FAQs
  components/           Header, Hero, Services, WorkDone, ProjectCard,
                        BeforeAfter, WhyDmr, Process, Pricing, QuoteForm, Footer
  layouts/Layout.astro  <head>, fonts, global styles, scripts
  pages/index.astro     Home page (assembles the components)
  scripts/main.ts       All client-side interactions
  styles/global.css     Tailwind import + theme tokens + component styles
```

### Adding a building

Copy an entry in `src/data/projects.ts`, change the fields, and drop its photo into `public/images/`. Move a project from upcoming → ongoing → completed by changing its `status` (swap `chips` / `progress` and fill in the real testimonial at handover). No markup changes needed.

Project photos and testimonial text are placeholders until real project media is added.

## Deploy to Cloudflare Pages (free)

1. Push this repo to GitHub.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com): **Workers & Pages → Create → Pages → Connect to Git**, and select the `dmr-constructions` repository.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy.** Cloudflare builds and gives you a `*.pages.dev` URL. Every push to `main` redeploys automatically; pull requests get preview URLs.

### Custom domain

1. In your Pages project: **Custom domains → Set up a custom domain**, enter your registered domain (e.g. `dmrconstructions.in` and/or `www.dmrconstructions.in`).
2. If the domain's DNS is already on Cloudflare, records are added for you. If it's registered elsewhere, either:
   - move the domain's nameservers to Cloudflare (recommended — free plan is fine), or
   - add the CNAME record Cloudflare shows you at your current DNS provider.
3. SSL is issued automatically. Wait for DNS to propagate, then the site is live on your domain.
4. Optional but recommended: set `site: 'https://your-domain'` in `astro.config.mjs` so canonical/Open Graph URLs are absolute, then push again.

## Notes

- The quote form prepares a copyable/downloadable enquiry in the browser — it does not send email by itself. Wire it to WhatsApp/email once DMR's contact details are added in `src/data/site.ts`.
- Dark mode follows the visitor's system preference.
