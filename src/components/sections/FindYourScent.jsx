import { copy } from '../../data/copy'

export default function FindYourScent({ onOpen }) {
  return (
    <section id="find-your-scent" className="bg-blush px-5 py-12 text-center">
      <div className="mx-auto max-w-xl">
        <h2 className="font-display text-3xl font-bold text-brand-dark">{copy.findHeading}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink/75">{copy.findText}</p>
        <button type="button" onClick={onOpen} className="mt-6 min-h-12 rounded-full bg-brand px-7 text-sm font-semibold text-white">Find My Scent</button>
      </div>
    </section>
  )
}
