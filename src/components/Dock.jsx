import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useApp } from '../ctx'
import { CATEGORIES } from '../data/photos'
import Icon from './Icon'
import FlashIcon from './FlashIcon'

const catIcon = { prewedding: 'heart', family: 'users', kol: 'sparkles', outdoor: 'mountain', event: 'building', graduation: 'grad' }

function useCompact() {
  const q = '(max-width: 960px)'
  const [c, setC] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setC(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return c
}

export default function Dock() {
  const { t, lang, toggleLang, theme, toggleTheme } = useApp()
  const compact = useCompact()
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  const open = hover || pinned
  const [hidden, setHidden] = useState(false)
  const loc = useLocation()
  const wrap = useRef(null)
  const timer = useRef(null)

  useEffect(() => { setHover(false); setPinned(false) }, [loc.pathname, compact])
  useEffect(() => {
    const closeAll = () => { setHover(false); setPinned(false) }
    const onKey = (e) => e.key === 'Escape' && closeAll()
    const onDoc = (e) => wrap.current && !wrap.current.contains(e.target) && closeAll()
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDoc)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDoc) }
  }, [])

  // hide on scroll down, show on scroll up
  const lastY = useRef(0)
  const openRef = useRef(false)
  openRef.current = open
  useEffect(() => {
    lastY.current = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY)
        const dy = y - lastY.current
        if (y < 60) setHidden(false)
        else if (dy > 6 && !openRef.current) setHidden(true)
        else if (dy < -6) setHidden(false)
        if (Math.abs(dy) > 6) lastY.current = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setHidden(false) }, [loc.pathname])

  const hoverIn = () => { clearTimeout(timer.current); if (!compact && window.matchMedia('(hover: hover)').matches) setHover(true) }
  const hoverOut = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setHover(false), 140) }
  const toggleWorks = () => { if (pinned) { setPinned(false); setHover(false) } else setPinned(true) }

  const worksActive = loc.pathname.startsWith('/works') || loc.pathname === '/about'
  const themeLabel = theme === 'dark' ? t.theme.light : t.theme.dark
  const themeBtn = (
    <button type="button" className="dk-item dk-tool" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
    </button>
  )
  const brand = (
    <Link to="/" className="brand dk-item" aria-label="Harith — home">
      <FlashIcon size={compact ? 24 : 22} />
      <span className="brand-name">{t.brand}</span>
    </Link>
  )

  /* ── tablet / phone: 4 big items, everything else inside the Works grid ── */
  if (compact) {
    const tile = (to, icon, label, extra = '') => (
      <NavLink key={to} to={to} end className={({ isActive }) => `tile ${isActive ? 'active' : ''} ${extra}`}>
        <Icon name={icon} size={22} /><span>{label}</span>
      </NavLink>
    )
    return (
      <header className={`dock-wrap is-compact ${hidden && !open ? 'is-hidden' : ''}`} ref={wrap}>
        <nav className="dock" aria-label="Main">
          {brand}
          <button
            type="button"
            className={`dk-item dk-big ${worksActive || open ? 'active' : ''}`}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={toggleWorks}
          >
            <span className="dk-label">{t.nav.works}</span>
            <Icon name="down" size={15} className="caret" />
          </button>
          <NavLink to="/contact" className={({ isActive }) => `dk-item dk-big ${isActive ? 'active' : ''}`}>
            <span className="dk-label">{t.nav.contact}</span>
          </NavLink>
          {themeBtn}
        </nav>

        <div className={`scrim ${open ? 'show' : ''}`} aria-hidden="true" onClick={() => { setPinned(false); setHover(false) }} />
        <div className={`grid-menu ${open ? 'show' : ''}`} role="menu" aria-label={t.nav.works}>
          <p className="gm-title">{t.nav.works}</p>
          <div className="gm-grid">
            {tile('/works', 'works', t.works.all, 'tile-wide')}
            {CATEGORIES.map((c) => tile(`/works/${c}`, catIcon[c], t.catsShort[c]))}
            {tile('/about', 'about', t.nav.about, 'tile-wide')}
          </div>
          <p className="gm-title">{t.dock.more}</p>
          <div className="gm-grid">
            {tile('/', 'home', t.nav.home)}
            {tile('/shop', 'shop', t.nav.shop)}
            <button type="button" className="tile" onClick={toggleLang} aria-label={t.lang.label}>
              <Icon name="globe" size={22} /><span>{lang === 'en' ? 'ភាសាខ្មែរ' : 'English'}</span>
            </button>
          </div>
        </div>
      </header>
    )
  }

  /* ── desktop dock ── */
  const item = (to, key, icon, end) => (
    <NavLink to={to} end={end} className={({ isActive }) => `dk-item ${isActive ? 'active' : ''}`}>
      <Icon name={icon} size={18} />
      <span className="dk-label">{t.nav[key]}</span>
    </NavLink>
  )
  return (
    <header className={`dock-wrap ${hidden && !open ? 'is-hidden' : ''}`} ref={wrap}>
      <nav className="dock" aria-label="Main">
        {brand}
        <span className="dk-sep" />
        {item('/', 'home', 'home', true)}

        <div className="dk-drop" onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <button
            type="button"
            className={`dk-item ${worksActive ? 'active' : ''} ${open ? 'open' : ''}`}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={toggleWorks}
          >
            <Icon name="works" size={18} />
            <span className="dk-label">{t.nav.works}</span>
            <Icon name="down" size={14} className="caret" />
          </button>
          <div className={`menu ${open ? 'show' : ''}`} role="menu">
            <Link to="/works" role="menuitem" className="mi mi-all">
              <Icon name="works" size={16} /> <span>{t.works.all}</span>
              <Icon name="arrow" size={14} className="mi-go" />
            </Link>
            {CATEGORIES.map((c) => (
              <Link key={c} to={`/works/${c}`} role="menuitem" className="mi">
                <Icon name={catIcon[c]} size={16} /> <span>{t.cats[c]}</span>
                <Icon name="arrow" size={14} className="mi-go" />
              </Link>
            ))}
            <Link to="/about" role="menuitem" className="mi mi-about">
              <Icon name="about" size={16} /> <span>{t.nav.about}</span>
              <Icon name="arrow" size={14} className="mi-go" />
            </Link>
          </div>
        </div>

        {item('/shop', 'shop', 'shop')}
        {item('/contact', 'contact', 'contact')}

        <span className="dk-sep" />
        <button type="button" className="dk-item dk-tool" onClick={toggleLang} aria-label={t.lang.label} title={t.lang.label}>
          <Icon name="globe" size={17} />
          <span className="dk-label lang-label">{lang === 'en' ? 'ខ្មែរ' : 'EN'}</span>
        </button>
        {themeBtn}
      </nav>
    </header>
  )
}
