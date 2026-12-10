# Harith — Photography Website

React + Vite, installable PWA (works offline), ready for Vercel.
Black & white, red/blue highlights, 5px radius everywhere, dark/light, Khmer/English.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs /dist
npm run preview    # test the production build (+ offline mode)
```

## Deploy to Vercel
Push to GitHub and import the repo in Vercel (framework: Vite). `vercel.json` already handles page refresh on /works, /shop …
Then set your real domain in: `index.html`, `public/sitemap.xml`, `public/robots.txt`, `src/hooks.js` (SITE).

## Make it fully offline (recommended before deploying)
Photos currently load from the harithsothik.com image CDN and are cached after the first view.
To bundle them inside the site:
```bash
npm run fetch-images    # downloads all photos to /public/photos and writes src/data/localMap.json
npm run build
```
The script lists any image that fails to download.

## Your photos
- Profile photos: put `harith-1.jpg`, `harith-2.jpg`, `harith-3.jpg` in `public/images/` (the Facebook links expire, local files are used first).
- Link preview image: add `public/images/og.jpg` (1200×630).
- Works photos: `src/data/photos.js`. Prewedding and Family are one gallery on the old site, so they are split 3/3 — move ids between the arrays.

## Edit content
- Text (EN/KH): `src/i18n.js`
- Shop products and prices: `src/data/products.js` (sample items)
- Contact links: `src/data/contact.js`
