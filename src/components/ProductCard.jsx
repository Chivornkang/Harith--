import { useState } from 'react'
import { useApp } from '../ctx'
import { photosOf } from '../data/photos'
import { TELEGRAM } from '../data/contact'
import Img from './Img'
import Icon from './Icon'

export default function ProductCard({ p }) {
  const { t, lang } = useApp()
  const [open, setOpen] = useState(false)
  const [cat, n] = p.cover
  const cover = photosOf(cat)[n]
  const off = Math.round((1 - p.sale / p.price) * 100)
  const title = p.title[lang]
  const buy = `${TELEGRAM}?text=${encodeURIComponent(`Hi Harith, I want to buy: ${p.title.en}`)}`

  return (
    <article className="card">
      <div className="card-cover">
        {cover && <Img srcs={[cover.thumb, cover.full]} alt={p.title.en} />}
        <span className="tag">{t.shop.tags[p.kind]}</span>
        <span className="off">-{off}%</span>
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        <p className="note">{p.note[lang]}</p>

        <div className={`desc ${open ? 'open' : ''}`}>
          <div><p>{p.desc[lang]}</p></div>
        </div>
        <button type="button" className="more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? t.shop.hide : t.shop.details} <Icon name={open ? 'minus' : 'plus'} size={14} />
        </button>

        <div className="price-row">
          <div>
            <span className="price-label">{t.shop.special}</span>
            <strong className="price">${p.sale}</strong>
          </div>
          <div>
            <span className="price-label">{t.shop.full}</span>
            <s className="price-old">${p.price}</s>
          </div>
        </div>

        <a className="btn btn-solid btn-block" href={buy} target="_blank" rel="noopener noreferrer">
          {t.shop.buy} <Icon name="out" size={16} />
        </a>
      </div>
    </article>
  )
}
