// Data Engineering — AERO-ALGAE: Smart Bio-Bollard
// Semua angka mengacu pada dokumen desain v4 (Annular PBR, light path 5 cm).

export const METRICS = {
  dim: { value: 'Ø 30 cm × 100 cm', sub: 'Ruang bebas pejalan kaki ≥ 0,75 m' },
  vol: { value: '25,3 Liter', sub: 'Light Path 5 cm · Rasio S/V 40,0 m⁻¹' },
  species: { value: 'Chlorella sorokiniana', sub: 'Termotoleran 35–42 °C · Cosmetic-Grade Upstream' },
  energy: { value: 'Shared Solar Microgrid 24V DC', sub: 'Tanpa panel surya di tutup bollard' },
}

export const ENERGY_TARGET_WH = 374 // Wh/hari per unit (target desain)

// ---------------- View A: Vertical Cutaway (z = 0..100 cm) ----------------
export const CUTAWAY_ZONES = [
  {
    id: 'cap',
    name: 'Top Cap & Sensor',
    z: 'z = 94–100 cm',
    y: [6, 22], // cm dari atas (untuk posisi SVG)
    color: '#64748B',
    material: 'PC anti-UV 10 mm + SS316L 316L, gasket EPDM food-grade',
    coords: 'Ø luar 30 cm · tinggi 6 cm · lengkung cembung 1,5 cm',
    summary: 'Tutup cembung anti-hujan — bersih tanpa panel surya. Kisi louver bersekat ganda memisahkan pembuangan panas LED dari sensor udara PM2.5, CO₂, Suhu/RH.',
    rationale: [
      'Panel surya tidak ditempel di tutup: beban angin & bayangan pohon kota membuatnya tidak andal; energi diambil dari Shared Solar Microgrid halte terdekat via jalur 24V DC bawah tanah.',
      'Kisi louver bersekat ganda (double-baffle) menciptakan dua jalur udara terpisah: jalur buang panas dari LED naik lewat sisi luar, sementara sensor udara menghirup udara ambien lewat sisi dalam — mencegah pembacaan palsu.',
      'Antena LoRaWAN internal (di bawah tutup, di balik radome PC) mengirim telemetri tiap 5 menit ke gateway halte.',
      'Pelat QR/NFC di sisi depan = identitas unit untuk program Adopt-a-Bollard & pemindaian warga.',
    ],
    tags: ['Louver double-baffle', 'Antena LoRaWAN internal', 'QR/NFC', 'Suhu/RH + PM2.5 + CO₂'],
  },
  {
    id: 'ring',
    name: 'Cincin Indikator',
    z: 'z = 92–94 cm',
    y: [22, 26],
    color: '#F59E0B',
    material: 'Frosted PMMA (light-guide) + LED 2 W + pita reflektif kelas 3M',
    coords: 'Ø luar 30 cm · tinggi 2 cm · 360°',
    summary: 'Sabuk frosted PMMA LED 2 W — indikator status AQI (hijau/kuning/merah) sekaligus lampu keselamatan trotoar saat malam.',
    rationale: [
      'Cincin yang sama melayani dua fungsi: komunikasi data publik (warna AQI) dan safety lighting untuk pejalan kaki di trotoar sempit.',
      'Hanya 2 W — setara 0,5% anggaran energi harian — karena fungsinya indikatif, bukan penerangan utama.',
      'Pita reflektif tetap terlihat tanpa daya (retro-reflektif terhadap lampu kendaraan).',
    ],
    tags: ['AQI ring', 'Safety lighting', 'Retro-reflektif'],
  },
  {
    id: 'headspace',
    name: 'Headspace',
    z: 'z = 85–92 cm',
    y: [26, 40],
    color: '#38BDF8',
    material: 'SS316L demister mesh · breather vent PTFE 0,22 µm · sensor ultrasonik non-kontak',
    coords: 'Volume headspace ± 1,8 L · tinggi 7 cm',
    summary: 'Demister kondensasi SS316L, breather vent steril 0,22 µm (mencegah udara kotor terhisap balik), dan sensor level air ultrasonik non-kontak.',
    rationale: [
      'Saluran napas steril: saat aerasi berhenti/berdenyut, aliran balik dicegah check valve; vent 0,22 µm memastikan udara yang masuk ke headspace bebas partikel & mikroba.',
      'Demister menangkap tetesan kondensasi dari uap air hangat kultur sebelum keluar lewat vent — menjaga level air & keseimbangan garam medium.',
      'Sensor ultrasonik non-kontak (di atas permukaan cairan) mengukur level air tanpa kontaminasi silang.',
    ],
    tags: ['Vent 0,22 µm', 'Demister', 'Level ultrasonik'],
  },
  {
    id: 'culture',
    name: 'Kolom Kultur & Inti Kering',
    z: 'z = 15–85 cm',
    y: [40, 84],
    color: '#16A34A',
    material: 'PC anti-UV 10 mm (outer shell) · PMMA inner sleeve · SS316L core · PTFE wiper',
    coords: 'Ruang kultur anular 25,3 L · light path 5 cm · 6 bilah LED 3-kanal (20 W)',
    summary: 'Ruang kultur anular 25,3 L dengan magnetic wiper ring PTFE, probe suhu/pH (z = 35 cm), probe Optical Density (z = 55 cm), 6 bilah LED Grow-Light 3-kanal (z = 20–80 cm, 20 W), dan tumpukan Dry Bay (DC-DC 24V→12V, driver LED/pompa PWM, ESP32 + LoRaWAN).',
    rationale: [
      'Light path 5 cm dipilih agar cahaya menembus seluruh kultur pada OD panen tanpa shading berlebih — rasio S/V 40,0 m⁻¹ memaksimalkan pertukaran CO₂-O₂.',
      '6 bilah LED 3-kanal (Merah 660 nm, Biru 450 nm, Putih 4000K) dibagi dalam 3 fase: Fase 1 Pertumbuhan (75/15/10) dan Fase 2 Induksi Kosmetik (45/45/10).',
      'Magnetic wiper ring PTFE bergerak naik-turun membersihkan biofilm dari dinding dalam tanpa membuka unit (menjaga sterilitas).',
      'Dry Bay terisolasi dari cairan oleh inner sleeve + heatsink aluminium: DC-DC 24V→12V, driver LED/pompa PWM, ESP32 + LoRaWAN.',
    ],
    tags: ['25,3 L', '6 bilah LED 20 W', 'Magnetic wiper PTFE', 'ESP32 + LoRaWAN'],
  },
  {
    id: 'base',
    name: 'Base Zone & Sterile Air Train',
    z: 'z = 0–15 cm',
    y: [84, 100],
    color: '#0EA5E9',
    material: 'Base plate SS316L + angkur beton M12 · quick-release port SS316L',
    coords: 'Ø 30 cm · tinggi 15 cm · angkur 4× M12',
    summary: 'Pelat dasar angkur beton, filtrasi udara 3 tahap (Pre-filter 10 µm → HEPA H13 + Karbon Aktif → Membran Steril PTFE 0,22 µm), pompa diafragma oil-free 12V, check valve, sintered SS316L micro-bubble sparger, dan katup sanitasi cepat (Harvest & Refill/CIP).',
    rationale: [
      'Sterile Air Train 3 tahap memastikan udara yang dihembuskan ke kultur bebas partikel, logam berat, dan mikroba — kualitas udara inilah yang menjadi keunggulan "physical HEPA trap" dibanding solusi tanaman pasif.',
      'Sparger sintered SS316L menghasilkan micro-bubble yang memperpanjang waktu kontak CO₂ gelembung dengan sel Chlorella.',
      'Pompa diafragma oil-free 12V (3,8–7,6 L/menit) digerakkan PWM adaptif oleh AIoT berdasarkan jam, polusi, dan suhu.',
      'Dua port cepat: Harvest (kuras 65% slurry steril) dan Refill/CIP (isi ulang medium + Clean-in-Place).',
    ],
    tags: ['Pre-filter 10 µm', 'HEPA H13 + Karbon', 'PTFE 0,22 µm', 'Sparger SS316L'],
  },
]

