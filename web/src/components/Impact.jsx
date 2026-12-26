import { useMemo, useState } from 'react'
import { IMPACT, IMPACT_SCALES } from '../data.js'
import { TreePine, Wind, Sprout, Factory, Mountain, Cpu, LineChart } from 'lucide-react'
import SectionHead from './SectionHead.jsx'

const fmt = (n, d = 2) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d })
const fmtInt = (n) => Math.round(n).toLocaleString('id-ID')

const TREE_RANGE = { small: 0.06, medium: 0.11, large: 0.2 } // t CO2/pohon dewasa/tahun — semua ~6,1 kg serapan karbon hanyut

export default function Impact() {
  const [scaleId, setScaleId] = useState('unit')
  const [corridorUnits, setCorridorUnits] = useState(400)
  const [treeSize, setTreeSize] = useState('medium')

  const scale = IMPACT_SCALES.find((s) => s.id === scaleId) ?? IMPACT_SCALES[0]
  const units = scale.id === 'corridor' ? corridorUnits : scale.units

  const co2Kg = IMPACT.perUnitCO2 * units
  const co2 = co2Kg / 1000 // ton/tahun
  const o2 = (IMPACT.perUnitO2 * units) / 1000
  const biomass = IMPACT.perUnitBiomass * units
  const treeRef = TREE_RANGE[treeSize]
  const aliveTreeShare = co2Kg / (2 * IMPACT.treeCO2) // bagian dari 1 pohon dewasa (transparan, tidak dibulatkan ke 0)
  const fallowTrees = co2Kg / treeRef // pohon hanyut yang setara dengan CO2 kita

  // data untuk chart (chart skala kecil)
  const chartData = useMemo(() => {
    const arr = []
    const max = scaleId === 'unit' ? 10 : scaleId === 'cluster' ? 100 : Math.max(20, Math.ceil(units * 2))
    for (let i = 1; i <= 5; i++) {
      const u = Math.round((max / 5) * i)
      arr.push({ units: u, co2: +((IMPACT.perUnitCO2 * u) / 1000).toFixed(2), biomass: Math.round(IMPACT.perUnitBiomass * u) })
    }
    return arr
  }, [scaleId, units])

  const maxCo2 = Math.max(...chartData.map((d) => d.co2), 1)

  return (
    <section id="dampak" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHead
        kicker="04 · Dampak Lingkungan"
        title="Impact Calculator & Green-Infrastructure Equivalency"
        desc="Pilih skala penerapan untuk melihat proyeksi serapan karbon, produksi oksigen, biomassa kosmetik, dan ekuivalensi terhadap infrastruktur hijau konvensional. Angka adalah proyeksi ilmiah, bukan klaim terverifikasi lapangan."
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {IMPACT_SCALES.map((s) => (
          <button
            key={s.id}
            onClick={() => setScaleId(s.id)}
            className={`focus-ring rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              scaleId === s.id ? 'bg-chl-deep text-white shadow-md shadow-emerald-900/20' : 'bg-white/80 text-ink-soft ring-1 ring-line hover:text-chl-deep'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {scaleId === 'corridor' && (
        <div className="mt-4 max-w-md">
          <label className="block">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-ink-soft">Jumlah unit dalam koridor</span>
              <span className="mono font-semibold text-ink">{corridorUnits} unit</span>
            </div>
            <input type="range" min={20} max={1200} step={10} value={corridorUnits} onChange={(e) => setCorridorUnits(parseInt(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full"
              style={{ background: `linear-gradient(90deg,#16A34A ${(corridorUnits / 1200) * 100}%, #E2E8F0 ${(corridorUnits / 1200) * 100}%)` }} />
          </label>
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        {/* KPI cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard icon={Wind} tone="emerald" label="Serapan CO₂" value={fmt(co2, co2 < 0.1 ? 4 : 2)} unit="ton CO₂/tahun" sub={`≈ ${fmtInt(aliveTreeShare * 100)}% dari 1 pohon dewasa ekuivalen`} formula={`12,22 kg × ${fmtInt(units)} unit × 330 hari / 1000`} />
          <KpiCard icon={Mountain} tone="sky" label="Produksi O₂" value={fmt(o2, o2 < 0.1 ? 4 : 2)} unit="ton O₂/tahun" sub={`Setara kebutuhan oksigen ${fmtInt(o2 * 1000 / 0.84)} orang pertahun`} formula={`8,88 kg × ${fmtInt(units)} unit`} />
          <KpiCard icon={Sprout} tone="lime" label="Biomassa Kering" value={fmt(biomass, biomass < 10 ? 1 : 0)} unit="kg/tahun" sub="Bahan ekstrak kosmetik kualitas upstream" formula={`6,68 kg × ${fmtInt(units)} unit`} />
          <KpiCard icon={Factory} tone="amber" label="Energi Terpasang" value={fmtInt(units * 22.6)} unit="W puncak" sub="Dari shared solar microgrid, bukan panel per bollard" formula={`22,6 W × ${fmtInt(units)} unit`} />
        </div>

        {/* Chart + equivalency */}
        <div className="glass rounded-3xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <LineChart className="h-4 w-4 text-chl-deep" /> Kurva Skalabilitas
          </div>
          <div className="mt-4 flex h-44 items-end gap-3">
            {chartData.map((d) => (
              <div key={d.units} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="mono text-[10px] font-semibold text-chl-deep">{d.co2}t</span>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-chl-deep to-emerald-400 transition-all duration-500" style={{ height: `${Math.max(6, (d.co2 / maxCo2) * 130)}px` }} />
                <span className="mono text-[10px] text-ink-mute">{fmtInt(d.units)} u</span>
              </div>
            ))}
          </div>
          <p className="mono mt-2 text-[10px] text-ink-mute">ton CO₂ terserap per tahun · sumbu-x jumlah unit</p>

          <div className="mt-5 space-y-3 border-t border-line pt-4">
            <EquivRow icon={Cpu} title="Efisiensi lahan" value={`${IMPACT.landEfficiency}×`} desc="Ruang tromol bollard 0,07 m² — setara 1 m² lahan konvensional berdaya serap setara." />
            <EquivRow icon={TreePine} title="Pohon hanyut setara" value={fmt(fallowTrees, fallowTrees < 10 ? 2 : 0)} desc={`Sama dengan CO₂ yang serap pohon dewasa tipe ${treeSize === 'small' ? 'kecil' : treeSize === 'medium' ? 'sedang' : 'besar'} (${fmt(treeRef, 2)} ton/pohon/th, acuan hanyut).`} />
            <EquivRow icon={Wind} title="Km berkendara yang diserap" value={`${fmtInt(co2Kg / 0.17)} km`} desc="Setara emisi 0,17 kg CO₂/km mobil bensin perkotaan." />
          </div>
        </div>
      </div>

      {/* parameter ekuivalensi */}
      <div className="mt-4 grid gap-4 rounded-3xl bg-white/60 p-5 ring-1 ring-line sm:grid-cols-3">
        <div>
          <div className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Asumsi per unit</div>
          <ul className="mono mt-2 space-y-1 text-xs text-ink-soft">
            <li>12,22 kg CO₂/tahun</li>
            <li>8,88 kg O₂/tahun</li>
            <li>6,68 kg biomassa kering/tahun</li>
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">Hari operasi</div>
          <p className="mt-2 text-xs text-ink-soft">{IMPACT.daysPerYear} hari/tahun (panen semi-kontinu 35 hari termasuk downtime sanitasi).</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-full">
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide text-ink-mute uppercase">
              Ukuran pohon pembanding
              <span className="mono text-ink">{treeSize === 'small' ? 'Kecil' : treeSize === 'medium' ? 'Sedang' : 'Besar'}</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-white/80 p-1 ring-1 ring-line">
              {[
                { id: 'small', label: 'Kecil' },
                { id: 'medium', label: 'Sedang' },
                { id: 'large', label: 'Besar' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTreeSize(t.id)}
                  className={`focus-ring rounded-lg px-2 py-1.5 text-xs font-semibold transition ${treeSize === t.id ? 'bg-chl-deep text-white shadow' : 'text-ink-soft hover:text-chl-deep'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const TONES = {
  emerald: 'bg-emerald-100 text-emerald-700',
  sky: 'bg-sky-100 text-sky-700',
  lime: 'bg-lime-100 text-lime-700',
  amber: 'bg-amber-100 text-amber-700',
}

function KpiCard({ icon: Icon, tone, label, value, unit, sub, formula }) {
  return (
    <div className="glass flex flex-col rounded-3xl p-5">
      <div className="flex items-center gap-2">
        <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${TONES[tone]}`}><Icon className="h-4 w-4" /></span>
        <span className="text-xs font-semibold tracking-wide text-ink-mute uppercase">{label}</span>
      </div>
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="mono text-3xl font-bold text-ink">{value}</span>
        <span className="text-xs font-medium text-ink-mute">{unit}</span>
      </div>
      <div className="mt-1.5 text-xs text-ink-soft">{sub}</div>
      <div className="mono mt-3 rounded-lg bg-white/70 px-2.5 py-1.5 text-[10px] text-ink-mute ring-1 ring-line">{formula}</div>
    </div>
  )
}

function EquivRow({ icon: Icon, title, value, desc }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-chl-light text-chl-deep"><Icon className="h-4 w-4" /></span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-ink">{title}</span>
          <span className="mono text-sm font-bold text-chl-deep">{value}</span>
        </div>
        <p className="mt-0.5 text-xs leading-snug text-ink-mute">{desc}</p>
      </div>
    </div>
  )
}
