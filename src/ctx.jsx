import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dict } from './i18n'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const read = (k, d) => {
  try { return localStorage.getItem(k) || d } catch { return d }
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => read('harith-lang', 'en'))
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang === 'km' ? 'km' : 'en')
    try { localStorage.setItem('harith-lang', lang) } catch {}
  }, [lang])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('harith-theme', theme) } catch {}
    const m = document.querySelector('meta[name="theme-color"]')
    if (m) m.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff')
  }, [theme])

  const toggleLang = useCallback(() => setLang((l) => (l === 'en' ? 'km' : 'en')), [])
  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const t = dict[lang]

  const value = useMemo(() => ({ lang, theme, t, toggleLang, toggleTheme }), [lang, theme, t, toggleLang, toggleTheme])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
