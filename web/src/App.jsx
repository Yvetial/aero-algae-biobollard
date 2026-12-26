import { useEffect, useState } from 'react'
import { Leaf, ArrowUp } from 'lucide-react'
import Hero from './components/Hero.jsx'
import Blueprint from './components/Blueprint.jsx'
import Simulator from './components/Simulator.jsx'
import Impact from './components/Impact.jsx'
import Comparison from './components/Comparison.jsx'

const NAV = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'rancangan', label: 'Rancangan' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'dampak', label: 'Dampak' },
  { id: 'adopsi', label: 'Adopsi' },
]

export default function App() {
  const [active, setActive] = useState('beranda')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const positions = NAV.map((n) => {
        const el = document.getElementById(n.id)
        return { id: n.id, top: el ? el.getBoundingClientRect().top - 110 : Infinity }
      })
      const current = positions.filter((p) => p.top <= 0).pop() ?? positions[0]
      setActive(current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen">
      {/* NAV */}
      <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'glass border-b border-line' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <button onClick={() => go('beranda')} className="focus-ring flex items-center gap-2 rounded-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-chl-deep text-white"><Leaf className="h-4.5 w-4.5" /></span>
            <span className="leading-none">
              <span className="block text-sm font-bold tracking-tight text-ink">AERO-ALGAE</span>
              <span className="mono block text-[9px] tracking-widest text-ink-mute uppercase">Smart Bio-Bollard</span>
            </span>
          </button>

          <nav className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white/60 p-1 ring-1 ring-line">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={`focus-ring shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active === n.id ? 'bg-chl-deep text-white shadow' : 'text-ink-soft hover:text-chl-deep'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main id="beranda">
        <Hero onExplore={go} />
        <SectionDivider />
        <Blueprint />
        <SectionDivider />
        <Simulator />
        <SectionDivider />
        <Impact />
        <SectionDivider />
        <Comparison />
      </main>

      <footer className="mt-6 border-t border-line bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-chl-deep text-white"><Leaf className="h-4.5 w-4.5" /></span>
              <span className="text-sm font-bold text-ink">AERO-ALGAE · Smart Bio-Bollard</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Nature-Based Solution untuk trotoar tropis: Annular Photobioreactor berbasis <em>Chlorella sorokiniana</em>,
              jaringan sensor AIoT–LoRaWAN, dan model Adopt-a-Bollard untuk komunitas.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <div className="text-[11px] font-semibold tracking-widest text-ink-mute uppercase">Spesifikasi Kunci</div>
              <ul className="mono mt-2 space-y-1 text-xs text-ink-soft">
                <li>Ø 30 × 100 cm · 25,3 L</li>
                <li>Light path 5 cm · S/V 40 m⁻¹</li>
                <li>Target 374 Wh/hari/unit</li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-semibold tracking-widest text-ink-mute uppercase">Navigasi</div>
              <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                {NAV.map((n) => (
                  <li key={n.id}><button onClick={() => go(n.id)} className="focus-ring hover:text-chl-deep">{n.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-semibold tracking-widest text-ink-mute uppercase">Status</div>
              <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                <li className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chl aqi-pulse" /> Prototipe Konsep v4</li>
                <li>Data bersifat proyeksi ilmiah</li>
                <li>Butuh validasi lapangan</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-line px-5 py-4 text-[11px] text-ink-mute sm:flex-row sm:px-8">
          <span>© 2026 AERO-ALGAE. Nature-Based Solutions for Tropical Urban Corridors.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="focus-ring inline-flex items-center gap-1 font-semibold text-chl-deep hover:underline">
            Kembali ke atas <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  )
}

function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />
    </div>
  )
}
