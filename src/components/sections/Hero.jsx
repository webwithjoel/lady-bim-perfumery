import { copy } from '../../data/copy'

export default function Hero({ onFindScent }) {
  return (
    <section id="top" className="relative min-h-[520px] overflow-hidden bg-cover bg-center text-white" style={{ backgroundImage: "url('/images/bombshell-minis.jpg')" }}>
      <div className="absolute inset-0 bg-plum/60" />
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-5 pb-12 sm:items-center sm:pb-0 sm:px-8">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blush">{copy.heroEyebrow}</p>
          <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-6xl">{copy.heroHeadline}</h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-white/90 sm:text-base">{copy.heroSub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={onFindScent} className="min-h-12 rounded-full bg-brand px-6 text-sm font-semibold text-white">Find My Scent</button>
            <a href="#categories" className="flex min-h-12 items-center rounded-full border border-white/70 px-6 text-sm font-semibold">Shop Perfumes</a>
          </div>
        </div>
      </div>
    </section>
  )
}
