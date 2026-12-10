import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
import { PageHead, Reveal } from '../components/Bits'

export default function Shop() {
  const { t } = useApp()
  useSEO('shop', '/shop')
  return (
    <main>
      <PageHead title={t.shop.title} sub={t.shop.sub} />
      <div className="wrap">
        <div className="cards">
          {PRODUCTS.map((p) => <Reveal key={p.id}><ProductCard p={p} /></Reveal>)}
        </div>
        <div className="howto">
          <Icon name="shop" size={20} />
          <div>
            <h3>{t.shop.how}</h3>
            <p>{t.shop.howText}</p>
          </div>
        </div>
      </div>
    </main>
  )
}
