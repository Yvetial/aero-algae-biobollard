import { useState } from 'react'
import { CUTAWAY_ZONES, RADIAL_RINGS } from '../data.js'
import { MousePointerClick, Layers, ArrowDownUp } from 'lucide-react'
import SectionHead from './SectionHead.jsx'

export default function Blueprint() {
  const [view, setView] = useState('vertical')
  const [sel, setSel] = useState(view === 'vertical' ? 'culture' : 'r-culture')
  const [hover, setHover] = useState(null)

  const active = view === 'vertical'
    ? CUTAWAY_ZONES.find((z) => z.id === sel) ?? CUTAWAY_ZONES[3]
    : RADIAL_RINGS.find((r) => r.id === sel) ?? RADIAL_RINGS[6]

  const switchView = (v) => {
    setView(v)
    setSel(v === 'vertical' ? 'culture' : 'r-culture')
    setHover(null)
  }

  return (
    <section id="rancangan" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHead
        kicker="02 · Rancangan Desain"
        title="Interactive Engineering Blueprint"
        desc="Klik atau arahkan kursor ke setiap zona untuk membaca koordinat, material, dan rasional teknik. Tersedia dua tampilan: potongan vertikal (z = 0–100 cm) dan potongan radial (r = 0–15 cm)."
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        <div className="glass min-w-0 rounded-3xl p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-white/70 p-1 ring-1 ring-line">
              <ViewBtn active={view === 'vertical'} onClick={() => switchView('vertical')}>
                <ArrowDownUp className="h-4 w-4" /> Potongan Vertikal
              </ViewBtn>
              <ViewBtn active={view === 'radial'} onClick={() => switchView('radial')}>
                <Layers className="h-4 w-4" /> Potongan Radial
              </ViewBtn>
            </div>
            <span className="mono hidden items-center gap-1.5 text-[11px] text-ink-mute sm:inline-flex">
              <MousePointerClick className="h-3.5 w-3.5" /> klik zona untuk detail
            </span>
          </div>

          {view === 'vertical' ? (
            <VerticalCutaway hover={hover} setHover={setHover} sel={sel} onSelect={setSel} />
          ) : (
            <RadialSection hover={hover} setHover={setHover} sel={sel} onSelect={setSel} />
          )}
        </div>

        <aside className="glass flex min-w-0 flex-col rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-widest text-ink-mute uppercase">
            <span className="h-2 w-2 rounded-full bg-chl" /> Detail Inspector
          </div>
          <div key={active.id} className="mt-3">
            <div className="flex items-start gap-3">
              <span className="mt-1 h-9 w-1.5 shrink-0 rounded-full" style={{ background: active.color }} />
              <div>
                <h3 className="text-lg leading-tight font-bold text-ink">{active.name}</h3>
                <div className="mono mt-1 text-xs text-chl-deep">
                  {view === 'vertical'
                    ? active.z
                    : `r = ${active.rIn.toFixed(1).replace('.', ',')}–${active.rOut.toFixed(1).replace('.', ',')} cm`}
                </div>
              </div>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              {active.coords && (
                <div className="rounded-xl bg-white/70 p-3 ring-1 ring-line">
                  <dt className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Koordinat</dt>
                  <dd className="mono mt-0.5 text-ink">{active.coords}</dd>
                </div>
              )}
              <div>
                <dt className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Material / Spesifikasi</dt>
                <dd className="mt-1 text-ink-soft">{active.material}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Ringkasan</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">{active.summary}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Rasional Teknik</dt>
                <ul className="mt-1.5 space-y-2">
                  {active.rationale.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-chl" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {active.tags && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {active.tags.map((t) => (
                    <span key={t} className="mono rounded-md bg-chl-light px-2 py-0.5 text-[11px] text-chl-deep">{t}</span>
                  ))}
                </div>
              )}
            </dl>
          </div>

          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-mute">
            <strong className="text-ink-soft">Kenapa HEPA fisik + mikroalga?</strong> Filter HEPA H13 + karbon aktif menahan PM2.5,
            logam berat, dan partikel fisik yang tidak bisa diolah tanaman. Mikroalga lalu memperbaiki bagian yang tersisa:
            menyerap CO₂ bersih hasil filtrasi untuk fotosintesis — dua mekanisme berbeda yang saling melengkapi.
          </p>
        </aside>
      </div>
    </section>
  )
}

function ViewBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
        active ? 'bg-chl-deep text-white shadow' : 'text-ink-soft hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

