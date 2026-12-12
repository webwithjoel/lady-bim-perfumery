import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { products } from '../../data/products'
import ProductCard from '../product/ProductCard'

export default function SearchOverlay({ open, onClose, onCustomize }) {
  const [query, setQuery] = useState('')
  if (!open) return null
  const results = products.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-cream" role="dialog" aria-modal="true" aria-label="Search products">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-2 border-b border-brand/10 bg-cream px-3">
        <Search size={20} className="ml-2 shrink-0 text-brand" />
        <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="h-12 min-w-0 flex-1 bg-transparent px-2 text-sm outline-none" />
        <button type="button" aria-label="Close search" onClick={onClose} className="grid size-11 place-items-center"><X size={21} /></button>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-5">
        {query && <p className="mb-4 text-sm text-ink/70">{results.length} result{results.length === 1 ? '' : 's'}</p>}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
        {query && results.length === 0 && <p className="py-16 text-center text-sm text-ink/60">No products found.</p>}
      </div>
    </div>
  )
}
