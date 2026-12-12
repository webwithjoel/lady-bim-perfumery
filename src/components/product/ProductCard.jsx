import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { formatNaira } from '../../utils/format'
import VariantChips from './VariantChips'
import WholesalePacks from './WholesalePacks'
import { useCart } from '../../context/CartContext'

export default function ProductCard({ product, onCustomize }) {
  const { addLine } = useCart()
  const [variant, setVariant] = useState(product.variants?.[0] || null)
  const [packIndex, setPackIndex] = useState(0)
  const [packCount, setPackCount] = useState(1)
  const isWholesale = product.type === 'wholesale'
  const isCustom = product.type === 'custom'
  const price = isWholesale ? product.packs[packIndex].price * packCount : product.price

  function addToCart() {
    if (isCustom) {
      onCustomize?.(product)
      return
    }
    addLine({
      product,
      variant: isWholesale ? null : variant,
      quantity: 1,
      packIndex: isWholesale ? packIndex : undefined,
      packCount: isWholesale ? packCount : undefined,
    })
  }

  return (
    <article className="min-w-[168px] overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-[0_8px_24px_rgba(58,18,48,0.07)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-blush">
        <img src={`/images/${product.image}`} alt={product.name} className="h-full w-full object-cover" />
        {isWholesale && (
          <span className="absolute left-2 top-2 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-plum">Wholesale</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="min-h-10 font-display text-base leading-5 font-bold text-brand-dark">{product.name}</h3>
        <p className="mt-2 min-h-9 text-xs leading-5 text-ink/70">{product.short}</p>
        {product.hint && <p className="mt-2 text-[11px] leading-4 text-brand-dark">{product.hint}</p>}
        <VariantChips variants={product.variants} value={variant} onChange={setVariant} />
        {isWholesale && (
          <>
            <WholesalePacks packs={product.packs} packIndex={packIndex} onPackChange={setPackIndex} />
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-ink/70">Pack count</span>
              <div className="flex items-center gap-1">
                <button type="button" aria-label="Decrease pack count" onClick={() => setPackCount((value) => Math.max(1, value - 1))} className="grid size-11 place-items-center rounded-full bg-blush"><Minus size={15} /></button>
                <span className="w-7 text-center text-sm font-semibold">{packCount}</span>
                <button type="button" aria-label="Increase pack count" onClick={() => setPackCount((value) => value + 1)} className="grid size-11 place-items-center rounded-full bg-blush"><Plus size={15} /></button>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-brand-dark">Wholesale: minimum order applies.</p>
          </>
        )}
        <div className="mt-4 flex items-end justify-between gap-2">
          <strong className="text-base text-ink">{formatNaira(price)}</strong>
          <button type="button" onClick={addToCart} className="min-h-11 rounded-full bg-brand px-3 text-xs font-semibold text-white">
            {isCustom ? 'Customize' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
