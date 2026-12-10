import { useCallback, useEffect, useState } from 'react'
import { useApp } from '../ctx'
import Img from './Img'
import Icon from './Icon'

/** Gallery-wall: framed prints with a mat, hanging at varied sizes. Click opens the lightbox. */
export default function Gallery({ photos, label }) {
  const { t } = useApp()
  const [idx, setIdx] = useState(-1)
  const close = useCallback(() => setIdx(-1), [])
  const step = useCallback((d) => setIdx((i) => (i < 0 ? i : (i + d + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (idx < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [idx, close, step])

  // preload neighbours of the open photo
  useEffect(() => {
    if (idx < 0) return
    ;[1, -1].forEach((d) => { const p = photos[(idx + d + photos.length) % photos.length]; if (p) new Image().src = p.full })
  }, [idx, photos])

  const [touch, setTouch] = useState(null)

  return (
    <>
      <div className="wall">
        {photos.map((p, i) => (
          <figure className="frame" key={p.id} style={{ '--d': `${(i % 6) * 60}ms` }}>
            <button type="button" className="frame-btn" onClick={() => setIdx(i)} aria-label={`${label || 'Photo'} ${i + 1}`}>
              <Img srcs={[p.thumb, p.full]} alt={`${label || 'Photography'} by Harith — ${i + 1}`} />
              <span className="plaque">
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{label}</span>
              </span>
            </button>
          </figure>
        ))}
      </div>

      {idx >= 0 && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          onClick={close}
          onTouchStart={(e) => setTouch(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch == null) return
            const dx = e.changedTouches[0].clientX - touch
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            setTouch(null)
          }}
        >
          <button className="lb-btn lb-close" onClick={close} aria-label={t.lightbox.close}><Icon name="close" size={20} /></button>
          {photos.length > 1 && (
            <>
              <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label={t.lightbox.prev}><Icon name="left" size={22} /></button>
              <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label={t.lightbox.next}><Icon name="right" size={22} /></button>
            </>
          )}
          <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
            <Img key={photos[idx].id} srcs={[photos[idx].full, photos[idx].thumb]} alt={`${label} by Harith`} eager className="lb-img" />
          </div>
          <div className="lb-count">{idx + 1} / {photos.length}</div>
        </div>
      )}
    </>
  )
}
