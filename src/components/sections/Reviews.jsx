import { copy } from '../../data/copy'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-blush px-5 py-14 text-center">
      <div className="mx-auto max-w-lg">
        <h2 className="font-display text-3xl font-bold text-brand-dark">{copy.reviewsHeading}</h2>
        <img src="/images/review-chat.jpg" alt="Customer WhatsApp feedback" className="mt-7 w-full rounded-3xl object-cover shadow-xl" />
        <p className="mt-4 text-sm text-ink/70">{copy.reviewsCaption}</p>
      </div>
    </section>
  )
}