// ---------------- View B: Radial Cross-Section (r = 0..15 cm) ----------------
export const RADIAL_RINGS = [
  { id: 'r-dry', name: 'Dry Bay', rIn: 0, rOut: 5.2, color: '#CBD5E1', material: 'Kompartemen kering: DC-DC 24V→12V, driver PWM, ESP32 + LoRaWAN', summary: 'Inti kering berisi elektronika daya & kendali. Terisolasi cairan oleh pipa baja SS316L.', rationale: 'Menempatkan elektronika di inti (bukan di tutup) memanfaatkan heatsink aluminium di sekelilingnya untuk membuang panas ke arah luar, bukan ke kultur.' },
  { id: 'r-steel', name: 'Pipa Baja SS316L', rIn: 5.2, rOut: 5.7, color: '#94A3B8', material: 'SS316L Ø 104–114 mm, dinding 2,5 mm, food-grade', summary: 'Selubung struktural inti kering & jalur panas utama ke heatsink.', rationale: 'SS316L food-grade tahan korosi klorida medium & sanitasi CIP.' },
  { id: 'r-heatsink', name: 'Heatsink Aluminium', rIn: 5.7, rOut: 7.5, color: '#A8A29E', material: 'Aluminium 6063-T5 anodized, sirip radial 12×', summary: 'Menyerap panas dari LED & elektronika lalu menyebarkannya keluar.', rationale: 'Sirip radial memperluas area konveksi; panas diarahkan ke outer gap agar tidak menaikkan suhu kultur.' },
  { id: 'r-led', name: 'Bilah LED (3-kanal)', rIn: 7.5, rOut: 8.0, color: '#C084FC', material: 'PCB aluminium + LED Merah 660 nm / Biru 450 nm / Putih 4000K', summary: '6 bilah LED 20 W, 3-kanal, dikendalikan PWM per fase.', rationale: 'Panjang gelombang 660 & 450 nm cocok dengan puncak absorpsi klorofil a/b; kanal putih untuk pencahayaan merata.' },
  { id: 'r-gap', name: 'Thermal Air Gap', rIn: 8.0, rOut: 8.4, color: '#E2E8F0', material: 'Celah udara konveksi 4 mm', summary: 'Menghambat perpindahan panas radiasi/konduksi dari lampu ke inner sleeve.', rationale: 'Lapisan udara stagnan adalah isolator termal rendah biaya — menjaga suhu kultur 2–4 °C lebih rendah dari suhu LED.' },
  { id: 'r-sleeve', name: 'Inner Sleeve PMMA', rIn: 8.4, rOut: 9.0, color: '#7DD3FC', material: 'PMMA cast bening 6 mm, food-contact', summary: 'Dinding dalam ruang kultur; transparan untuk cahaya LED & tahan UV.', rationale: 'PMMA memiliki transmisi cahaya > 92% dan mudah dibersihkan; tahan terhadap medium nutrisi.' },
  { id: 'r-culture', name: 'Ruang Kultur Anular (Light Path 5 cm)', rIn: 9.0, rOut: 14.0, color: '#16A34A', material: 'Medium BBM/Minimal + Chlorella sorokiniana, 25,3 L', summary: 'Volume kultur aktif 25,3 L; light path 5 cm; rasio S/V 40,0 m⁻¹.', rationale: 'Light path 5 cm dipilih agar OD panen (≈ 2,0–3,0) tetap di bawah titik saturasi cahaya → fotosintesis efisien & serapan CO₂ tinggi.' },
  { id: 'r-shell', name: 'Outer Shell Polikarbonat Anti-UV 10 mm', rIn: 14.0, rOut: 15.0, color: '#F472B6', material: 'PC anti-UV 10 mm, UV-stabilized, impact-rated', summary: 'Dinding luar bollard; menahan benturan, UV tropis, & menjaga keamanan warga.', rationale: 'PC anti-UV menjaga transparansi & kekuatan di iklim tropis; menyerap radiasi UV sebelum masuk ke kultur.' },
]

