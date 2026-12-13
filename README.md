# Harish A — Full Stack Developer Portfolio

Personal portfolio built with React, Vite, and Tailwind CSS, featuring build-time SSR prerendering and centralized SEO configuration for Vercel deployment.

## SEO & Domain Configuration (Post-Deployment)

All canonical URLs, Open Graph tags, Twitter Card metadata, JSON-LD structured data (`WebSite`, `ProfilePage`, `Person`), `robots.txt`, and `sitemap.xml` are generated from a single source of truth in [`seo.config.js`](./seo.config.js).

### Updating the Production Domain on Vercel
1. Deploy the project to Vercel (`npm run build`, output directory: `dist`).
2. In Vercel **Project Settings -> Environment Variables**, add:
   - `VITE_SITE_URL` = `https://YOUR_PRODUCTION_DOMAIN` (your live Vercel or custom domain, no trailing slash)
   - `VITE_GSC_VERIFICATION` = *(optional)* `YOUR_GSC_VERIFICATION_CODE`
   - `VITE_GA4_MEASUREMENT_ID` = *(optional)* `YOUR_GA4_MEASUREMENT_ID` (`G-XXXXXXXXXX`)
3. Trigger a redeploy so `npm run build` regenerates `dist/index.html`, `dist/robots.txt`, and `dist/sitemap.xml` with your live URL.

Alternatively, update the fallback URL in `seo.config.js` directly and run `npm run build`.

## Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle, generate `robots.txt` & `sitemap.xml`, and prerender HTML into `dist/index.html`
- `npm run preview` — Preview the production build locally
