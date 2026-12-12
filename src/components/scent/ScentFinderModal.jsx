import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { readStorage, writeStorage } from '../../utils/storage'
import { whatsappUrl } from '../../utils/whatsapp'
import ThankYou from '../ThankYou'

const choices = {
  scents: ['Fresh and clean','Sweet and gourmand','Floral','Woody and oud','Musky','Fruity','Not sure yet'],
  for: ['Me','My partner','A friend or family member','A gift','My shop (wholesale)'],
  budget: ['Under ₦3,000','₦3,000 to ₦6,000','₦6,000 to ₦15,000','₦15,000 and above'],
  occasion: ['Everyday','Work','Date night','Owambe or wedding','Birthday or gift','Just because'],
  weather: ['Hot and humid','Cool or harmattan','Both'],
  type: ['Designer perfume','Perfume oil','Body mist','Deodorant or spray','Home or car fragrance','Any'],
}

export default function ScentFinderModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const [draft, setDraft] = useState(() => readStorage('ladybim-scent-finder', {
    scents: [], for: '', budget: '', occasion: '', weather: '', type: '', name: '', location: '', notes: '',
  }))
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    dialogRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus()
    }
  }, [open, onClose])

  useEffect(() => {
    writeStorage('ladybim-scent-finder', draft)
  }, [draft])

  if (!open) return null

  function update(key, value) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function toggleScent(value) {
    setDraft((current) => ({
      ...current,
      scents: current.scents.includes(value)
        ? current.scents.filter((item) => item !== value)
        : [...current.scents, value],
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!draft.scents.length) nextErrors.scents = 'Choose at least one scent kind.'
    if (!draft.name.trim()) nextErrors.name = 'Your name is required.'
    if (!draft.location.trim()) nextErrors.location = 'Your location is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSubmitted(true)
  }

  const message = `Hello LadyBim Scent! I'd like a custom scent recommendation.\n\nName: ${draft.name}\nLocation: ${draft.location}\nScent I like: ${draft.scents.join(', ')}\nIt is for: ${draft.for}\nBudget: ${draft.budget}\nOccasion: ${draft.occasion}\nWeather: ${draft.weather}\nProduct type: ${draft.type}\nNotes: ${draft.notes}`

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-plum/55 sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-label="Find Your Scent">
      <button type="button" aria-label="Close scent finder" onClick={onClose} className="absolute inset-0" />
      <div ref={dialogRef} tabIndex="-1" className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-cream sm:max-w-xl sm:rounded-[28px]">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-brand/10 bg-cream px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-brand">Takes under a minute</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-brand-dark">Find Your Scent</h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 place-items-center rounded-full"><X size={21} /></button>
        </header>

        {submitted ? (
          <ThankYou name={draft.name} url={whatsappUrl(message)} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 px-5 py-5">
            <fieldset>
              <legend className="text-sm font-semibold">What kind of scent do you want?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {choices.scents.map((value) => (
                  <button type="button" key={value} onClick={() => toggleScent(value)} aria-pressed={draft.scents.includes(value)} className={`min-h-11 rounded-full px-4 text-xs ${draft.scents.includes(value) ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{value}</button>
                ))}
              </div>
              {errors.scents && <p className="mt-2 text-xs text-red-700">{errors.scents}</p>}
            </fieldset>

            {[
              ['for', 'What is it for?'],
              ['budget', 'Budget'],
              ['occasion', 'Occasion'],
              ['weather', 'Weather you will wear it in'],
              ['type', 'Product type'],
            ].map(([key, label]) => (
              <fieldset key={key}>
                <legend className="text-sm font-semibold">{label}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {choices[key].map((value) => (
                    <button type="button" key={value} onClick={() => update(key, value)} aria-pressed={draft[key] === value} className={`min-h-11 rounded-full px-4 text-xs ${draft[key] === value ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{value}</button>
                  ))}
                </div>
              </fieldset>
            ))}

            <label className="block text-sm font-semibold">Your name *
              <input value={draft.name} onChange={(event) => update('name', event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-brand/20 bg-white px-4 font-normal" />
              {errors.name && <span className="mt-1 block text-xs text-red-700">{errors.name}</span>}
            </label>
            <label className="block text-sm font-semibold">Your location *
              <input value={draft.location} onChange={(event) => update('location', event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-brand/20 bg-white px-4 font-normal" />
              {errors.location && <span className="mt-1 block text-xs text-red-700">{errors.location}</span>}
            </label>
            <label className="block text-sm font-semibold">Anything else?
              <textarea value={draft.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Perfumes you already love, scents you dislike" className="mt-2 h-24 w-full rounded-xl border border-brand/20 bg-white p-4 font-normal" />
            </label>
            <button type="submit" className="min-h-12 w-full rounded-full bg-brand text-sm font-semibold text-white">Send to WhatsApp</button>
          </form>
        )}
      </div>
    </div>
  )
}