// ---------------- Scenario presets (Simulator) ----------------
export const SCENARIOS = [
  {
    id: 'siang',
    name: 'Siang Terik',
    time: '12:00',
    hour: 12,
    pollution: 28,
    waterTemp: 33.5,
    od: 1.35,
    sun: 1.0,
    led: { on: true, powerPct: 0, phase: 0 }, // phase 0 = off
    aeration: 3.8,
    aqi: 'Hijau',
    aqiColor: '#16A34A',
    sky: 'malaysia' // daytime
    ,
    note: 'Matahari utama (~83,6% foton) — LED otomatis 0% untuk mencegah photoinhibition & panas; aerasi normal 3,8 L/menit.'
  },
  {
    id: 'jamSibuk',
    name: 'Jam Sibuk Macet',
    time: '17:30',
    hour: 17.5,
    pollution: 88,
    waterTemp: 36.8,
    od: 1.5,
    sun: 0.42,
    led: { on: true, powerPct: 50, phase: 1 },
    aeration: 7.6,
    aqi: 'Merah',
    aqiColor: '#DC2626',
    sky: 'dusk',
    note: 'Polusi tinggi → ring indikator merah; pompa adaptif naik ke 7,6 L/menit; LED suplemen 50% (10 W).'
  },
  {
    id: 'malam',
    name: 'Malam & Fase Pertumbuhan',
    time: '20:00',
    hour: 20,
    pollution: 34,
    waterTemp: 30.2,
    od: 1.25,
    sun: 0.0,
    led: { on: true, powerPct: 100, phase: 1 },
    aeration: 5.0,
    aqi: 'Hijau',
    aqiColor: '#16A34A',
    sky: 'night',
    note: 'LED Fase 1 aktif 100% (20 W: 75% Merah, 15% Biru, 10% Putih); lampu indikator 2 W menyala untuk keselamatan trotoar.'
  },
  {
    id: 'praPanen',
    name: 'Pra-Panen Induksi Kosmetik',
    time: 'H-24 Jam',
    hour: 2,
    pollution: 30,
    waterTemp: 31.0,
    od: 2.6,
    sun: 0.0,
    led: { on: true, powerPct: 100, phase: 2 },
    aeration: 5.0,
    aqi: 'Hijau',
    aqiColor: '#16A34A',
    sky: 'night',
    note: 'OD mendekati panen — AIoT mengalihkan LED ke Fase 2 (Biru 45–50%) untuk memicu sintesis lutein, karotenoid, & antioksidan.'
  },
  {
    id: 'ekstrem',
    name: 'Proteksi Suhu Ekstrem',
    time: '13:00',
    hour: 13,
    pollution: 40,
    waterTemp: 40.6,
    od: 1.6,
    sun: 0.94,
    led: { on: false, powerPct: 0, phase: 0 },
    aeration: 7.6,
    aqi: 'Kuning',
    aqiColor: '#EAB308',
    sky: 'hot',
    note: 'Thermal cut-off otomatis mematikan LED & menaikkan sirkulasi udara untuk melindungi kultur dari suhu ≥ 40 °C.'
  },
  {
    id: 'panen',
    name: 'Panen Semi-Kontinu & CIP',
    time: '06:00',
    hour: 6,
    pollution: 22,
    waterTemp: 29.4,
    od: 0.7,
    sun: 0.2,
    led: { on: false, powerPct: 0, phase: 0 },
    aeration: 3.8,
    aqi: 'Hijau',
    aqiColor: '#16A34A',
    sky: 'dawn',
    note: 'Kuras 65% slurry steril via quick-release port (sisa 35% inokulum), magnetic wiper membersihkan dinding, notifikasi terkirim ke tim hilir kosmetik.'
  },
]

