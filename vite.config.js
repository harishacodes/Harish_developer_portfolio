import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoConfig from './seo.config.js'

function seoHeadPlugin() {
  return {
    name: 'seo-head-inject',
    transformIndexHtml(html) {
      let updated = html.replace(/https:\/\/harish-developer-portfolio-sigma\.vercel\.app/g, seoConfig.siteUrl)
      if (seoConfig.googleSiteVerification) {
        updated = updated.replace(
          '</head>',
          `  <meta name="google-site-verification" content="${seoConfig.googleSiteVerification}" />\n  </head>`
        )
      }
      if (seoConfig.ga4MeasurementId) {
        updated = updated.replace(
          '</head>',
          `  <script async src="https://www.googletagmanager.com/gtag/js?id=${seoConfig.ga4MeasurementId}"></script>\n    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${seoConfig.ga4MeasurementId}');</script>\n  </head>`
        )
      }
      return updated
    },
  }
}

export default defineConfig(({ command, isSsrBuild }) => ({
  plugins: [react(), seoHeadPlugin()],
  esbuild: command === 'build' && !isSsrBuild ? { drop: ['console', 'debugger'] } : undefined,
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    assetsInlineLimit: 4096,
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks(id) {
              if (
                id.includes('node_modules/react/') ||
                id.includes('node_modules/react-dom/') ||
                id.includes('node_modules/scheduler/')
              ) {
                return 'vendor'
              }
            },
          },
        },
  },
}))
