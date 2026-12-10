import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { PROFILE, PORTRAITS } from '../data/photos'
import { TELEGRAM, EMAIL } from '../data/contact'
import Img from '../components/Img'
import Icon from '../components/Icon'
import { PageHead, Reveal } from '../components/Bits'

export default function About() {
  const { t } = useApp()
  useSEO('about', '/about')
  return (
    <main>
      <PageHead title={t.about.title} sub={t.about.role} />
      <div className="wrap about">
        <Reveal className="about-media">
          <div className="fx">
            <Img srcs={[PROFILE[0].local, PROFILE[0].remote, PORTRAITS[1]?.full]} alt="Harith P. Sothik, photographer" eager />
            <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
            <span className="fx-tag">f/1.8 · 1/250 · ISO 100</span>
          </div>
          <div className="fx fx-small">
            <Img srcs={[PROFILE[2].local, PROFILE[2].remote, PORTRAITS[2]?.full]} alt="Harith behind the camera" />
          </div>
        </Reveal>

        <Reveal className="about-copy">
          <p className="lead">{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <h3>{t.about.skills}</h3>
          <ul className="chips">{t.about.skillList.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
      </div>

      <div className="wrap two">
        <Reveal className="panel">
          <Icon name="tiktok" size={22} />
          <h3>{t.about.tutorialsTitle}</h3>
          <p>{t.about.tutorialsText}</p>
          <a className="btn btn-line" href="https://www.tiktok.com/@harithsothik" target="_blank" rel="noopener noreferrer">{t.about.watch} <Icon name="out" size={15} /></a>
        </Reveal>
        <Reveal className="panel">
          <Icon name="send" size={22} />
          <h3>{t.about.collabTitle}</h3>
          <p>{t.about.collabText}</p>
          <div className="row">
            <a className="btn btn-solid" href={TELEGRAM} target="_blank" rel="noopener noreferrer">{t.about.message}</a>
            <a className="btn btn-line" href={`mailto:${EMAIL}`}>{t.contact.email}</a>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
