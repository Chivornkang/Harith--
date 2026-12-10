import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../ctx'
import { PROFILE, photosOf } from '../data/photos'
import Img from './Img'
import Icon from './Icon'

// last-resort fallbacks if profile links are expired
const FALLBACK = photosOf('portrait').map((p) => p.full)

const SETTINGS = [
  { f: 'f/1.8', s: '1/250', iso: 100 },
  { f: 'f/2.8', s: '1/500', iso: 200 },
  { f: 'f/1.4', s: '1/160', iso: 100 },
]

export default function Hero() {
  const { t } = useApp()
  const [i, setI] = useState(0)
  const [flash, setFlash] = useState(false)
  const [count, setCount] = useState(12)
  const [lock, setLock] = useState(true)
  const stage = useRef(null)

  // focus-hunt animation on load
  useEffect(() => {
    const a = setTimeout(() => setLock(true), 1100)
    return () => clearTimeout(a)
  }, [])

  const shoot = () => {
    if (flash) return
    setFlash(true)
    setLock(false)
    setTimeout(() => setI((n) => (n + 1) % PROFILE.length), 140)
    setTimeout(() => { setFlash(false); setLock(true); setCount((c) => c + 1) }, 520)
  }

  const onMove = (e) => {
    const el = stage.current
    if (!el || window.matchMedia('(hover: none)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`)
  }
  const onLeave = () => {
    const el = stage.current
    if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
  }

  const cfg = SETTINGS[i % SETTINGS.length]
  const p = PROFILE[i]

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="kicker"><span className="rec" /> {t.hero.kicker}</p>
        <h1 className="hero-title">{t.hero.title}</h1>
        <p className="hero-sub">{t.hero.sub}</p>
        <div className="hero-cta">
          <Link to="/works" className="btn btn-solid">{t.hero.cta1} <Icon name="arrow" size={16} /></Link>
          <Link to="/contact" className="btn btn-line">{t.hero.cta2}</Link>
        </div>
        <button type="button" className="scroll-hint" onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}>
          <span className="mouse"><i /></span> {t.hero.scroll}
        </button>
      </div>

      <div className="vf-wrap" onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="vf" ref={stage}>
          <Img
            key={i}
            srcs={[p.local, p.remote, FALLBACK[i % FALLBACK.length]]}
            alt="Harith, photographer and content creator in Cambodia"
            className="vf-photo"
            eager
          />
          <div className={`vf-flash ${flash ? 'go' : ''}`} />
          <div className="vf-hud" aria-hidden="true">
            <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
            <div className={`focus ${lock ? 'lock' : ''}`}><i /></div>
            <div className="hud-top"><span className="rec-tag"><span className="rec" />RAW</span><span>4:5</span><span className="bat" /></div>
            <div className="hud-bot">
              <span>{cfg.s}</span><span>{cfg.f}</span><span>ISO {cfg.iso}</span>
              <span className="ev"><i /><i /><i /><i className="on" /><i /><i /><i /></span>
              <span>{String(count).padStart(4, '0')}</span>
            </div>
          </div>
        </div>
        <button type="button" className={`shutter ${flash ? 'press' : ''}`} onClick={shoot} aria-label={t.hero.shoot}>
          <i />
        </button>
        <p className="shutter-tip">{t.hero.shoot}</p>
      </div>
    </section>
  )
}
