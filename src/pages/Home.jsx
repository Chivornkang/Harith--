import { Link } from 'react-router-dom'
import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { CATEGORIES, PORTRAITS, profile, photosOf } from '../data/photos'
import { PRODUCTS } from '../data/products'
import { EMAIL, TELEGRAM, SOCIALS } from '../data/contact'
import Hero from '../components/Hero'
import Img from '../components/Img'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { Reveal, SectionHead } from '../components/Bits'

export default function Home() {
  const { t } = useApp()
  useSEO('home', '/')
  return (
    <>
      <Hero />

      {/* WORKS */}
      <section className="section wrap">
        <SectionHead id="works" eyebrow="01" title={t.sections.worksTitle} sub={t.sections.worksSub} to="/works" toLabel={t.sections.viewAll} />
        <div className="cat-grid">
          {CATEGORIES.map((c, i) => {
            const ph = photosOf(c)
            const cover = ph[0]
            return (
              <Reveal key={c} className="cat-card-wrap" style={{ '--d': `${i * 70}ms` }}>
                <Link to={`/works/${c}`} className="cat-card">
                  <Img srcs={[cover?.thumb, cover?.full]} alt={`${t.cats[c]} photography by Harith`} />
                  <span className="cat-info">
                    <b>{t.catsShort[c]}</b>
                    <small>{ph.length} {t.sections.photos}</small>
                  </span>
                  <span className="cat-go"><Icon name="arrow" size={16} /></span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* PORTRAIT */}
      <section className="section wrap">
        <SectionHead eyebrow="02" title={t.sections.portraitTitle} sub={t.sections.portraitSub} to="/portrait" toLabel={t.sections.viewAll} />
        <div className="strip">
          {PORTRAITS.slice(0, 5).map((p, i) => (
            <Reveal key={p.id} className="strip-item" style={{ '--d': `${i * 70}ms` }}>
              <Link to="/portrait"><Img srcs={[p.thumb, p.full]} alt={`${t.nav.portrait} by Harith — ${i + 1}`} /></Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SHOP */}
      <section className="section wrap">
        <SectionHead eyebrow="03" title={t.sections.shopTitle} sub={t.sections.shopSub} to="/shop" toLabel={t.sections.viewAll} />
        <div className="cards">
          {PRODUCTS.slice(0, 3).map((p) => <Reveal key={p.id}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section wrap">
        <SectionHead eyebrow="04" title={t.sections.aboutTitle} to="/about" toLabel={t.sections.seeMore} />
        <Reveal className="about-teaser">
          <Link to="/about" className="about-photo">
            <Img srcs={[profile(1).local, profile(1).remote, PORTRAITS[0]?.full]} alt="Harith P. Sothik" />
          </Link>
          <div>
            <h3>{t.about.role}</h3>
            <p>{t.about.p1}</p>
            <ul className="chips">{t.about.skillList.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="section wrap">
        <Reveal className="cta">
          <div>
            <p className="eyebrow">05</p>
            <h2>{t.sections.contactTitle}</h2>
            <p className="sub">{t.sections.contactSub}</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-solid" href={TELEGRAM} target="_blank" rel="noopener noreferrer"><Icon name="send" size={16} /> Telegram</a>
            <a className="btn btn-line" href={`mailto:${EMAIL}`}><Icon name="mail" size={16} /> {t.contact.email}</a>
            <Link className="btn btn-line" to="/contact">{t.nav.contact}</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
