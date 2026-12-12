import { products } from '../../data/products'
import { copy } from '../../data/copy'
import ProductCard from '../product/ProductCard'

export default function Gifts({ onViewAll, onCustomize }) {
  const giftIds = ['carlotta-gift', 'girlfriends-box', 'birthday-box', 'wallet-set', 'combo-5k']
  const giftProducts = giftIds.map((id) => products.find((product) => product.id === id)).filter(Boolean)
  return (
    <section id="gifts" className="bg-white px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-brand-dark">{copy.giftsHeading}</h2>
        <p className="mt-2 max-w-xl text-sm text-ink/70">{copy.giftsSub}</p>
        <div className="mt-7 flex gap-3 overflow-x-auto pb-3">
          {giftProducts.map((product) => (
            <div key={product.id} className="w-[168px] shrink-0 sm:w-[220px]"><ProductCard product={product} onCustomize={onCustomize} /></div>
          ))}
        </div>
        <button type="button" onClick={onViewAll} className="mt-4 min-h-11 rounded-full border border-brand px-5 text-sm font-semibold text-brand-dark">View all gift packages</button>
      </div>
    </section>
  )
}
