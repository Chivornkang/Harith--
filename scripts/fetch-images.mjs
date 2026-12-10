// Downloads every portfolio photo into /public/photos so the site no longer depends on the Google CDN.
// Usage:  npm run fetch-images   then   npm run build
// It writes src/data/localMap.json (id → /photos/xxx.jpg). Photos that fail are reported and stay remote.
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = await readFile(path.join(root, 'src/data/photos.js'), 'utf8')
const ids = [...src.matchAll(/^\s+'(APXyLQ[^']+)',?$/gm)].map((m) => m[1])
const BASE = 'https://lh7-us.googleusercontent.com/sitesv-images-rt/'

const keyOf = (id) => {
  let h = 5381
  for (let i = 0; i < id.length; i++) h = ((h << 5) + h + id.charCodeAt(i)) >>> 0
  return h.toString(36)
}

const outDir = path.join(root, 'public/photos')
await mkdir(outDir, { recursive: true })
const map = {}
let fail = 0
for (const [n, id] of ids.entries()) {
  const key = keyOf(id)
  try {
    const res = await fetch(`${BASE}${id}=w1800`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await writeFile(path.join(outDir, `${key}.jpg`), Buffer.from(await res.arrayBuffer()))
    map[key] = `/photos/${key}.jpg`
    console.log(`✓ ${n + 1}/${ids.length}`)
  } catch (e) {
    fail++
    console.warn(`✗ ${n + 1}/${ids.length} ${id.slice(0, 24)}… ${e.message}`)
  }
}
await writeFile(path.join(root, 'src/data/localMap.json'), JSON.stringify(map, null, 2))
console.log(`\nDone: ${ids.length - fail} saved, ${fail} failed.`)
