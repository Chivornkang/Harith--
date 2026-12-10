import { Link, NavLink, useParams, Navigate } from 'react-router-dom'
import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { CATEGORIES, photosOf } from '../data/photos'
import Gallery from '../components/Gallery'
import Icon from '../components/Icon'
import { PageHead, Reveal } from '../components/Bits'
import ExpandText from '../components/ExpandText'

export default function Works() {
  const { t } = useApp()
  const { cat } = useParams()
  useSEO('works', cat ? `/works/${cat}` : '/works')

  if (cat && !CATEGORIES.includes(cat)) return <Navigate to="/works" replace />

  return (
    <main>
      <PageHead title={cat ? t.cats[cat] : t.works.title} sub={cat ? undefined : t.works.sub}>
        {cat && <ExpandText text={t.catDesc[cat]} />}
      </PageHead>
      <div className="wrap">
        <nav className="chipnav" aria-label={t.nav.works}>
          <NavLink to="/works" end className={({ isActive }) => `chip ${isActive ? 'active' : ''}`}>{t.works.all}</NavLink>
          {CATEGORIES.map((c) => (
            <NavLink key={c} to={`/works/${c}`} className={({ isActive }) => `chip ${isActive ? 'active' : ''}`}>{t.catsShort[c]}</NavLink>
          ))}
        </nav>

        {cat ? (
          <Gallery key={cat} photos={photosOf(cat)} label={t.cats[cat]} />
        ) : (
          CATEGORIES.map((c) => {
            const ph = photosOf(c)
            return (
              <section className="block" key={c}>
                <Reveal className="block-head">
                  <h2>{t.cats[c]}</h2>
                  <Link to={`/works/${c}`} className="link-arrow">{t.sections.viewAll} ({ph.length}) <Icon name="arrow" size={15} /></Link>
                </Reveal>
                <Gallery photos={ph.slice(0, 6)} label={t.cats[c]} />
              </section>
            )
          })
        )}
      </div>
    </main>
  )
}
