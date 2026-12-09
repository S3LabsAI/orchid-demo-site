# Orchid Agency Group: website redesign

Project overview, interactive demo site, and design system for the orchidag.com redesign.
One Next.js app, deployed as a single Vercel project.

| Route | What it is |
| --- | --- |
| `/` | Project overview: links to both deliverables, what to try, design decisions, launch checklist |
| `/demo` | Demo site home. The quote form is at `/demo#quote` |
| `/demo/meet-the-team-1` | Demo team page |
| `/design-system` | Orchid design system, a self-contained HTML export in `public/design-system/index.html` |

`/contact` and `/demo/contact` redirect to `/demo#quote`, and `/meet-the-team-1` redirects to the demo team page, so links shared earlier keep working.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

The repo needs no setup beyond importing it.

1. In Vercel, choose **Add New → Project** and import `S3LabsAI/orchid-demo-site`. If the project already exists, connect this repository under **Settings → Git** instead.
2. Leave the defaults: root directory `./`, build command and output directory unset. `vercel.json` sets the framework to Next.js.
3. No environment variables are needed. Deploy from the `main` branch.

`package.json` pins Node 26 (`engines.node`), which overrides the Node version in the Vercel project settings.

If a deploy ever shows pages with missing styles, redeploy with **Use existing build cache** turned off.

## Design

- Dark, editorial layout over a night photo of the Des Moines skyline, in the Orchid palette (`/design-system`) plus two near-black purples for the dark sections.
- Type: Newsreader (headlines), Karla (body), IBM Plex Mono (labels), loaded with `next/font`.
- Photos and carrier logos are local files in `src/assets/`, imported through `src/lib/media.ts` so `next/image` sizes and optimizes them.
- No testimonials or prices: Orchid has no real ones to show yet.

## Motion

- Hero: the photo settles out of the dark, the headline lines rise from behind a mask, and a soft glow drifts over the image. All CSS, in `src/app/globals.css`.
- The hero photo moves slightly slower than the page while scrolling, in browsers that support scroll-driven animations.
- Sections fade up as they scroll into view. Mark an element with `data-reveal` (or `data-reveal="left"` / `"scale"`) and stagger siblings with `style={stagger(i)}`; `src/components/reveal-observer.tsx` does the rest.
- The carrier logos scroll as a marquee that pauses on hover, and the hero panel plays through a quote comparison.
- With "reduce motion" turned on, and without JavaScript, everything is simply visible.

## Before the demo replaces the live site

- The quote form is simulated. Wire `onSubmit` in `src/components/quote-form.tsx` to a real endpoint.
- Confirm Orchid has the right to use the skyline photo (`src/assets/des-moines-skyline.jpg`) and get a larger copy. This one is 1,280 pixels wide, which is soft on large screens.
- Add Orchid's SMS consent wording next to the phone field if texts will be sent.
- Privacy and Terms links point at the current site's pages.
- Phi's headshot is a circular crop; a rectangular one would match Lan's.

## Where things live

- Overview page: `src/app/page.tsx`
- Demo pages and layout: `src/app/demo/`
- Design tokens, component classes and animations: `src/app/globals.css`
- All demo copy and facts: `src/lib/site.ts`
- Photos and logos: `src/assets/`, listed in `src/lib/media.ts`
- Components: `src/components/`
- Overview screenshots: `public/overview/`
