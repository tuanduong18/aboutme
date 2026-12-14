// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// `site` drives the canonical URL, the link-preview (Open Graph) URLs, robots.txt and the sitemap.
// It is the live address, so every build (production, previews, local) points search engines and
// link previews at it. Set a SITE_URL environment variable to override it, e.g. for a custom domain.
// Vercel's VERCEL_PROJECT_PRODUCTION_URL is not used: Vercel decides which of the project's
// domains it names, and the first deploy got the auto-generated aboutme-lovat-ten.vercel.app.
const site = process.env.SITE_URL ?? 'https://duong-dev.vercel.app';

// Fonts go through Astro's font pipeline rather than plain @fontsource CSS imports, for two reasons:
// 1. Each family lists fallback fonts sized to match it (defined at the top of global.css), so
//    text doesn't reflow when the web font arrives. Before this, the hero buttons jumped on
//    phones (Lighthouse layout shift 0.233). Astro can generate these (`optimizedFallbacks`), but
//    its estimates were 1–2% off, enough to change line breaks, so they're measured by hand.
// 2. Only the files the page uses ship: Latin plus Vietnamese where Vietnamese text appears,
//    no latin-ext, no Be Vietnam Pro 500 or italic, and no monospace web font.
// Unicode ranges are copied from Fontsource's own CSS for these subsets.
const LATIN = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'];
const VIETNAMESE = ['U+0102-0103', 'U+0110-0111', 'U+0128-0129', 'U+0168-0169', 'U+01A0-01A1', 'U+01AF-01B0', 'U+0300-0301', 'U+0303-0304', 'U+0308-0309', 'U+0323', 'U+0329', 'U+1EA0-1EF9', 'U+20AB'];

const newsreader = (/** @type {string} */ file) => `@fontsource-variable/newsreader/files/newsreader-${file}.woff2`;
const beVietnam = (/** @type {string} */ file) => `@fontsource/be-vietnam-pro/files/be-vietnam-pro-${file}.woff2`;

export default defineConfig({
  site,
  fonts: [
    {
      // Display serif. Upright: the optical-size ("opsz") file, which keeps the big headline crisp.
      // Upright has Latin only, because no upright serif text on the page is Vietnamese. If you
      // ever set Vietnamese in the upright serif, add a Vietnamese variant here. Italic (subtitle,
      // quote, name in About) uses the smaller weight-only file, with Vietnamese for the quote and
      // the name.
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      // Hand-sized fallbacks from global.css: Times New Roman, then Noto Serif for Android.
      fallbacks: ['Newsreader fallback', 'Newsreader Android fallback', 'serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: [newsreader('latin-opsz-normal')], weight: '200 800', style: 'normal', unicodeRange: LATIN },
          { src: [newsreader('latin-wght-italic')], weight: '200 800', style: 'italic', unicodeRange: LATIN },
          { src: [newsreader('vietnamese-wght-italic')], weight: '200 800', style: 'italic', unicodeRange: VIETNAMESE },
        ],
      },
    },
    {
      // Text sans, designed in Vietnam with full Vietnamese support. Regular and semibold only.
      provider: fontProviders.local(),
      name: 'Be Vietnam Pro',
      cssVariable: '--font-be-vietnam-pro',
      // Hand-sized fallbacks from global.css: Segoe UI (Windows), Roboto (Android), Arial (Apple).
      fallbacks: ['Be Vietnam Pro fallback', 'Be Vietnam Pro Android fallback', 'Be Vietnam Pro Apple fallback', 'sans-serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: [beVietnam('latin-400-normal')], weight: 400, style: 'normal', unicodeRange: LATIN },
          { src: [beVietnam('vietnamese-400-normal')], weight: 400, style: 'normal', unicodeRange: VIETNAMESE },
          { src: [beVietnam('latin-600-normal')], weight: 600, style: 'normal', unicodeRange: LATIN },
          { src: [beVietnam('vietnamese-600-normal')], weight: 600, style: 'normal', unicodeRange: VIETNAMESE },
        ],
      },
    },
  ],
});
