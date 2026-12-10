import {
  Camera, Home, LayoutGrid, UserRound, ShoppingBag, Info, Mail, Phone, Send, Facebook, Instagram, Youtube,
  Sun, Moon, ChevronDown, ChevronRight, ChevronLeft, X, ArrowUpRight, ArrowRight, Pin, Globe, Plus, Minus, Heart, Users, Sparkles,
  Mic2, Building2, GraduationCap, Mountain, ArrowUp,
} from 'lucide-react'

const TikTok = ({ size = 20, strokeWidth = 2, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M14 3v11.2a3.8 3.8 0 1 1-3.8-3.8" />
    <path d="M14 3c.4 2.6 2 4.2 5 4.4" />
  </svg>
)

const map = {
  camera: Camera, home: Home, works: LayoutGrid, portrait: UserRound, shop: ShoppingBag, about: Info, contact: Mail,
  mail: Mail, phone: Phone, send: Send, facebook: Facebook, instagram: Instagram, youtube: Youtube, tiktok: TikTok,
  pinterest: Pin, sun: Sun, moon: Moon, down: ChevronDown, right: ChevronRight, left: ChevronLeft, close: X,
  out: ArrowUpRight, arrow: ArrowRight, globe: Globe, plus: Plus, minus: Minus, heart: Heart, users: Users, sparkles: Sparkles,
  mic: Mic2, building: Building2, grad: GraduationCap, mountain: Mountain, up: ArrowUp,
}

export default function Icon({ name, size = 18, ...p }) {
  const C = map[name] || Camera
  return <C size={size} strokeWidth={1.75} aria-hidden="true" {...p} />
}
