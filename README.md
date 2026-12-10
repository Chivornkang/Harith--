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

## Optional: bundle the old online photos
(only needed for folders you leave empty)
Photos currently load from the harithsothik.com image CDN and are cached after the first view.
To bundle them inside the site:
```bash
npm run fetch-images    # downloads all photos to /public/photos and writes src/data/localMap.json
npm run build
```
The script lists any image that fails to download.

## Your photos (local folders)
Put photos in `public/images/<folder>/` — any file names, shown in number order:

```
public/images/profile/      profile1.png  profile2.png  profile3.png …   (hero, home, about)
public/images/prewedding/   prewedding1.jpg  prewedding2.jpg …
public/images/family/  kol/  outdoor/  event/  graduation/  portrait/
public/images/og.jpg        1200x630 link-preview image (optional)
```
jpg, png, webp and avif all work (JPG/WebP ~1800px wide is fastest). The dev server reloads when you add files.
An empty folder falls back to the old online photos. Everything in `public/images` is cached for offline use.

## Edit content
- Text (EN/KH): `src/i18n.js`
- Shop products and prices: `src/data/products.js` (sample items)
- Contact links: `src/data/contact.js`
