import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { EMAIL, PHONE, PHONE_TEL, TELEGRAM } from '../data/contact'
import Icon from '../components/Icon'
import { PageHead, Reveal } from '../components/Bits'

export default function Contact() {
  const { t } = useApp()
  useSEO('contact', '/contact')

  const tiles = [
    { icon: 'mail', label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: 'phone', label: t.contact.phone, value: PHONE, href: `tel:${PHONE_TEL}` },
    { icon: 'send', label: t.contact.telegram, value: 't.me/harithsothik', href: TELEGRAM, ext: true },
    { icon: 'facebook', label: t.contact.facebook, value: 'Harith - ហាឫទ្ធិ', href: 'https://www.facebook.com/creativeharith/', ext: true, alt: { label: 'Harith P. Sothik', href: 'https://www.facebook.com/harithsothik/' } },
  ]

  return (
    <main>
      <PageHead title={t.contact.title} sub={t.contact.sub} />
      <div className="wrap">
        <div className="contact-grid">
          {tiles.map((x, i) => (
            <Reveal key={x.label} className="ct" style={{ '--d': `${i * 70}ms` }}>
              <a className="ct-main" href={x.href} {...(x.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="ct-icon"><Icon name={x.icon} size={24} /></span>
                <small>{x.label}</small>
                <strong>{x.value.includes('@') ? <>{x.value.split('@')[0]}<wbr />@{x.value.split('@')[1]}</> : x.value}</strong>
                <Icon name="out" size={16} className="go" />
              </a>
              {x.alt && (
                <a className="ct-alt" href={x.alt.href} target="_blank" rel="noopener noreferrer">
                  {x.alt.label} <Icon name="out" size={13} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  )
}
