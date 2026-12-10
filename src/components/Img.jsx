import { useState } from 'react'

/** Image that walks through a list of fallback sources and shows a skeleton while loading. */
export default function Img({ srcs, alt, className = '', eager = false, onLoad, style }) {
  const list = Array.isArray(srcs) ? srcs.filter(Boolean) : [srcs]
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(false)
  const failed = i >= list.length
  return (
    <span className={`img ${ok ? 'is-ok' : ''} ${failed ? 'is-fail' : ''} ${className}`} style={style}>
      {!failed && (
        <img
          key={list[i]}
          src={list[i]}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
          referrerPolicy="no-referrer"
          onLoad={(e) => { setOk(true); onLoad && onLoad(e) }}
          onError={() => { setOk(false); setI((n) => n + 1) }}
        />
      )}
    </span>
  )
}
