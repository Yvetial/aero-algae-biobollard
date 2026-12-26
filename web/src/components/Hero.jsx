import { Leaf, ArrowUpRight, Ruler, Droplets, Dna, SunMedium } from 'lucide-react'
import { METRICS } from '../data.js'

const badges = [
  { icon: Ruler, label: 'Dimensi', ...METRICS.dim },
  { icon: Droplets, label: 'Volume Kultur', ...METRICS.vol },
  { icon: Dna, label: 'Spesies', ...METRICS.species },
  { icon: SunMedium, label: 'Sumber Energi', ...METRICS.energy },
]

export default function Hero({ onExplore }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute top-40 -left-32 h-[360px] w-[360px] rounded-full bg-lime-200/40 blur-3xl" />
        <div className="absolute inset-0 grid-paper opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-10 pb-8 sm:px-8 lg:pt-16">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-chl-light px-3 py-1 text-xs font-semibold text-chl-deep">
            <Leaf className="h-3.5 w-3.5" /> Nature-Based Solution
          </span>
          <span className="mono rounded-full border border-line bg-white/70 px-3 py-1 text-[11px] text-ink-soft">
            Annular Photobioreactor · Tropical Urban
          </span>
        </div>

        <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              AERO-ALGAE
              <span className="block bg-gradient-to-r from-chl-deep via-chl to-emerald-400 bg-clip-text text-transparent">
                Smart Bio-Bollard
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Solusi <em className="font-medium text-ink">komplementer</em> untuk <span className="font-medium text-ink">grey infrastructure</span> tropis —
              trotoar sempit, bawah underpass flyover, dan koridor utilitas. Satu bollard anular
              berisi <em className="font-medium text-ink">Chlorella sorokiniana</em> yang termotoleran, menyerap CO₂ dan polutan,
              meredam <span className="font-medium text-ink">Urban Heat Island</span>, sekaligus memproduksi biomassa hulu
              <span className="font-medium text-ink"> cosmetic-grade</span> lewat jaringan sensor AIoT–LoRaWAN.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onExplore('simulasi')}
                className="focus-ring group inline-flex items-center gap-2 rounded-xl bg-chl-deep px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-chl"
              >
                Jalankan Simulasi Real-Time
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => onExplore('rancangan')}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-chl hover:text-chl-deep"
              >
                Lihat Rancangan Desain
              </button>
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {badges.map((b) => (
                <div key={b.label} className="glass flex items-start gap-3 rounded-2xl p-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-chl-light text-chl-deep">
                    <b.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">{b.label}</dt>
                    <dd className="mono mt-0.5 text-sm font-semibold break-words text-ink">{b.value}</dd>
                    <dd className="mt-0.5 text-xs leading-snug text-ink-mute">{b.sub}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="glass relative mx-auto w-full max-w-sm rounded-[28px] p-6 sm:p-8">
            <div className="mono absolute top-5 left-5 text-[10px] tracking-widest text-ink-mute uppercase">AERO-ALGAE / unit A-01</div>
            <HeroBollard />
            <div className="mt-4 flex items-center justify-between text-xs text-ink-mute">
              <span className="mono">Ø 30 cm · H 100 cm</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="aqi-pulse h-2 w-2 rounded-full bg-chl" /> Live · LoRaWAN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroBollard() {
  return (
    <svg viewBox="0 0 240 320" className="float-y mx-auto h-auto w-full max-w-[230px]" role="img" aria-label="Ilustrasi bollard AERO-ALGAE">
      <defs>
        <linearGradient id="heroAlgae" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="55%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id="heroGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".7" />
          <stop offset="30%" stopColor="#ffffff" stopOpacity=".05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity=".35" />
        </linearGradient>
        <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C084FC" stopOpacity=".55" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
        </radialGradient>
        <clipPath id="heroClip"><path d="M62 34 h116 v246 a10 10 0 0 1 -10 10 h-96 a10 10 0 0 1 -10 -10 z" /></clipPath>
      </defs>

      <ellipse cx="120" cy="300" rx="72" ry="10" fill="#18201D" opacity=".12" />

      <rect x="70" y="286" width="100" height="14" rx="4" fill="#334155" />
      <rect x="92" y="276" width="56" height="14" rx="3" fill="#475569" />

      <g clipPath="url(#heroClip)">
        <rect x="62" y="34" width="116" height="256" fill="#F0FDF4" />
        <rect x="62" y="78" width="116" height="212" fill="url(#heroAlgae)" />
        <circle cx="120" cy="160" r="90" fill="url(#heroGlow)" className="led-glow" />
        {[...Array(9)].map((_, i) => (
          <circle key={i} cx={78 + ((i * 37) % 84)} cy={270 - i * 19} r={1.6 + (i % 3)} fill="#fff" opacity=".55" />
        ))}
        <rect x="62" y="34" width="116" height="256" fill="url(#heroGlass)" />
      </g>
      <path d="M62 34 v246 a10 10 0 0 0 10 10 h96 a10 10 0 0 0 10 -10 v-246" fill="none" stroke="#0F172A" strokeOpacity=".55" strokeWidth="2" />
      <path d="M64 78 h112" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />

      <path d="M58 34 q62 -22 124 0 v14 h-124 z" fill="#1F2937" />
      <path d="M58 34 q62 -22 124 0" fill="none" stroke="#0F172A" strokeWidth="2" />
      <rect x="58" y="48" width="124" height="14" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="58" y="64" width="124" height="12" rx="4" fill="#16A34A" className="aqi-pulse" />
      <rect x="58" y="64" width="124" height="12" rx="4" fill="none" stroke="#0F172A" strokeOpacity=".35" />
    </svg>
  )
}
