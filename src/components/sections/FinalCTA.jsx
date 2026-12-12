import { MessageCircle } from 'lucide-react'
import { copy } from '../../data/copy'

export default function FinalCTA({ onFindScent }) {
  return (
    <section className="relative overflow-hidden bg-plum px-5 py-14 text-white">
      <div className="absolute inset-0 opacity-15"><img src="/images/brand-bag.jpg" alt="" className="h-full w-full object-cover" /></div>
      <div className="relative mx-auto max-w-xl text-center">
        <h2 className="font-display text-4xl font-bold">{copy.finalHeadline}</h2>
        <p className="mt-3 text-sm text-white/80">{copy.finalSub}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="https://wa.me/2348147609567?text=Hello%20LadyBim%20Scent%2C%20I%27d%20like%20to%20place%20an%20order." target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold">
            <MessageCircle size={19} /> Order on WhatsApp
          </a>
          <button type="button" onClick={onFindScent} className="min-h-12 rounded-full border border-white/70 px-6 text-sm font-semibold">Find My Scent</button>
        </div>
      </div>
    </section>
  )
}
