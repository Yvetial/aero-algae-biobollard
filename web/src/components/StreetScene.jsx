// StreetScene — SVG animasi trotoar tropis dengan Bio-Bollard & halte solar microgrid

function skyColors(sky) {
  switch (sky) {
    case 'night': return { top: '#0B1B3A', bottom: '#1E3A5F', ground: '#1F2A2E', sidewalk: '#2B3640', sun: 0 }
    case 'dusk': return { top: '#F59E0B', bottom: '#FB923C', ground: '#3B4A4A', sidewalk: '#4B5A58', sun: 0.4 }
    case 'dawn': return { top: '#93C5FD', bottom: '#FDE68A', ground: '#3F5A4E', sidewalk: '#52645E', sun: 0.25 }
    case 'hot': return { top: '#7DD3FC', bottom: '#FEF08A', ground: '#5B6B5E', sidewalk: '#6B7A6E', sun: 1 }
    default: return { top: '#38BDF8', bottom: '#BAE6FD', ground: '#4E6B5A', sidewalk: '#6A7F70', sun: 1 }
  }
}

function ledGlow(phase, powerPct) {
  if (!phase || powerPct <= 0) return { color: '#94A3B8', opacity: 0 }
  return { color: phase === 1 ? '#FF3D7F' : '#6D5BFF', opacity: powerPct / 100 }
}

function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
function mixColor(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b)
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}

const BUBBLES = Array.from({ length: 18 }, (_, i) => ({
  x: 6 + ((i * 37) % 80),
  r: 1.4 + (i % 4) * 0.55,
  delay: (i * 0.37) % 4,
  dur: 2.4 + (i % 5) * 0.55,
}))

