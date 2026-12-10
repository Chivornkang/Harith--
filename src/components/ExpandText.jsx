import { useEffect, useState } from 'react'
import { useApp } from '../ctx'
import Icon from './Icon'

/** First paragraph always visible; the rest opens with "Read more" and closes with "Show less". */
export default function ExpandText({ text }) {
  const { t } = useApp()
  const [open, setOpen] = useState(false)
  useEffect(() => { setOpen(false) }, [text])
  const [first, ...rest] = text.split(/\n\s*\n/)
  const more = rest.join('\n\n')
  return (
    <div className="xtext">
      <p className="x-first">{first}</p>
      {more && (
        <>
          <div className={`x-rest ${open ? 'open' : ''}`} aria-hidden={!open}>
            <div><p>{more}</p></div>
          </div>
          <button type="button" className="xbtn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? t.works.less : t.works.more} <Icon name="down" size={14} />
          </button>
        </>
      )}
    </div>
  )
}
