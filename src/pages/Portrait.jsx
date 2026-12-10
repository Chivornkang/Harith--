import { useApp } from '../ctx'
import { useSEO } from '../hooks'
import { PORTRAITS } from '../data/photos'
import Gallery from '../components/Gallery'
import { PageHead } from '../components/Bits'

export default function Portrait() {
  const { t } = useApp()
  useSEO('portrait', '/portrait')
  return (
    <main>
      <PageHead title={t.portrait.title} sub={t.portrait.sub} />
      <div className="wrap"><Gallery photos={PORTRAITS} label={t.nav.portrait} /></div>
    </main>
  )
}
