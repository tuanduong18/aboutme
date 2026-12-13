// @ts-check
import { defineConfig } from 'astro/config';

// `site` drives the canonical URL and the link-preview (Open Graph) URLs.
// Order: SITE_URL if you set it (e.g. a custom domain) → Vercel's production domain,
// which Vercel exposes at build time → a placeholder for local builds.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://example.com');

export default defineConfig({ site });
