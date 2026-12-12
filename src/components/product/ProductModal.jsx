import { useEffect, useMemo, useRef, useState } from 'react'
import { Minus, Plus, X } from 'lucide-react'
import VariantChips from './VariantChips'
import WholesalePacks from './WholesalePacks'
import { addOnTotal, unitPrice, packTotal } from '../../utils/pricing'
import { formatNaira } from '../../utils/format'

export default function ProductModal({ product, onClose, onAdd }) {
  const dialogRef = useRef(null)
  const [variant, setVariant] = useState(product?.variants?.[0] || null)
  const [quantity, setQuantity] = useState(1)
  const [packIndex, setPackIndex] = useState(0)
  const [packCount, setPackCount] = useState(1)
  const [dialColour, setDialColour] = useState('Silver')
  const [dialName, setDialName] = useState('')
  const [engraving, setEngraving] = useState('')
  const [walletColour, setWalletColour] = useState('Black')
  const [giftFor, setGiftFor] = useState('Her')
  const [occasion, setOccasion] = useState('')
  const [scentFamily, setScentFamily] = useState('Sweet')
  const [messageCard, setMessageCard] = useState(false)
  const [cardMessage, setCardMessage] = useState('')
  const [premiumBag, setPremiumBag] = useState(false)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!product) return undefined
    const previous = document.activeElement
    dialogRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea, select, a[href]')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus()
    }
  }, [product, onClose])

  const total = useMemo(() => {
    if (!product) return 0
    if (product.type === 'wholesale') return packTotal(product, packIndex, packCount)
    if (product.type === 'custom') {
      const addOns = addOnTotal({}, { messageCard, premiumBag })
      return (unitPrice(product) + addOns) * quantity
    }
    return unitPrice(product) * quantity
  }, [product, packIndex, packCount, quantity, messageCard, premiumBag])

  if (!product) return null

  const isCustom = product.type === 'custom'
  const isBox = product.id === 'girlfriends-box' || product.id === 'birthday-box'

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-plum/55 sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <button type="button" aria-label="Close product details" onClick={onClose} className="absolute inset-0" />
      <div ref={dialogRef} tabIndex="-1" className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-cream sm:max-w-lg sm:rounded-[28px]">
        <header className="sticky top-0 z-10 flex items-start gap-3 border-b border-brand/10 bg-cream px-4 py-4">
          <img src={`/images/${product.image}`} alt={product.name} className="size-16 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <h2 id="product-modal-title" className="font-display text-xl leading-6 font-bold text-brand-dark">{product.name}</h2>
            {isCustom && <p className="mt-1 text-xs text-brand-dark">Customised items take 72 hours to produce.</p>}
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full"><X size={21} /></button>
        </header>

        <div className="px-5 py-5">
          {isCustom && (
            <div className="mb-4 rounded-xl bg-gold/15 px-4 py-3 text-xs font-semibold text-brand-dark">Production takes 72 hours.</div>
          )}

          {product.variants && <VariantChips variants={product.variants} value={variant} onChange={setVariant} />}

          {product.type === 'wholesale' && (
            <>
              <WholesalePacks packs={product.packs} packIndex={packIndex} onPackChange={setPackIndex} />
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-medium">Pack count</span>
                <div className="flex items-center">
                  <button type="button" aria-label="Decrease pack count" onClick={() => setPackCount((value) => Math.max(1, value - 1))} className="grid size-11 place-items-center rounded-full bg-blush"><Minus size={16} /></button>
                  <span className="w-10 text-center font-semibold">{packCount}</span>
                  <button type="button" aria-label="Increase pack count" onClick={() => setPackCount((value) => value + 1)} className="grid size-11 place-items-center rounded-full bg-blush"><Plus size={16} /></button>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-dark">Wholesale: minimum order applies.</p>
            </>
          )}

          {product.id === 'custom-watch' && (
            <div className="space-y-4">
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Dial colour</legend>
                <div className="flex flex-wrap gap-2">
                  {['Silver','Gold','Black','Rose Gold'].map((colour) => (
                    <button type="button" key={colour} onClick={() => setDialColour(colour)} aria-pressed={dialColour === colour} className={`min-h-11 rounded-full px-4 text-xs font-medium ${dialColour === colour ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{colour}</button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-ink/60">Tell us the colour you love</p>
              </fieldset>
              <label className="block text-sm font-semibold">Name or word on the dial
                <input value={dialName} onChange={(event) => setDialName(event.target.value)} maxLength={10} className="mt-2 h-12 w-full rounded-xl border border-brand/20 bg-white px-4 font-normal outline-none" />
                <span className="mt-1 block text-xs font-normal text-ink/60">Appears on the watch face, e.g. a name</span>
              </label>
              <p className="text-xs text-ink/70">Gift box included.</p>
            </div>
          )}

          {product.id === 'wallet-set' && (
            <div className="space-y-4">
              <label className="block text-sm font-semibold">Engraving text
                <input value={engraving} onChange={(event) => setEngraving(event.target.value)} maxLength={12} className="mt-2 h-12 w-full rounded-xl border border-brand/20 bg-white px-4 font-normal outline-none" />
                <span className="mt-1 block text-xs font-normal text-ink/60">Engraved on the wallet, pen and keyholder</span>
              </label>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Wallet colour</legend>
                {['Black','Brown'].map((colour) => (
                  <button type="button" key={colour} onClick={() => setWalletColour(colour)} aria-pressed={walletColour === colour} className={`mr-2 min-h-11 rounded-full px-5 text-xs font-medium ${walletColour === colour ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{colour}</button>
                ))}
              </fieldset>
            </div>
          )}

          {isBox && (
            <div className="space-y-4">
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Who it is for</legend>
                {['Her','Him','Friend','Child'].map((value) => (
                  <button type="button" key={value} onClick={() => setGiftFor(value)} aria-pressed={giftFor === value} className={`mr-2 mb-2 min-h-11 rounded-full px-4 text-xs ${giftFor === value ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{value}</button>
                ))}
              </fieldset>
              <label className="block text-sm font-semibold">Occasion
                <input value={occasion} onChange={(event) => setOccasion(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-brand/20 bg-white px-4 font-normal outline-none" />
              </label>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Preferred scent family</legend>
                {['Sweet','Fresh','Floral','Woody','Not sure'].map((value) => (
                  <button type="button" key={value} onClick={() => setScentFamily(value)} aria-pressed={scentFamily === value} className={`mr-2 mb-2 min-h-11 rounded-full px-4 text-xs ${scentFamily === value ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{value}</button>
                ))}
              </fieldset>
              <label className="flex min-h-12 items-center gap-3 text-sm">
                <input type="checkbox" checked={messageCard} onChange={(event) => setMessageCard(event.target.checked)} className="size-5" />
                Add a handwritten message card (+₦500)
              </label>
              {messageCard && <textarea value={cardMessage} onChange={(event) => setCardMessage(event.target.value)} placeholder="Your message" className="h-24 w-full rounded-xl border border-brand/20 bg-white p-4 text-sm" />}
              <label className="flex min-h-12 items-center gap-3 text-sm">
                <input type="checkbox" checked={premiumBag} onChange={(event) => setPremiumBag(event.target.checked)} className="size-5" />
                Premium LadyBim gift bag (+₦1,500)
              </label>
            </div>
          )}

          {isCustom && (
            <label className="mt-5 block text-sm font-semibold">Note
              <textarea value={note} onChange={(event) => setNote(event.target.value)} className="mt-2 h-24 w-full rounded-xl border border-brand/20 bg-white p-4 font-normal" />
              {isBox && <span className="mt-1 block text-xs font-normal text-ink/60">Tell us their taste and we will pack the box around it.</span>}
            </label>
          )}

          {isCustom && (
            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid size-11 place-items-center rounded-full bg-blush"><Minus size={16} /></button>
                <span className="w-10 text-center font-semibold">{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)} className="grid size-11 place-items-center rounded-full bg-blush"><Plus size={16} /></button>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-brand/10 pt-5">
            <strong className="text-xl text-ink">{formatNaira(total)}</strong>
            <button
              type="button"
              onClick={() => onAdd(product.type === 'wholesale'
                ? { product, quantity: 1, packIndex, packCount }
                : {
                    product,
                    variant,
                    quantity,
                    selection: { messageCard, premiumBag },
                    customisation: {
                      summary: product.id === 'custom-watch' ? `${dialColour}${dialName ? ` · ${dialName}` : ''}` : product.id === 'wallet-set' ? `${walletColour}${engraving ? ` · ${engraving}` : ''}` : `${giftFor}${occasion ? ` · ${occasion}` : ''} · ${scentFamily}`,
                      details: [
                        product.id === 'custom-watch' && `Dial: ${dialColour}${dialName ? `; text: ${dialName}` : ''}`,
                        product.id === 'wallet-set' && `Wallet: ${walletColour}${engraving ? `; engraving: ${engraving}` : ''}`,
                        isBox && `For: ${giftFor}; occasion: ${occasion || 'Not specified'}; scent family: ${scentFamily}`,
                        messageCard && `Message card: ${cardMessage || 'Message to be provided'}`,
                        premiumBag && 'Premium LadyBim gift bag',
                        note && `Note: ${note}`,
                      ].filter(Boolean).join('\n'),
                    },
                  })}
              className="min-h-12 rounded-full bg-brand px-6 text-sm font-semibold text-white"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
