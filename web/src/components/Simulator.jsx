import { useMemo, useState } from 'react'
import { Thermometer, Wind, Zap, Radio, Waves, Gauge, Sun, Moon, Activity } from 'lucide-react'
import { SCENARIOS, PHASES, ENERGY_TARGET_WH, AIOT_LOGS } from '../data.js'
import SectionHead from './SectionHead.jsx'
import StreetScene from './StreetScene.jsx'

const FMT = (n, d = 1) => n.toFixed(d).replace('.', ',')

function fmtHour(h) {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

function pickManual(s) {
  return { hour: s.hour, pollution: s.pollution, waterTemp: s.waterTemp, od: s.od }
}

export default function Simulator() {
  const [preset, setPreset] = useState('siang')
  const [manual, setManual] = useState(null)

  const base = SCENARIOS.find((s) => s.id === preset) ?? SCENARIOS[0]

  const state = useMemo(() => {
    if (manual) {
      const s = { ...base }
      s.hour = manual.hour
      s.pollution = manual.pollution
      s.waterTemp = manual.waterTemp
      s.od = manual.od
      s.aqiName = manual.pollution < 45 ? 'Hijau' : manual.pollution < 75 ? 'Kuning' : 'Merah'
      s.aqiColor = s.aqiName === 'Hijau' ? '#16A34A' : s.aqiName === 'Kuning' ? '#EAB308' : '#DC2626'
      const isNight = manual.hour >= 18 || manual.hour < 6
      if (manual.waterTemp >= 40) {
        s.led = { on: false, powerPct: 0, phase: 0 }
        s.aeration = 7.6
        s.sky = 'hot'
      } else if (isNight) {
        s.led = { on: true, powerPct: 100, phase: manual.od >= 2.4 ? 2 : 1 }
        s.aeration = manual.pollution > 70 ? 7.6 : 5.0
        s.sky = 'night'
      } else {
        s.led = { on: true, powerPct: manual.pollution > 70 ? 50 : 0, phase: manual.pollution > 70 ? 1 : 0 }
        s.aeration = manual.pollution > 70 ? 7.6 : 3.8
        s.sky = manual.hour >= 16.5 && manual.hour < 18.5 ? 'dusk' : 'day'
      }
      s.sun = s.sky === 'night' ? 0 : s.sky === 'dusk' ? 0.42 : s.sky === 'hot' ? 0.94 : 1
      s.note = 'Mode manual — telemetri dihitung langsung dari posisi slider.'
      return s
    }
    return { ...base, aqiName: base.aqi }
  }, [base, manual])

  const power = useMemo(() => {
    const led = (state.led.powerPct / 100) * 20
    const ring = state.sky === 'night' || state.sky === 'dusk' ? 2 : 0
    const pump = state.aeration > 5 ? 6.5 : 3.2
    const control = 1.2
    return { led, ring, pump, control, total: led + ring + pump + control }
  }, [state])

  const dailyEnergy = 374
  const setM = (patch) => setManual((m) => ({ ...(m ?? pickManual(state)), ...patch }))

  return (
    <section id="simulasi" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHead
        kicker="03 · Simulasi Pemakaian Real-Time"
        title="Interactive Operational Simulator"
        desc="Pilih preset skenario atau geser slider manual — animasi Bio-Bollard, telemetri, dan log keputusan AIoT bereaksi secara langsung."
        right={
          <div className="mono flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-[11px] text-ink-soft ring-1 ring-line">
            <span className="h-2 w-2 rounded-full bg-chl aqi-pulse" /> live simulation
          </div>
        }
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => { setPreset(s.id); setManual(null) }}
            className={`focus-ring flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              preset === s.id && !manual
                ? 'bg-chl-deep text-white shadow-md shadow-emerald-900/20'
                : 'bg-white/80 text-ink-soft ring-1 ring-line hover:text-chl-deep'
            }`}
          >
            <span className="mono text-[11px] opacity-70">{s.time}</span>
            {s.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        {/* LEFT: street view */}
        <div className="glass relative overflow-hidden rounded-3xl">
          <StreetScene state={state} />
          <div className="absolute top-4 left-4 rounded-xl bg-white/80 px-3 py-2 ring-1 ring-white/60 backdrop-blur-sm">
            <div className="mono text-[10px] tracking-widest text-ink-mute uppercase">Waktu simulasi</div>
            <div className="mono mt-0.5 text-lg font-bold text-ink">{fmtHour(state.hour)}</div>
            <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: state.aqiColor }}>
              <span className="h-2 w-2 rounded-full" style={{ background: state.aqiColor }} /> AQI {state.aqiName}
            </div>
          </div>
          <div className="mono absolute top-4 right-4 rounded-lg bg-black/50 px-2.5 py-1.5 text-[10px] text-white/90 backdrop-blur">
            {state.sky === 'night' ? <Moon className="mr-1 inline h-3 w-3" /> : <Sun className="mr-1 inline h-3 w-3" />}
            Foton {Math.round(state.sun * 100)}%
          </div>
        </div>

        {/* RIGHT: controls + telemetry */}
        <div className="grid gap-4">
          <div className="glass rounded-3xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-bold text-ink">Kontrol Manual</div>
              <button onClick={() => setManual(null)} className="focus-ring text-xs font-semibold text-chl-deep hover:underline">↺ reset ke preset</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Slider label="Jam operasi" icon={Waves} value={manual?.hour ?? state.hour} min={0} max={23.5} step={0.5} display={fmtHour(manual?.hour ?? state.hour)} onChange={(v) => setM({ hour: v })} />
              <Slider label="Polusi (PM2.5)" icon={Wind} value={manual?.pollution ?? state.pollution} min={10} max={120} step={1} display={`${Math.round(manual?.pollution ?? state.pollution)} µg/m³`} onChange={(v) => setM({ pollution: v })} />
              <Slider label="Suhu air kultur" icon={Thermometer} value={manual?.waterTemp ?? state.waterTemp} min={28} max={43} step={0.1} display={`${FMT(manual?.waterTemp ?? state.waterTemp, 1)} °C`} onChange={(v) => setM({ waterTemp: v })} />
              <Slider label="Kekeruhan / OD₆₈₀" icon={Gauge} value={manual?.od ?? state.od} min={0.5} max={3} step={0.05} display={`${FMT(manual?.od ?? state.od, 2)}`} onChange={(v) => setM({ od: v })} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-mute">{state.note}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Telemetry label="Aerasi" icon={Wind} value={FMT(state.aeration, 1)} unit="L/menit" accent="text-sky-600" sub={state.aeration > 5 ? 'PWM adaptif · tinggi' : 'Normal'} bar={(state.aeration - 3) / 5} barColor="#0EA5E9" />
            <Telemetry label="Daya Saat Ini" icon={Zap} value={FMT(power.total, 1)} unit="W" accent="text-amber-600" sub={`LED ${FMT(power.led, 1)} W · pompa ${FMT(power.pump, 1)} W`} bar={power.total / 30} barColor="#F59E0B" />
            <Telemetry label="Energi Harian" icon={Activity} value={FMT(dailyEnergy, 0)} unit="Wh/hari" accent="text-chl-deep" sub={`${Math.round((dailyEnergy / ENERGY_TARGET_WH) * 100)}% dari target desain`} bar={dailyEnergy / ENERGY_TARGET_WH} barColor="#16A34A" />
            <Telemetry label="Suhu Air" icon={Thermometer} value={FMT(state.waterTemp, 1)} unit="°C" accent={state.waterTemp >= 40 ? 'text-red-600' : 'text-ink'} sub={state.waterTemp >= 40 ? '⚠ ≥ 40 °C — thermal cut-off' : 'Termotoleran 35–42 °C'} bar={(state.waterTemp - 26) / 17} barColor={state.waterTemp >= 40 ? '#DC2626' : '#16A34A'} />
            <Telemetry label="Suhu Trotoar" icon={Sun} value={FMT(state.waterTemp + 7.4, 1)} unit="°C" accent="text-orange-600" sub="Δ UHI −1,8 °C di zona akar" bar={0.85} barColor="#F97316" />
            <Telemetry label="Filter 0,22 µm" icon={Radio} value="STERIL" unit="" accent="text-chl-deep" sub="ΔP 620 Pa · aliran OK" bar={0.92} barColor="#16A34A" />
          </div>

          <div className="glass rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-ink">Spektrum LED Grow-Light</div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className={`mono rounded-md px-2 py-0.5 font-semibold ${state.led.phase === 0 ? 'bg-slate-100 text-slate-600' : state.led.phase === 1 ? 'bg-pink-100 text-pink-700' : 'bg-indigo-100 text-indigo-700'}`}>
                  {PHASES[state.led.phase].label}
                </span>
                <span className="mono text-ink-mute">{state.led.powerPct}% · {FMT((state.led.powerPct / 100) * 20, 1)} W</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Merah 660 nm', key: 'red', color: '#F43F5E' },
                { label: 'Biru 450 nm', key: 'blue', color: '#6366F1' },
                { label: 'Putih 4000K', key: 'white', color: '#94A3B8' },
              ].map((r) => {
                const pct = state.led.phase ? PHASES[state.led.phase][r.key] : 0
                return (
                  <div key={r.key}>
                    <div className="mono flex items-baseline justify-between text-[11px] text-ink-mute">
                      <span>{r.label}</span><span className="font-semibold text-ink">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: r.color }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink-soft">Kemajuan Panen (OD₆₈₀)</span>
                <span className="mono text-ink">{FMT(state.od, 2)} / 3,00</span>
              </div>
              <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-gradient-to-r from-lime-200 via-emerald-400 to-emerald-700">
                <div className="absolute inset-y-0 right-0 bg-white/60" style={{ width: `${Math.max(0, 100 - (state.od / 3) * 100)}%`, transition: 'width .7s' }} />
                <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow" style={{ left: `${(state.od / 3) * 100}%` }} />
              </div>
              <div className="mono mt-1 flex justify-between text-[10px] text-ink-mute"><span>0,50 inokulasi</span><span>1,50</span><span>3,00 panen</span></div>
            </div>
          </div>

          <div className="glass rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-ink">Log Keputusan AIoT</div>
              <span className="mono text-[10px] text-ink-mute">ESP32 + LoRaWAN · tiap 5 mnt</span>
            </div>
            <ul className="mt-3 space-y-2">
              {(AIOT_LOGS[preset] ?? AIOT_LOGS.siang).map((l, i) => (
                <li key={i} className="mono flex gap-2 rounded-lg bg-white/70 px-3 py-2 text-[11px] leading-relaxed text-ink-soft ring-1 ring-line">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-chl" />
                  {l}
                </li>
              ))}
              {manual && (
                <li className="mono flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-900 ring-1 ring-amber-200">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /> Mode manual aktif — log preset ditahan.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Slider({ label, icon: Icon, value, min, max, step, display, onChange }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex items-center gap-1.5 font-semibold text-ink-soft"><Icon className="h-3.5 w-3.5 shrink-0 text-chl-deep" /> {label}</span>
        <span className="mono font-semibold text-ink">{display}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full"
        style={{ background: `linear-gradient(90deg,#16A34A ${pct}%, #E2E8F0 ${pct}%)` }} />
    </label>
  )
}

function Telemetry({ label, icon: Icon, value, unit, sub, accent = 'text-ink', bar = 0, barColor = '#16A34A' }) {
  return (
    <div className="glass rounded-2xl p-3.5">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-ink-mute uppercase">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className={`mono mt-1 text-xl leading-none font-bold ${accent}`}>
        {value}<span className="ml-1 text-[11px] font-medium text-ink-mute">{unit}</span>
      </div>
      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, Math.max(4, bar * 100))}%`, background: barColor }} />
      </div>
      <div className="mono mt-1.5 text-[10px] leading-tight text-ink-mute">{sub}</div>
    </div>
  )
}
