import { CheckCircle2, XCircle, SlidersHorizontal, Users, ShieldCheck } from 'lucide-react'
import SectionHead from './SectionHead.jsx'

const ROWS = [
  { k: 'Fungsi utama', a: 'Fungi & bakteri dalam substrat menghasilkan arus listrik mikro (mikroba hidup).', b: 'Chlorella sorokiniana dalam 25,3 L medium — fotosintesis menyerap CO₂ & serapan nutrisi (fosfat) dari udara + air (mikroba hidup).', same: 'Mikroba hidup' },
  { k: 'Substrat / media', a: 'Tanah, sedimen, atau senyawa organik karbon.', b: 'Larutan medium BBM / Minimal Salts dengan karbonat & trace element.', same: 'Substrat/medium' },
  { k: 'Produk samping', a: 'Arus listrik (µW–mW) untuk sensor nirkabel.', b: 'O₂, biomassa kering, ekstrak kosmetik, panas buangan LED.', same: 'Produk samping' },
  { k: 'Kontak manusia', a: 'Langsung (sepatu/warga menyentuh substrat) — risiko kontaminasi & paparan.', b: 'Nol kontak — kulit uji non-poros PC anti-UV 10 mm + SS316L, permukaan mudah disinfeksi (ethanol 70%).', same: 'Kontak manusia' },
  { k: 'Umur pakai', a: 'Mikroba dapat mati jika substrat kering; perlu penggantian.', b: 'Panen semi-kontinu 35 hari; subkultur inokulum 35% — kontinuitas terjaga.', same: 'Umur pakai' },
  { k: 'Perawatan', a: 'Penggantian substrat berkala, rawan banjir bila hujan deras.', b: 'Ganti medium & CIP tiap panen; headspace vent steril menutup jalur masuk hujan (IP65).', same: 'Perawatan' },
  { k: 'Skalabilitas', a: 'Produksi listrik terbatas; efisiensi turun di luar iklim tertentu.', b: 'Modular — 1 klaster 10 unit dihubungkan 1 halte solar microgrid; scalable koridor 1 km.', same: 'Skalabilitas' },
  { k: 'Izin / keamanan', a: 'Perlu uji BSL/containment untuk mikroba tanah rekayasa.', b: 'Non-patogen (Chlorella food-grade), non-GMO; tidak ada listrik tegangan tinggi ke warga (24 V DC).', same: 'Izin/keamanan' },
]

const STEPS = [
  { icon: SlidersHorizontal, title: 'Tentukan lokasi & tiang', desc: 'Pilih titik pada furniture zone 0,30 m — trotoar sempit, bawah underpass flyover, atau koridor utilitas. Tanpa menggali jalur pejalan kaki.' },
  { icon: Users, title: 'Adopt-a-Bollard', desc: 'Warga mendaftar lewat QR/NFC di tutup unit: siapa merawat, kapan panen, dan transparansi data sensor.' },
  { icon: ShieldCheck, title: 'Hubungkan ke halte solar microgrid terdekat', desc: '1 halte (3 × 450 Wp) melayani hingga 10 unit lewat jalur 24V DC bawah tanah — tanpa panel surya di tiap bollard.' },
]

export default function Comparison() {
  return (
    <section id="adopsi" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHead
        kicker="05 · Adopsi & Perbandingan"
        title="Why AERO-ALGAE? — Perbandingan & Rencana Implementasi"
        desc="Bukan pengganti infrastruktur abu-abu, melainkan pelengkap yang menghidupkan ruang sisa kota. Tabel membandingkan pendekatan teknologi ‘living’ lain yang sering dipakai untuk fungsi serupa."
      />

      <div className="glass mt-8 overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-white/60 text-[11px] tracking-wide text-ink-mute uppercase">
                <th className="px-5 py-3 font-semibold">Aspek</th>
                <th className="px-5 py-3 font-semibold">Pendekatan pembanding (microbial fuel/soil cell)</th>
                <th className="px-5 py-3 font-semibold text-chl-deep">AERO-ALGAE Bio-Bollard</th>
                <th className="px-5 py-3 font-semibold">Kesamaan</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={r.k} className={`border-b border-line/70 ${i % 2 ? 'bg-white/40' : ''}`}>
                  <td className="px-5 py-3.5 align-top text-xs font-semibold text-ink">{r.k}</td>
                  <td className="px-5 py-3.5 align-top text-xs leading-relaxed text-ink-soft">
                    <XCircle className="mr-1 inline h-3.5 w-3.5 text-rose-500" /> {r.a}
                  </td>
                  <td className="px-5 py-3.5 align-top text-xs leading-relaxed text-ink">
                    <CheckCircle2 className="mr-1 inline h-3.5 w-3.5 text-chl" /> {r.b}
                  </td>
                  <td className="px-5 py-3.5 align-top">
                    <span className="mono rounded-md bg-chl-light px-2 py-0.5 text-[10px] font-semibold text-chl-deep">{r.same}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* langkah adopsi */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="glass rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-chl-deep text-white"><s.icon className="h-5 w-5" /></span>
              <span className="mono text-xs font-bold text-ink-mute">0{i + 1}</span>
            </div>
            <h3 className="mt-4 text-base font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-amber-900">
        <strong>Catatan batasan desain.</strong> AERO-ALGAE bukan solusi tunggal: serapan karbon per unit tetap berskala kecil
        dan nilai utamanya ada pada <em>densifikasi ruang</em> (ruang bebas pejalan kaki ≥ 0,75 m terpenuhi), ketahanan iklim tropis,
        serta keberlanjutan suplai biomassa kosmetik. Validasi lapangan (uji proto, pengukuran serapan, kepatuhan keamanan pangan/kosmetik)
        tetap diperlukan sebelum penerapan massal.
      </div>
    </section>
  )
}
