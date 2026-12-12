import { ArrowLeft, X } from 'lucide-react'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import ProductCard from './ProductCard'

export default function CategoryPanel({ categoryId, onClose, onCustomize }) {
  if (!categoryId) return null
  const category = categories.find((item) => item.id === categoryId)
  const categoryProducts = products.filter((product) =>
    product.category === categoryId || product.alsoIn?.includes(categoryId),
  )

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-cream" role="dialog" aria-modal="true" aria-label={`${category?.name} products`}>
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-brand/10 bg-cream px-4">
        <button type="button" onClick={onClose} className="flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold text-brand-dark">
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="font-display text-lg font-bold text-brand-dark">{category?.name}</h2>
        <button type="button" aria-label="Close category" onClick={onClose} className="grid size-11 place-items-center">
          <X size={21} />
        </button>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categoryProducts.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </div>
    </div>
  )
}
