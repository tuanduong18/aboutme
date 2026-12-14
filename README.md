# AboutMe

Personal site of Nguyen Tuan Duong, built with [Astro](https://astro.build) 7.

The site is an **add-on to the résumé, not a copy of it**. It tells the story the résumé can't: the journey from a maths gold at 10 to IPhO silver, the photos, what I build on my own time, and who I am. Work history stays on the résumé.

## Run it

Needs Node 22.23+.

```sh
npm install
npm run dev        # http://localhost:4321, reloads on save
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

On Windows, run commands from `D:\NUS-SOC\Projects\AboutMe` (capital `D:`).

## Where to change things

| To change | Edit |
|---|---|
| Name, email, links, availability, graduation | `src/data/profile.ts` |
| Journey chapters, results, photo captions | `src/data/journey.ts` |
| Ultimate Tracker section | `src/components/Building.astro` |
| About text, sports | `src/components/About.astro` |
| Colours, spacing, type scale (design tokens) | `src/styles/global.css` |
| Which font files load, their fallbacks and preloads | `fonts` in `astro.config.mjs` |
| Page title, description, link preview, structured data | `src/layouts/Base.astro` |
| Section order | `src/pages/index.astro` |

## Résumé button

Save your résumé as **`public/Nguyen-Tuan-Duong-Resume.pdf`** and rebuild. (The full name is what a recruiter sees in their downloads folder, so don't rename it back to `resume.pdf`; the file name is set in `src/data/profile.ts`.) The "Résumé (PDF)" buttons in the hero and footer appear automatically. While the file is missing, they stay hidden.

## Photos

The site's photos live in `src/assets/photos/`. Astro resizes them and converts them to WebP at build time.

They're generated from `raw-data/` (gitignored) by:

```sh
npm run prepare-images
```

That script (`scripts/prepare-images.mjs`) records how each image was made, including the Ultimate Tracker screenshot, the link-preview image `public/og.jpg` and the iOS home-screen icon `public/apple-touch-icon.png`.

- **The medal and trophy photos are never cropped.** They always show the full frame.
- **Recent photo** (`recent.jpg`, 2024–now chapter): stored whole; the page shows it 4:5, trimming sky from the top only.
- **Medal spotlight:** the scroll effect in `src/components/MedalBand.astro` knows where the IPhO medal sits in `medal-flatlay.jpg` (`--x`, `--y`). Re-measure if that photo is ever replaced. Browsers without scroll-driven animations, and visitors who prefer reduced motion, see the plain photo.
- **IPhO photo:** the top 120 px of `ipho-2023.jpg` are trimmed to remove a press watermark. Replace it with your original photo when you have it.

## Deploy (Vercel + GitHub)

The site is static, so Vercel needs no adapter. It detects Astro and runs `npm run build` on Node 24 (`engines` in `package.json`).

1. Push this repo to GitHub. Make the repo private; Vercel deploys private repos too.
2. On vercel.com: sign in with GitHub → **Add New… → Project** → import the repo → **Deploy**. Keep the detected settings: framework Astro, build `npm run build`, output `dist`.
3. Every push to `main` redeploys production. Every other branch or pull request gets its own preview URL.

**Site address:** the live site is https://duong-dev.vercel.app, set in `astro.config.mjs`. It drives the canonical URL, link previews, robots.txt and the sitemap.
- To move to a custom domain, add it under Project → Settings → Domains, then change the address in `astro.config.mjs` (or set a `SITE_URL` environment variable in Vercel) and redeploy.

## Before sharing the link

- [x] `public/Nguyen-Tuan-Duong-Resume.pdf` added. Anything in `public/` can be downloaded by anyone, so check you're happy with what the PDF shows (it includes a phone number).
- [ ] After the first deploy, open the site on a phone and test the résumé and copy-email buttons.
- [ ] Paste the URL into a LinkedIn post draft (don't publish it) to check the link preview.
- [ ] Optional: add a custom domain in Vercel.
- [ ] Run the `portfolio-review` skill (Lighthouse, accessibility, link checks, OG preview).

## Notes

- The copy-email behaviour lives in `src/components/CopyEmailScript.astro`, rendered once at the end of the page by `Base.astro`. Keep scripts out of the hero: browsers can paint when the parser reaches a script, and a script inside the hero once caused a desktop layout shift (the photo appeared a frame late). It's an inline script because Astro 7.4.13 failed to resolve a bundled component script at build time ("Cannot find the built path for …"); try a normal `<script>` after upgrading Astro.
- Text widths use `em`, not `ch` (`ch` changes when a web font replaces its fallback, so the text rewraps). See the note in `global.css`.
- **Fonts** go through Astro's font pipeline (`fonts` in `astro.config.mjs`, `<Font>` in `src/layouts/Base.astro`). It builds fallback fonts sized to match each web font, so text doesn't jump while fonts load. Android has no Times New Roman, so the serif's Android fallback (Noto Serif) is written by hand at the top of `global.css`. The upright serif ships Latin only; add a Vietnamese variant if Vietnamese text is ever set in it.
- `robots.txt` and `sitemap.xml` are generated by `src/pages/robots.txt.ts` and `src/pages/sitemap.xml.ts`, using the same site address as the canonical URL.
- Write scroll-driven animations with longhand properties (`animation-timeline`, `animation-range` …). The build's CSS minifier turned `animation: linear both` + `animation-timeline` into `animation: none`.
- `npm audit` reports a moderate issue in `css-what`, a build-time dependency. It doesn't ship to visitors.
- Content sources and fact-checks are in `context/` and `docs/content-inventory.md`.
