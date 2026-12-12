import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/format'

const states = ['Oyo', 'Ondo', 'Lagos', 'Osun', 'Other']

export default function Checkout({ onBack, onSubmit }) {
  const { lines, checkout, setCheckout, subtotal, fee, total, lineTotal } = useCart()
  const [error, setError] = useState('')

  function update(key, value) {
    setCheckout((current) => ({ ...current, [key]: value }))
  }

  function submit(event) {
    event.preventDefault()
    if (!lines.length) {
      setError('Your cart is empty.')
      return
    }
    setError('')
    onSubmit()
  }

  return (
    <form onSubmit={submit} className="space-y-4 px-5 py-5">
      <button type="button" onClick={onBack} className="min-h-11 text-sm font-semibold text-brand-dark">← Back to cart</button>
      <h3 className="font-display text-2xl font-bold text-brand-dark">Delivery details</h3>
      <label className="block text-sm font-medium">Full name *
        <input required value={checkout.fullName} onChange={(event) => update('fullName', event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-brand/20 bg-white px-3" />
      </label>
      <label className="block text-sm font-medium">Phone *
        <input required type="tel" value={checkout.phone} onChange={(event) => update('phone', event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-brand/20 bg-white px-3" />
      </label>
      <label className="block text-sm font-medium">Delivery address *
        <textarea required value={checkout.address} onChange={(event) => update('address', event.target.value)} className="mt-1 h-20 w-full rounded-xl border border-brand/20 bg-white p-3" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">City *
          <select required value={checkout.city} onChange={(event) => update('city', event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-brand/20 bg-white px-3">
            <option value="">Select</option><option>Ibadan</option><option>Akure</option><option>Other</option>
          </select>
        </label>
        <label className="block text-sm font-medium">State *
          <select required value={checkout.state} onChange={(event) => update('state', event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-brand/20 bg-white px-3">
            <option value="">Select</option>{states.map((state) => <option key={state}>{state}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">Preferred delivery date (optional)
        <input type="date" value={checkout.date} onChange={(event) => update('date', event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-brand/20 bg-white px-3" />
      </label>
      <label className="block text-sm font-medium">Delivery note (optional)
        <textarea value={checkout.note} onChange={(event) => update('note', event.target.value)} className="mt-1 h-20 w-full rounded-xl border border-brand/20 bg-white p-3" />
      </label>
      <div className="rounded-2xl bg-white p-4">
        <h4 className="mb-3 text-sm font-bold text-brand-dark">Order summary</h4>
        {lines.map((line) => <p key={line.key} className="flex justify-between gap-3 py-1 text-xs"><span>{line.product.name}</span><span>{formatNaira(lineTotal(line))}</span></p>)}
        <p className="mt-3 flex justify-between border-t border-brand/10 pt-3 text-sm"><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></p>
        <p className="mt-2 flex justify-between text-sm"><span>Delivery (estimated)</span><strong>{formatNaira(fee)}</strong></p>
        <p className="mt-2 flex justify-between text-base font-bold"><span>Total</span><strong>{formatNaira(total)}</strong></p>
      </div>
      <p className="text-xs leading-5 text-ink/65">Payment is by bank transfer after Abimbola confirms your order on WhatsApp.</p>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button type="submit" className="min-h-12 w-full rounded-full bg-[#25D366] text-sm font-semibold text-white">Send order on WhatsApp</button>
    </form>
  )
}
