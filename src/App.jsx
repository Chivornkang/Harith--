import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Dock from './components/Dock'
import Footer from './components/Footer'
import Home from './pages/Home'
import Works from './pages/Works'
import Portrait from './pages/Portrait'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Dock />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<Works />} />
        <Route path="/works/:cat" element={<Works />} />
        <Route path="/portrait" element={<Portrait />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  )
}
