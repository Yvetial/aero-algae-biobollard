export default function SectionHead({ kicker, title, desc, right }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <div className="mono text-xs font-semibold tracking-widest text-chl-deep uppercase">{kicker}</div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
        {desc && <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{desc}</p>}
      </div>
      {right}
    </div>
  )
}
