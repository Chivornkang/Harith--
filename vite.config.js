import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'node:fs'
import path from 'node:path'

// Scans public/images/<folder>/* and exposes it as `virtual:photos` ({ folder: [urls] }), natural-sorted.
// Drop photos into the folders and they show up — any file names, any of jpg/png/webp/avif.
function photosPlugin() {
  const id = 'virtual:photos'
  const rid = '\0' + id
  const dir = path.resolve('public/images')
  const scan = () => {
    const out = {}
    if (!fs.existsSync(dir)) return out
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue
      out[d.name] = fs
        .readdirSync(path.join(dir, d.name))
        .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((f) => `/images/${d.name}/${encodeURIComponent(f)}`)
    }
    return out
  }
  return {
    name: 'harith-photos',
    resolveId: (i) => (i === id ? rid : undefined),
    load: (i) => (i === rid ? `export default ${JSON.stringify(scan())}` : undefined),
    configureServer(server) {
      server.watcher.add(dir)
      const bump = (f) => {
        if (!path.resolve(f).startsWith(dir)) return
        const m = server.moduleGraph.getModuleById(rid)
        if (m) server.moduleGraph.invalidateModule(m)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', bump)
      server.watcher.on('unlink', bump)
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    photosPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'images/*'],
      manifest: {
        name: 'Harith — Photographer & Content Creator, Cambodia',
        short_name: 'Harith',
        description: 'Photography portfolio of Harith P. Sothik, Cambodia.',
        theme_color: '#0a0a0a',
        background_color: '#0a0a0a',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff,woff2}'],
        navigateFallback: '/index.html',
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        runtimeCaching: [
          {
            // remote portfolio photos: cached after the first view so they work offline
            urlPattern: ({ url }) => /googleusercontent\.com|fbcdn\.net|gstatic\.com/.test(url.hostname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'harith-remote-photos',
              expiration: { maxEntries: 90, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
})
