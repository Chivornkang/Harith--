import { Link } from 'react-router-dom'
import { useApp } from '../ctx'
import { SOCIALS, EMAIL, PHONE, PHONE_TEL } from '../data/contact'
import Icon from './Icon'
import FlashIcon from './FlashIcon'

export default function Footer() {
  const { t } = useApp()
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="f-brand">
          <Link to="/" className="brand f-logo"><FlashIcon size={24} /><span className="brand-name">{t.brand}</span></Link>
          <p>{t.footer.tag}</p>
        </div>
        <div>
          <h4>{t.nav.contact}</h4>
          <ul className="f-contact">
            <li><a href={`mailto:${EMAIL}`}><Icon name="mail" size={15} /> {EMAIL}</a></li>
            <li><a href={`tel:${PHONE_TEL}`}><Icon name="phone" size={15} /> {PHONE}</a></li>
          </ul>
        </div>
        <div>
          <h4>{t.footer.explore}</h4>
          <ul>
            <li><Link to="/works">{t.nav.works}</Link></li>
            <li><Link to="/shop">{t.nav.shop}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t.footer.follow}</h4>
          <ul className="f-social">
            {SOCIALS.map((s) => (
              <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} size={15} /> {s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap f-bottom">
        <span>© {year} Harith P. Sothik. {t.footer.rights}</span>
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t.footer.top} <Icon name="up" size={14} />
        </button>
      </div>
    </footer>
  )
}
