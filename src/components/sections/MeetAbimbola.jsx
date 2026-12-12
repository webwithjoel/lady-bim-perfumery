import { MessageCircle } from 'lucide-react'
import { copy } from '../../data/copy'

export default function MeetAbimbola() {
  return (
    <section id="meet-abimbola" className="bg-cream px-5 py-14">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">
        <div className="grid grid-cols-[3fr_2fr] items-end gap-3">
          <img src="/images/founder.jpg" alt="Abimbola" className="h-[360px] w-full rounded-3xl object-cover shadow-xl" />
          <img src="/images/brand-bag.jpg" alt="LadyBim Scent brand bag" className="h-[230px] w-full rounded-2xl object-cover shadow-lg" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{copy.meetEyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-brand-dark">{copy.meetHeading}</h2>
          <p className="mt-5 text-sm leading-7 text-ink/75">{copy.meetBody}</p>
          <a href="https://wa.me/2348147609567?text=Hello%20Abimbola%2C%20I%27d%20like%20to%20shop%20at%20LadyBim%20Scent." target="_blank" rel="noreferrer" className="mt-6 flex min-h-12 w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white">
            <MessageCircle size={19} /> Chat with Abimbola
          </a>
        </div>
      </div>
    </section>
  )
}
