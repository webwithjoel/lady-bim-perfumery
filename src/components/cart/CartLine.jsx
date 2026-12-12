import { Minus, Plus, Trash2 } from 'lucide-react'
import { formatNaira } from '../../utils/format'

export default function CartLine({ line, onQuantity, onRemove, total }) {
  const wholesale = line.product.type === 'wholesale'
  const label = wholesale
    ? `${line.product.packs[line.packIndex].qty} pcs · ${line.packCount} pack${line.packCount === 1 ? '' : 's'}`
    : [line.variant, line.customisation?.summary].filter(Boolean).join(' · ')

  return (
    <article className="flex gap-3 border-b border-brand/10 py-4">
      <img src={`/images/${line.product.image}`} alt={line.product.name} className="size-20 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-sm leading-5 font-bold text-brand-dark">{line.product.name}</h3>
        {label && <p className="mt-1 text-xs text-ink/60">{label}</p>}
        {line.customisation?.details && <p className="mt-1 whitespace-pre-line text-xs text-ink/60">{line.customisation.details}</p>}
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Decrease quantity" onClick={() => onQuantity(Math.max(1, (wholesale ? line.packCount : line.quantity) - 1))} className="grid size-10 place-items-center rounded-full bg-blush"><Minus size={14} /></button>
            <span className="w-6 text-center text-sm font-semibold">{wholesale ? line.packCount : line.quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => onQuantity((wholesale ? line.packCount : line.quantity) + 1)} className="grid size-10 place-items-center rounded-full bg-blush"><Plus size={14} /></button>
          </div>
          <strong className="text-sm">{formatNaira(total)}</strong>
          <button type="button" aria-label={`Remove ${line.product.name}`} onClick={onRemove} className="grid size-10 place-items-center rounded-full text-brand-dark"><Trash2 size={17} /></button>
        </div>
      </div>
    </article>
  )
}