// ---------------- Impact Calculator ----------------
export const IMPACT_SCALES = [
  { id: 'unit', label: '1 Unit Bio-Bollard', units: 1 },
  { id: 'cluster', label: '1 Klaster (10 Unit + 1 Halte Solar Microgrid)', units: 10 },
  { id: 'corridor', label: 'Koridor 1 km (400 Unit, jarak 5 m)', units: 400 },
]

export const IMPACT = {
  daysPerYear: 330,
  perUnitCO2: 12.22, // kg/tahun
  perUnitO2: 8.88, // kg/tahun
  perUnitBiomass: 6.68, // kg kering/tahun
  treeCO2: 0.11, // t CO2/pohon dewasa/tahun (ekuivalensi)
  landEfficiency: 31, // ×
}

// ---------------- AIoT decision feed helper (simulasi log untuk tiap skenario) ----------------
export const AIOT_LOGS = {
  siang: [
    '11:58 — Radiasi PAR 1.842 µmol·m⁻²·s⁻¹ → LED Grow-Light dimatikan (cegah photoinhibition).',
    '12:00 — Suhu air 33,5 °C; ventilasi pasif; aerasi tetap 3,8 L/menit.',
    '12:00 — CO₂ ambien 428 ppm; serapan fotosintesis aktif puncak.',
  ],
  jamSibuk: [
    '17:28 — PM2.5 naik ke 88 µg/m³ → ring indikator MERAH, notifikasi warga via LoRaWAN.',
    '17:30 — Pompa diafragma adaptif 7,6 L/menit; LED suplemen 50% (10 W) untuk mempertahankan laju serapan CO₂.',
    '17:30 — Suhu trotoar 47 °C, suhu air 36,8 °C — delta UHI −1,8 °C·m² pada zona akar bollard.',
  ],
  malam: [
    '20:00 — Foton matahari 0 µmol → LED Fase 1 100% (20 W): 75% Merah / 15% Biru / 10% Putih.',
    '20:00 — Lampu indikator 2 W MENYALA (safety trotoar).',
    '20:00 — OD 1,25; pertumbuhan eksponensial; aerasi 5,0 L/menit.',
  ],
  praPanen: [
    'H-24 02:00 — OD 2,60 → ladang panen dalam 24 jam.',
    'H-24 02:00 — LED dialihkan ke Fase 2 Induksi Kosmetik: Biru naik ke 45% (Merah 45% / Biru 45% / Putih 10%).',
    'H-24 02:00 — Target: akumulasi lutein, karotenoid, & antioksidan untuk ekstrak kosmetik.',
  ],
  ekstrem: [
    '13:00 — Suhu air 40,6 °C ≥ ambang 40 °C → THERMAL CUT-OFF: LED off, sirkulasi udara dinaikkan.',
    '13:00 — Aerasi 7,6 L/menit untuk stripping O₂ & evaporasi pasif.',
    '13:00 — Peringatan dikirim ke gateway; menunggu suhu turun < 38 °C untuk pulih normal.',
  ],
  panen: [
    '06:00 — Rencana panen H-0: katup Harvest dibuka, 65% slurry steril dialirkan (16,4 L).',
    '06:00 — Sisa 35% inokulum dipertahankan; magnetic wiper ring menyapu biofilm dinding.',
    '06:00 — Refill/CIP dimulai; notifikasi & manifest kirim ke sentrifugasi hilir.',
  ],
}

export const PHASES = {
  0: { red: 0, blue: 0, white: 0, label: 'LED Off' },
  1: { red: 75, blue: 15, white: 10, label: 'Fase 1 · Pertumbuhan' },
  2: { red: 45, blue: 45, white: 10, label: 'Fase 2 · Induksi Kosmetik' },
}
