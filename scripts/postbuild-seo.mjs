import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import seoConfig from '../seo.config.js';
import { buildRobotsTxt, buildSitemapXml } from './seo-helpers.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

async function run() {
  // 1. Sync robots.txt and sitemap.xml in public/ and dist/
  const robotsContent = buildRobotsTxt(seoConfig.siteUrl);
  const sitemapContent = buildSitemapXml(seoConfig.siteUrl);

  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent, 'utf8');

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsContent, 'utf8');
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent, 'utf8');
  }

  // 2. Build SSR bundle and prerender React app into dist/index.html
  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.join(rootDir, 'src', 'entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const ssrEntryPath = path.join(ssrOutDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = await render();

  const indexPath = path.join(distDir, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');

  // Inject prerendered React HTML
  const withPrerender = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  if (withPrerender === html) {
    throw new Error('Failed to inject prerendered HTML into dist/index.html: #root placeholder not found.');
  }
  html = withPrerender;

  // 3. Inline built CSS to eliminate render-blocking stylesheet requests
  const cssLinkMatch = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssLinkMatch) {
    const cssRelPath = cssLinkMatch[1].replace(/^\//, '');
    const cssAbsPath = path.join(distDir, cssRelPath);
    if (fs.existsSync(cssAbsPath)) {
      const cssContent = fs.readFileSync(cssAbsPath, 'utf8');
      html = html.replace(cssLinkMatch[0], `<style>${cssContent}</style>`);
      console.log(`[Perf] Inlined ${cssRelPath} (${Buffer.byteLength(cssContent, 'utf8')} bytes) into dist/index.html`);
    }
  }

  fs.writeFileSync(indexPath, html, 'utf8');

  // 4. Clean up temporary SSR build artifacts
  fs.rmSync(ssrOutDir, { recursive: true, force: true });

  console.log(`[SEO] Generated robots.txt & sitemap.xml for ${seoConfig.siteUrl}`);
  console.log(`[SEO] Prerendered dist/index.html (${Buffer.byteLength(html, 'utf8')} bytes)`);
  if (seoConfig.isPlaceholderDomain) {
    console.warn('[SEO] NOTE: Using placeholder domain YOUR-DOMAIN.vercel.app. Set VITE_SITE_URL on Vercel or update seo.config.js before going live.');
  }
}

run().catch((err) => {
  console.error('[SEO] Post-build failed:', err);
  process.exit(1);
});
