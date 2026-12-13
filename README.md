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
| Colours, fonts, spacing (design tokens) | `src/styles/global.css` |
| Page title, description, link preview, structured data | `src/layouts/Base.astro` |
| Section order | `src/pages/index.astro` |

## Résumé button

Save your résumé as **`public/resume.pdf`** and rebuild. The "Résumé (PDF)" buttons in the hero and footer appear automatically. While the file is missing, they stay hidden.

## Photos

The site's photos live in `src/assets/photos/`. Astro resizes them and converts them to WebP at build time.

They're generated from `raw-data/` (gitignored) by:

```sh
npm run prepare-images
```

That script (`scripts/prepare-images.mjs`) records how each photo was made, including the link-preview image `public/og.jpg`.

- **The medal and trophy photos are never cropped.** They always show the full frame.
- **IPhO photo:** the top 120 px of `ipho-2023.jpg` are trimmed to remove a press watermark. Replace it with your original photo when you have it.

## Deploy (Vercel + GitHub)

The site is static, so Vercel needs no adapter. It detects Astro and runs `npm run build` on Node 24 (`engines` in `package.json`).

1. Push this repo to GitHub. Make the repo private; Vercel deploys private repos too.
2. On vercel.com: sign in with GitHub → **Add New… → Project** → import the repo → **Deploy**. Keep the detected settings: framework Astro, build `npm run build`, output `dist`.
3. Every push to `main` redeploys production. Every other branch or pull request gets its own preview URL.

**Site address:** `astro.config.mjs` picks up the address on its own.
- On Vercel it uses the production domain (`VERCEL_PROJECT_PRODUCTION_URL`), which becomes your custom domain once you add one under Project → Settings → Domains.
- To force a specific address, set a `SITE_URL` environment variable in Vercel.

## Before sharing the link

- [x] `public/resume.pdf` added. Anything in `public/` can be downloaded by anyone, so check you're happy with what the PDF shows (it includes a phone number).
- [ ] After the first deploy, open the site on a phone and test the résumé and copy-email buttons.
- [ ] Paste the URL into a LinkedIn post draft (don't publish it) to check the link preview.
- [ ] Optional: add a custom domain in Vercel.
- [ ] Run the `portfolio-review` skill (Lighthouse, accessibility, link checks, OG preview).

## Notes

- `src/components/CopyEmail.astro` uses an inline script on purpose. Astro 7.4.13 failed to resolve a bundled component script at build time ("Cannot find the built path for …CopyEmail.astro?astro&type=script…"). Try a normal `<script>` again after upgrading Astro.
- `npm audit` reports a moderate issue in `css-what`, a build-time dependency. It doesn't ship to visitors.
- Content sources and fact-checks are in `context/` and `docs/content-inventory.md`.