const BUBBLES = [
  { x: 14, y: 8, r: 1.6 }, { x: 42, y: 22, r: 1.2 }, { x: 170, y: 6, r: 1.8 },
  { x: 196, y: 32, r: 1.3 }, { x: 24, y: 52, r: 1.5 }, { x: 150, y: 56, r: 1.1 },
  { x: 200, y: 64, r: 1.7 }, { x: 34, y: 38, r: 1.1 }, { x: 176, y: 42, r: 1.4 },
  { x: 90, y: 30, r: 1.0 }, { x: 120, y: 66, r: 1.3 }, { x: 70, y: 60, r: 1.0 },
]

function VerticalCutaway({ sel, hover, setHover, onSelect }) {
  const W = 600, H = 900
  const cx = 300
  const top = 80, bottom = 820
  const scale = (bottom - top) / 100
  const yOf = (z) => bottom - z * scale
  const halfW = 112
  const hoverId = hover || sel

  const zones = CUTAWAY_ZONES.map((z) => ({ ...z, zTop: 100 - z.y[0], zBot: 100 - z.y[1] }))

  return (
    <div className="relative overflow-x-auto no-scrollbar">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[460px]" role="img" aria-label="Potongan vertikal Bio-Bollard">
        <defs>
          <linearGradient id="vc-algae" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="40%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>
          <linearGradient id="vc-led" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F0ABFC" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
          <pattern id="vc-hepa" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 8 L8 0" stroke="#0EA5E9" strokeWidth="1.4" opacity=".65" />
          </pattern>
          <pattern id="vc-steel" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#E2E8F0" />
            <circle cx="2" cy="2" r=".9" fill="#94A3B8" />
          </pattern>
        </defs>

        {/* Ruler kiri */}
        <RulerZ yOf={yOf} x={56} />

        {/* Base beton */}
        <rect x={cx - halfW - 34} y={bottom + 8} width={(halfW + 34) * 2} height="26" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <text x={cx} y={bottom + 25} textAnchor="middle" fontSize="10" fill="#475569" className="mono">pelat angkur beton · 4× M12</text>

        {/* Outer shell */}
        <rect x={cx - halfW} y={yOf(100)} width={halfW * 2} height={bottom - yOf(100)} rx={16}
          fill="#F8FAFC" stroke="#0F172A" strokeOpacity=".55" strokeWidth="2.2" />

        {/* Isi kultur z15-85 */}
        <rect x={cx - halfW + 8} y={yOf(85)} width={halfW * 2 - 16} height={yOf(15) - yOf(85)} fill="url(#vc-algae)" opacity=".9" />
        <line x1={cx - halfW + 8} x2={cx + halfW - 8} y1={yOf(85)} y2={yOf(85)} stroke="#fff" strokeWidth="2" opacity=".85" />

        {/* Bubble statis */}
        {BUBBLES.map((b, i) => (
          <circle key={i} cx={cx - 46 + b.x * 0.42} cy={yOf(20 + b.y)} r={b.r} fill="#fff" opacity=".6" />
        ))}

        {/* 6 bilah LED (z 20–80): 3 pasang kiri-kanan */}
        {[1, 2, 3].map((k) => {
          const zTop = 80 - (k - 1) * 20
          const zBot = 60 - (k - 1) * 20
          return (
            <g key={k}>
              <rect x={cx - halfW + 10} y={yOf(zTop)} width={8} height={yOf(zBot) - yOf(zTop)} rx={3} fill="url(#vc-led)" />
              <rect x={cx + halfW - 18} y={yOf(zTop)} width={8} height={yOf(zBot) - yOf(zTop)} rx={3} fill="url(#vc-led)" />
            </g>
          )
        })}

        {/* Dry Bay inti kering */}
        <rect x={cx - 40} y={yOf(85)} width={80} height={yOf(15) - yOf(85)} fill="url(#vc-steel)" rx="3" />
        <rect x={cx - 40} y={yOf(85)} width={80} height={yOf(15) - yOf(85)} fill="none" stroke="#334155" strokeOpacity=".6" strokeWidth="1.5" rx="3" />
        <g fontSize="8.5" fill="#1E293B" textAnchor="middle" className="mono">
          <rect x={cx - 34} y={yOf(82)} width={68} height={yOf(75) - yOf(82)} rx="3" fill="#E2E8F0" stroke="#64748B" />
          <text x={cx} y={yOf(78)} >ESP32 + LoRaWAN</text>
          <rect x={cx - 34} y={yOf(73)} width={68} height={yOf(66) - yOf(73)} rx="3" fill="#E2E8F0" stroke="#64748B" />
          <text x={cx} y={yOf(69)}>Driver LED/Pompa</text>
          <rect x={cx - 34} y={yOf(64)} width={68} height={yOf(57) - yOf(64)} rx="3" fill="#E2E8F0" stroke="#64748B" />
          <text x={cx} y={yOf(60)}>DC-DC 24V→12V</text>
        </g>

        {/* Probe T/pH z=35 */}
        <circle cx={cx + 44} cy={yOf(35)} r="4.5" fill="#fff" stroke="#0F172A" strokeWidth="1.5" />
        <line x1={cx + 44} y1={yOf(35)} x2={cx + halfW + 6} y2={yOf(35)} stroke="#0F172A" strokeWidth="1.1" strokeDasharray="3 2" />
        {/* Probe OD z=55 */}
        <circle cx={cx - 44} cy={yOf(55)} r="4.5" fill="#fff" stroke="#0F172A" strokeWidth="1.5" />
        <line x1={cx - 44} y1={yOf(55)} x2={cx - halfW - 6} y2={yOf(55)} stroke="#0F172A" strokeWidth="1.1" strokeDasharray="3 2" />

        {/* Magnetic wiper ring */}
        <rect x={cx - halfW + 14} y={yOf(72)} width={halfW * 2 - 28} height="6" rx="3" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 3" opacity=".9" />

        {/* Headspace z85-92 */}
        <rect x={cx - halfW + 8} y={yOf(92)} width={halfW * 2 - 16} height={yOf(85) - yOf(92)} fill="#E0F2FE" opacity=".9" />
        <line x1={cx - halfW + 8} x2={cx + halfW - 8} y1={yOf(90)} y2={yOf(90)} stroke="#0284C7" strokeWidth="2" strokeDasharray="2 3" />
        <text x={cx} y={yOf(87.2)} fontSize="9" textAnchor="middle" className="mono" fill="#0369A1">demister SS316L · vent 0,22 µm</text>
        <circle cx={cx + 72} cy={yOf(91.2)} r="3.5" fill="#0369A1" />
        <line x1={cx + 72} y1={yOf(91)} x2={cx + 72} y2={yOf(85)} stroke="#0369A1" strokeWidth="1" strokeDasharray="2 2" />

        {/* Ring indikator z92-94 */}
        <rect x={cx - halfW} y={yOf(94)} width={halfW * 2} height={yOf(92) - yOf(94)} fill="#16A34A" className="aqi-pulse" />
        <rect x={cx - halfW} y={yOf(94)} width={halfW * 2} height={yOf(92) - yOf(94)} fill="none" stroke="#0F172A" strokeOpacity=".4" strokeWidth="1.2" />

        {/* Top Cap z94-100 */}
        <path d={`M${cx - halfW} ${yOf(94)} L${cx - halfW} ${yOf(97)} Q${cx} ${yOf(100.5)} ${cx + halfW} ${yOf(97)} L${cx + halfW} ${yOf(94)} Z`} fill="#1F2937" />
        <line x1={cx - halfW + 10} x2={cx - 60} y1={yOf(95.6)} y2={yOf(95.6)} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={cx - halfW + 10} x2={cx - 60} y1={yOf(97.2)} y2={yOf(97.2)} stroke="#94A3B8" strokeWidth="1.5" />
        <text x={cx} y={yOf(98.8)} textAnchor="middle" fontSize="8.6" className="mono" fill="#E2E8F0">louver · antena LoRaWAN · QR/NFC</text>
        <line x1={cx + 44} y1={yOf(94)} x2={cx + 44} y2={yOf(97.5)} stroke="#FDE68A" strokeWidth="1.6" />
        <circle cx={cx + 44} cy={yOf(97.8)} r="2.2" fill="#FDE68A" />

        {/* Base zone z0-15 */}
        <rect x={cx - halfW + 8} y={yOf(15)} width={halfW * 2 - 16} height={yOf(0) - yOf(15)} fill="#F1F5F9" />
        <rect x={cx - 98} y={yOf(14)} width={56} height={yOf(6.6) - yOf(14)} rx="3" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="1.2" />
        <rect x={cx - 36} y={yOf(14)} width={72} height={yOf(6.6) - yOf(14)} rx="3" fill="url(#vc-hepa)" stroke="#0EA5E9" strokeWidth="1.2" />
        <rect x={cx + 42} y={yOf(14)} width={56} height={yOf(6.6) - yOf(14)} rx="3" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="1.2" />
        <g fontSize="7.6" fill="#0C4A6E" textAnchor="middle" className="mono">
          <text x={cx - 70} y={yOf(11.4)}>Pre-filter</text>
          <text x={cx - 70} y={yOf(9.6)}>10 µm</text>
          <text x={cx} y={yOf(11.4)}>HEPA H13</text>
          <text x={cx} y={yOf(9.6)}>+ Karbon Aktif</text>
          <text x={cx + 70} y={yOf(11.4)}>PTFE</text>
          <text x={cx + 70} y={yOf(9.6)}>0,22 µm</text>
        </g>
        <rect x={cx - 98} y={yOf(5.4)} width={64} height={yOf(0.4) - yOf(5.4)} rx="3" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
        <text x={cx - 66} y={yOf(2.2)} textAnchor="middle" fontSize="7.8" className="mono" fill="#166534">pompa 12V</text>
        <rect x={cx - 28} y={yOf(5.4)} width={56} height={yOf(0.4) - yOf(5.4)} rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        <text x={cx} y={yOf(2.2)} textAnchor="middle" fontSize="7.8" className="mono" fill="#92400E">sparger SS</text>
        <rect x={cx + 34} y={yOf(5.4)} width={64} height={yOf(0.4) - yOf(5.4)} rx="3" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" />
        <text x={cx + 66} y={yOf(2.2)} textAnchor="middle" fontSize="7.8" className="mono" fill="#9D174D">katup Harvest</text>

        {/* label probe (kiri & kanan, di luar shell) */}
        <text x={cx + halfW + 12} y={yOf(35) + 3.5} fontSize="9.5" className="mono" fill="#18201D">T/pH z=35</text>
        <text x={cx - halfW - 12} y={yOf(55) + 3.5} fontSize="9.5" textAnchor="end" className="mono" fill="#18201D">OD z=55</text>
        <text x={cx + halfW + 12} y={yOf(72) + 3.5} fontSize="9.5" className="mono" fill="#B45309">wiper ring</text>

        {/* Label zona kanan */}
        {zones.map((z) => {
          const yMid = (yOf(z.zTop) + yOf(z.zBot)) / 2
          const isActive = z.id === hoverId
          return (
            <g key={z.id}>
              <line x1={cx + halfW + 6} y1={yMid} x2={W - 8} y2={yMid} stroke={isActive ? z.color : '#CBD5E1'} strokeWidth={isActive ? 2.2 : 1.1} strokeDasharray={isActive ? '0' : '3 3'} />
              <text x={W - 8} y={yMid - 6} textAnchor="end" fontSize="11" fontWeight="600" fill={isActive ? '#18201D' : '#64748B'}>{z.name.split(' ').slice(0, 2).join(' ')}</text>
              <text x={W - 8} y={yMid + 9} textAnchor="end" fontSize="9.5" className="mono" fill={isActive ? '#1B6E2D' : '#94A3B8'}>{z.z}</text>
            </g>
          )
        })}

        {/* Hot zones klik */}
        {zones.map((z) => {
          const yTop = yOf(z.zTop)
          const h = yOf(z.zBot) - yTop
          const isActive = z.id === hoverId
          const isSel = z.id === sel
          return (
            <rect
              key={`hz-${z.id}`}
              x={cx - halfW - 4} y={yTop} width={halfW * 2 + 8} height={h}
              fill={z.color} fillOpacity={isSel ? 0.13 : isActive ? 0.07 : 0.0}
              stroke={isActive ? z.color : 'transparent'} strokeWidth={isActive ? 2 : 0}
              strokeDasharray={isActive && !isSel ? '6 4' : '0'}
              className="cursor-pointer"
              onClick={() => onSelect(z.id)}
              onMouseEnter={() => setHover(z.id)}
              onMouseLeave={() => setHover(null)}
            />
          )
        })}
      </svg>
      <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
        {zones.map((z) => (
          <button key={z.id} onClick={() => onSelect(z.id)}
            className={`focus-ring rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${z.id === sel ? 'bg-chl-deep text-white' : 'bg-white/70 text-ink-soft ring-1 ring-line'}`}>
            {z.name.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  )
}

function RulerZ({ yOf, x }) {
  const ticks = []
  for (let z = 0; z <= 100; z += 5) {
    const major = z % 10 === 0
    const y = yOf(z)
    ticks.push(
      <g key={z}>
        <line x1={x - (major ? 10 : 5)} x2={x} y1={y} y2={y} stroke="#94A3B8" strokeWidth={major ? 1.6 : 1} />
        {major && <text x={x - 14} y={y + 3.5} textAnchor="end" fontSize="10" className="mono" fill="#64748B">{z}</text>}
      </g>
    )
  }
  return (
    <g>
      <line x1={x} x2={x} y1={yOf(0)} y2={yOf(100)} stroke="#94A3B8" strokeWidth="1.4" />
      <text x={x - 14} y={yOf(100) - 14} textAnchor="end" fontSize="9" className="mono" fill="#64748B">z (cm)</text>
      {ticks}
    </g>
  )
}

/* ------------------------- VIEW B: Radial Section ------------------------- */
function RadialSection({ sel, hover, setHover, onSelect }) {
  const S = 600
  const c = S / 2
  const R = 215
  const px = (cm) => (cm / 15) * R
  const hoverId = hover || sel
  const rings = RADIAL_RINGS

  return (
    <div className="relative overflow-x-auto no-scrollbar">
      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto h-auto w-full max-w-[600px] min-w-[280px] sm:min-w-[420px]" role="img" aria-label="Potongan radial Bio-Bollard">
        <defs>
          <radialGradient id="rs-glow" cx="50%" cy="50%" r="50%">
            <stop offset="45%" stopColor="#C084FC" stopOpacity="0" />
            <stop offset="82%" stopColor="#C084FC" stopOpacity=".16" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={c} cy={c} r={R + 40} fill="url(#rs-glow)" />

        {[...rings].reverse().map((r) => {
          const isActive = r.id === hoverId
          const isSel = r.id === sel
          return (
            <circle
              key={r.id}
              cx={c} cy={c} r={px(r.rOut)}
              fill={r.color}
              fillOpacity={isSel ? 0.95 : isActive ? 0.8 : 0.5}
              stroke={isActive ? '#18201D' : '#fff'}
              strokeWidth={isActive ? 2.4 : 1.2}
              className="cursor-pointer"
              onClick={() => onSelect(r.id)}
              onMouseEnter={() => setHover(r.id)}
              onMouseLeave={() => setHover(null)}
            />
          )
        })}

        {/* label untuk ring lebar */}
        {rings.filter((r) => r.rOut - r.rIn >= 2).map((r) => {
          const isActive = r.id === hoverId
          const rMid = px((r.rIn + r.rOut) / 2)
          return (
            <text key={`t-${r.id}`} x={c} y={c - rMid + 4} textAnchor="middle" fontSize="11" fontWeight="700"
              fill={isActive ? '#fff' : '#18201D'} className="pointer-events-none"
              stroke={isActive ? 'transparent' : '#ffffffcc'} strokeWidth="3" style={{ paintOrder: 'stroke' }}>
              {r.name}
            </text>
          )
        })}

        {/* leader line untuk ring tipis */}
        {rings.filter((r) => r.rOut - r.rIn < 2).map((r, i) => {
          const rMid = px((r.rIn + r.rOut) / 2)
          const ang = (-55 + i * 22) * Math.PI / 180
          const x1 = c + Math.cos(ang) * rMid
          const y1 = c + Math.sin(ang) * rMid
          const x2 = c + Math.cos(ang) * (R + 16)
          const y2 = c + Math.sin(ang) * (R + 16)
          const right = Math.cos(ang) > 0
          const x3 = right ? Math.min(S - 8, x2 + 40) : Math.max(8, x2 - 40)
          const isActive = r.id === hoverId
          return (
            <g key={`l-${r.id}`} className="pointer-events-none">
              <polyline points={`${x1},${y1} ${x2},${y2} ${x3},${y2}`} fill="none" stroke={isActive ? r.color : '#94A3B8'} strokeWidth={isActive ? 1.8 : 1} />
              <text x={right ? x3 + 4 : x3 - 4} y={y2 - 5} textAnchor={right ? 'start' : 'end'} fontSize="9.5" fontWeight="600" fill={isActive ? '#18201D' : '#64748B'}>{r.name}</text>
            </g>
          )
        })}

        <circle cx={c} cy={c} r="4" fill="#18201D" />

        {/* dimensi radius */}
        <g className="mono" fontSize="10" fill="#475569">
          <line x1={c} y1={c + 2} x2={c} y2={c + px(15) + 6} stroke="#18201D" strokeWidth="1" strokeDasharray="3 2" />
          <text x={c + 6} y={c + px(15) + 22}>r = 15 cm (Ø 30 cm)</text>
        </g>

        {/* legend */}
        <g transform={`translate(8, ${S - 8})`}>
          {rings.map((r, i) => (
            <g key={`lg-${r.id}`} transform={`translate(${(i % 2) * 290}, ${-Math.floor(i / 2) * 15})`} className="cursor-pointer" onClick={() => onSelect(r.id)}>
              <rect x="0" y="-9" width="10" height="10" rx="2" fill={r.color} />
              <text x="15" y="0" fontSize="9.5" fill={r.id === sel ? '#18201D' : '#64748B'} fontWeight={r.id === sel ? 700 : 400}>
                {r.name.length > 38 ? r.name.slice(0, 36) + '…' : r.name}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
