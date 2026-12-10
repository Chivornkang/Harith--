import { Link } from 'react-router-dom'
import { useReveal } from '../hooks'
import Icon from './Icon'

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useReveal()
  return <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>
}

export function SectionHead({ id, eyebrow, title, sub, to, toLabel }) {
  return (
    <Reveal className="sec-head" id={id}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </div>
      {to && <Link to={to} className="btn btn-line btn-sm">{toLabel} <Icon name="arrow" size={15} /></Link>}
    </Reveal>
  )
}

export function PageHead({ title, sub, children }) {
  return (
    <div className="page-head wrap">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
      {children}
    </div>
  )
}