export default function StreetScene({ state }) {
  const sky = skyColors(state.sky)
  const glow = ledGlow(state.led.phase, state.led.powerPct)
  const isNight = state.sky === 'night'
  const aqi = state.aqiColor
  const odNorm = Math.min(1, Math.max(0, (state.od - 0.5) / 2.5))
  const algaeTop = mixColor('#BEF264', '#14532D', odNorm)
  const algaeBot = mixColor('#86EFAC', '#052E16', odNorm)
  const fast = state.aeration > 5
  const bubbleDur = fast ? 1.7 : 3.2
  const pushX = fast ? -5 : 0

  return (
    <svg viewBox="0 0 640 760" className="h-auto w-full" role="img" aria-label="Ilustrasi trotoar tropis dengan Bio-Bollard dan halte solar microgrid">
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} /><stop offset="100%" stopColor={sky.bottom} />
        </linearGradient>
        <linearGradient id="ss-algae" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={algaeTop} /><stop offset="100%" stopColor={algaeBot} />
        </linearGradient>
        <linearGradient id="ss-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity=".55" /><stop offset="30%" stopColor="#fff" stopOpacity=".04" /><stop offset="100%" stopColor="#fff" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id="ss-led" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F0ABFC" /><stop offset="50%" stopColor={glow.color} /><stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
        <radialGradient id="ss-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity=".95" /><stop offset="40%" stopColor="#FDE047" stopOpacity=".5" /><stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <filter id="ss-blur"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id="ss-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="ss-bollard-clip"><rect x="204" y="158" width="108" height="512" rx="14" /></clipPath>
        <clipPath id="ss-culture-clip"><rect x="212" y="190" width="92" height="418" rx="8" /></clipPath>
      </defs>

      {/* ===== SKY ===== */}
      <rect x="0" y="0" width="640" height="420" fill="url(#ss-sky)" />
      {sky.sun > 0 ? (
        <g opacity={sky.sun}>
          <circle cx="520" cy="150" r="120" fill="url(#ss-sun)" />
          <circle cx="520" cy="150" r="30" fill="#FEF9C3" />
        </g>
      ) : (
        <g opacity=".85">
          <circle cx="520" cy="140" r="24" fill="#E2E8F0" />
          <circle cx="530" cy="134" r="20" fill={sky.top} />
        </g>
      )}
      <g opacity={isNight ? 0.12 : 0.55} fill="#fff">
        <ellipse cx="120" cy="120" rx="70" ry="16" /><ellipse cx="170" cy="108" rx="44" ry="13" />
        <ellipse cx="400" cy="86" rx="54" ry="12" />
      </g>

      {/* ===== GREY INFRASTRUCTURE ===== */}
      <rect x="0" y="260" width="150" height="160" fill={isNight ? '#1E293B' : '#CBD5E1'} />
      <rect x="150" y="220" width="110" height="200" fill={isNight ? '#243447' : '#E2E8F0'} />
      <rect x="260" y="280" width="90" height="140" fill={isNight ? '#1F2A3A' : '#D7E0E6'} />
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={14 + (i % 5) * 26} y={282 + Math.floor(i / 5) * 30} width="14" height="16" fill={isNight ? '#FDE68A' : '#F8FAFC'} opacity={isNight ? 0.5 : 0.7} />
      ))}
      {Array.from({ length: 15 }).map((_, i) => (
        <rect key={`b${i}`} x={162 + (i % 5) * 18} y={240 + Math.floor(i / 5) * 34} width="10" height="18" fill={isNight ? '#FDE68A' : '#94A3B8'} opacity={isNight ? 0.4 : 0.35} />
      ))}

      {/* ===== POLUTION HAZE ===== */}
      {state.pollution > 60 && (
        <g opacity={Math.min(0.5, (state.pollution - 60) / 110)} fill="#94A3B8">
          <ellipse cx="380" cy="330" rx="260" ry="42" filter="url(#ss-blur)" />
          <ellipse cx="180" cy="300" rx="160" ry="28" filter="url(#ss-blur)" />
          <ellipse cx="520" cy="360" rx="120" ry="30" filter="url(#ss-blur)" />
        </g>
      )}

      {/* ===== TROTOAR ===== */}
      <rect x="0" y="420" width="640" height="340" fill={sky.ground} />
      <rect x="0" y="438" width="640" height="300" fill={sky.sidewalk} />
      <line x1="0" x2="640" y1="420" y2="420" stroke="#000" strokeOpacity=".18" strokeWidth="2" />

      {/* furniture zone 0,30 m */}
      <rect x="128" y="450" width="130" height="290" fill={isNight ? '#3A4652' : '#7E8F86'} opacity=".55" />
      <rect x="128" y="450" width="130" height="290" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="7 5" opacity=".8" />
      <text x="193" y="470" textAnchor="middle" fontSize="9.5" className="mono" fill="#fff" opacity=".92">furniture zone 0,30 m</text>
      {/* ruang pejalan kaki 0,75 m */}
      <rect x="266" y="450" width="360" height="290" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="7 5" opacity=".5" />
      <text x="446" y="470" textAnchor="middle" fontSize="9.5" className="mono" fill="#fff" opacity=".9">ruang pejalan kaki ≥ 0,75 m</text>

      {/* pejalan kaki */}
      <g opacity=".65" fill="#fff">
        <circle cx="330" cy="600" r="6" /><rect x="325" y="608" width="10" height="22" rx="4" />
        <rect x="325" y="630" width="4" height="18" rx="2" /><rect x="331" y="630" width="4" height="18" rx="2" />
        <circle cx="392" cy="632" r="6" /><rect x="387" y="640" width="10" height="22" rx="4" />
        <rect x="387" y="662" width="4" height="18" rx="2" /><rect x="393" y="662" width="4" height="18" rx="2" />
      </g>

      {/* jalan + kendaraan */}
      <rect x="0" y="734" width="640" height="26" fill="#1F2937" />
      <line x1="0" x2="640" y1="760" y2="760" stroke="#FDE047" strokeWidth="3" strokeDasharray="16 14" />
      <rect x="40" y="738" width="60" height="16" rx="5" fill={isNight ? '#475569' : '#94A3B8'} />
      <rect x="52" y="732" width="36" height="10" rx="4" fill={isNight ? '#475569' : '#94A3B8'} />

      {/* ===== KABEL 24V DC ===== */}
      <path d="M 560 700 H 380 Q 330 700 312 676 V 666" fill="none" stroke={isNight ? '#22D3EE' : '#0EA5E9'} strokeWidth="2.4" strokeDasharray="6 5" opacity=".85" />
      <text x="452" y="694" textAnchor="middle" fontSize="9" className="mono" fill="#E0F2FE">24V DC · kabel bawah tanah</text>

      {/* ===== HALTE SOLAR MICROGRID ===== */}
      <g transform="translate(470, 360)">
        <rect x="0" y="0" width="160" height="14" rx="4" fill="#0F172A" />
        <rect x="6" y="2" width="148" height="10" rx="2" fill="#1D4ED8" opacity=".85" />
        <rect x="8" y="14" width="6" height="200" fill="#334155" />
        <rect x="146" y="14" width="6" height="200" fill="#334155" />
        <rect x="20" y="150" width="120" height="8" rx="3" fill="#475569" />
        <rect x="28" y="158" width="6" height="56" fill="#334155" /><rect x="126" y="158" width="6" height="56" fill="#334155" />
        <rect x="0" y="208" width="160" height="10" rx="3" fill="#334155" />
        <g transform="translate(40,44) rotate(-12)">
          <rect x="0" y="0" width="84" height="48" rx="4" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="1.5" />
          {[1, 2, 3].map((i) => <line key={i} x1={i * 21} x2={i * 21} y1="0" y2="48" stroke="#93C5FD" strokeWidth="1" />)}
          {[1, 2].map((i) => <line key={`h${i}`} x1="0" x2="84" y1={i * 16} y2={i * 16} stroke="#93C5FD" strokeWidth="1" />)}
        </g>
        <text x="80" y="250" textAnchor="middle" fontSize="9.5" className="mono" fill="#E2E8F0">Shared Solar Microgrid</text>
        <text x="80" y="263" textAnchor="middle" fontSize="9" className="mono" fill="#93C5FD">3 × 450 Wp = 1,35 kWp / 10 unit</text>
      </g>

      {/* ===== BIO-BOLLARD ===== */}
      <g>
        <ellipse cx="258" cy="672" rx="74" ry="12" fill="#000" opacity=".25" />
        <rect x="214" y="654" width="88" height="16" rx="4" fill="#334155" />
        <rect x="232" y="644" width="52" height="14" rx="3" fill="#475569" />

        <g clipPath="url(#ss-bollard-clip)">
          {/* latar */}
          <rect x="204" y="158" width="108" height="512" fill="#F1F5F9" />
          {/* headspace z85-92 */}
          <rect x="204" y="158" width="108" height="60" fill={isNight ? '#1E3A5F' : '#E0F2FE'} />
          <line x1="210" x2="306" y1="190" y2="190" stroke="#0284C7" strokeWidth="2" strokeDasharray="2 3" />
          {/* kultur z15-85 → y 190..608 */}
          <rect x="204" y="190" width="108" height="418" fill="url(#ss-algae)" />
          <g clipPath="url(#ss-culture-clip)">
            {BUBBLES.map((b, i) => (
              <g key={i} style={{ '--dur': `${bubbleDur + (i % 3) * 0.25}s`, '--delay': `-${b.delay}s`, '--rise': '-430px' }}>
                <circle cx={212 + b.x} cy="600" r={b.r} fill="#fff" opacity=".7" className="bubble" style={{ transform: pushX ? `translateX(${pushX}px)` : undefined }} />
              </g>
            ))}
            {/* LED glow di belakang kultur */}
            <rect x="204" y="190" width="108" height="418" fill={glow.color} opacity={0.3 * glow.opacity} style={{ transition: 'opacity .6s' }} />
          </g>
          {/* inner sleeve line */}
          <rect x="214" y="190" width="88" height="418" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />

          {/* bilah LED kiri & kanan */}
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <rect x="206" y={214 + k * 128} width="6" height="96" rx="3" fill="url(#ss-led)" opacity={0.35 + 0.65 * glow.opacity} style={{ transition: 'opacity .6s' }} />
              <rect x="304" y={214 + k * 128} width="6" height="96" rx="3" fill="url(#ss-led)" opacity={0.35 + 0.65 * glow.opacity} style={{ transition: 'opacity .6s' }} />
            </g>
          ))}
          {glow.opacity > 0 && (
            <g opacity={glow.opacity}>
              <rect x="196" y="200" width="30" height="400" fill={glow.color} opacity=".22" filter="url(#ss-blur)" />
              <rect x="290" y="200" width="30" height="400" fill={glow.color} opacity=".22" filter="url(#ss-blur)" />
            </g>
          )}

          {/* dry bay inti kering */}
          <rect x="240" y="190" width="36" height="418" fill="#E2E8F0" />
          <rect x="240" y="190" width="36" height="418" fill="none" stroke="#64748B" strokeOpacity=".55" strokeWidth="1.2" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x="244" y={204 + k * 34} width="28" height="24" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth=".8" />
          ))}
          <text x="258" y="290" textAnchor="middle" fontSize="6.5" className="mono" fill="#475569" transform="rotate(-90 258 290)">DRY BAY · ESP32</text>

          {/* probe */}
          <circle cx="286" cy="476" r="3.5" fill="#fff" stroke="#0F172A" strokeWidth="1.3" />
          <circle cx="230" cy="386" r="3.5" fill="#fff" stroke="#0F172A" strokeWidth="1.3" />

          {/* wiper ring */}
          <rect x="236" y="342" width="44" height="5" rx="2.5" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 3" />

          {/* base zone z0-15 → y 608..654 */}
          <rect x="204" y="608" width="108" height="46" fill="#E2E8F0" />
          <rect x="209" y="612" width="30" height="16" rx="2" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1" />
          <rect x="243" y="612" width="24" height="16" rx="2" fill="#7DD3FC" stroke="#0EA5E9" strokeWidth="1" />
          <rect x="271" y="612" width="36" height="16" rx="2" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1" />
          <text x="258" y="623" textAnchor="middle" fontSize="6" className="mono" fill="#0C4A6E">HEPA</text>
          <rect x="209" y="633" width="30" height="16" rx="2" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1" />
          <rect x="243" y="633" width="24" height="16" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          <rect x="271" y="633" width="36" height="16" rx="2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1" />
          <text x="224" y="644" textAnchor="middle" fontSize="6" className="mono" fill="#166534">pompa</text>
          <text x="255" y="644" textAnchor="middle" fontSize="6" className="mono" fill="#92400E">sparg</text>
          <text x="289" y="644" textAnchor="middle" fontSize="6" className="mono" fill="#9D174D">katup</text>

          {/* gelas reflektif outer */}
          <rect x="204" y="158" width="108" height="512" fill="url(#ss-glass)" />
        </g>

        {/* garis tepi body */}
        <rect x="204" y="158" width="108" height="512" rx="14" fill="none" stroke="#0F172A" strokeOpacity=".55" strokeWidth="2.2" />

        {/* ring indikator z92-94 → y 168..178 */}
        <rect x="204" y="168" width="108" height="12" fill={aqi} className="aqi-pulse" style={{ transition: 'fill .6s' }} />
        <rect x="204" y="168" width="108" height="12" fill="none" stroke="#0F172A" strokeOpacity=".35" strokeWidth="1" />
        {isNight && <rect x="196" y="166" width="124" height="16" rx="8" fill={aqi} opacity=".35" filter="url(#ss-blur)" />}

        {/* top cap */}
        <path d="M200 168 Q258 150 316 168 L316 158 Q258 140 200 158 Z" fill="#1F2937" />
        <line x1="212" x2="250" y1="162" y2="162" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="266" x2="304" y1="162" y2="162" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="262" y1="158" x2="262" y2="152" stroke="#FDE68A" strokeWidth="1.4" />
        <circle cx="262" cy="151" r="2" fill="#FDE68A" />

        {/* aliran udara masuk (kiri bawah, ke HEPA) */}
        <g opacity={0.55 + (fast ? 0.35 : 0)}>
          <path d="M150 640 h44" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="3 3" fill="none" />
          <polygon points="196,640 188,636 188,644" fill="#0EA5E9" />
        </g>
        {/* udara bersih naik ke sparger */}
        <line x1="255" y1="633" x2="255" y2="640" stroke="#0EA5E9" strokeWidth="1.5" opacity=".6" />

        {/* semburan CO2 / O2 guide (opsional) */}
        <g opacity=".75">
          <path d="M 312 220 q 26 -18 50 -22" fill="none" stroke="#16A34A" strokeWidth="1.6" strokeDasharray="4 4" />
          <text x="366" y="196" fontSize="9" className="mono" fill="#166534">CO₂ → O₂</text>
        </g>
      </g>

      {/* label bollard */}
      <g className="mono">
        <text x="258" y="690" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">AERO-ALGAE · unit A-01</text>
        <text x="258" y="703" textAnchor="middle" fontSize="8.5" fill="#E2E8F0" opacity=".85">Ø 30 cm × 100 cm · 25,3 L</text>
      </g>

      {/* ground shadow overlay for night */}
      {isNight && <rect x="0" y="0" width="640" height="760" fill="#0B1B3A" opacity=".18" pointerEvents="none" />}
    </svg>
  )
}
