import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoConfig from './seo.config.js'
import { buildHeadMetaTags } from './scripts/seo-helpers.mjs'

function seoHeadPlugin() {
  return {
    name: 'seo-head-inject',
    transformIndexHtml(html) {
      return html.replace('<!-- SEO_HEAD_PLACEHOLDER -->', buildHeadMetaTags(seoConfig))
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
