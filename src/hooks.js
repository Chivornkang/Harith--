import { useEffect, useRef, useState } from 'react'
import { useApp } from './ctx'

const SITE = 'https://harithsothik.com'

function setMeta(sel, attr, value) {
  let el = document.head.querySelector(sel)
  if (!el) {
    el = document.createElement(sel.startsWith('link') ? 'link' : 'meta')
    const m = sel.match(/\[(.+?)="(.+?)"\]/)
    if (m) el.setAttribute(m[1], m[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/** Per-page title, description, canonical and Open Graph tags (follows language). */
export function useSEO(key, path = '/') {
  const { t } = useApp()
  const [title, desc] = t.seo[key]
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'content', desc)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', desc)
    setMeta('meta[property="og:url"]', 'content', SITE + path)
    setMeta('link[rel="canonical"]', 'href', SITE + path)
  }, [title, desc, path])
}

/** Adds .in to elements when they scroll into view. */
export function useReveal() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return [ref, seen]
}
