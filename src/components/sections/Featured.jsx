import { products } from '../../data/products'
import { copy } from '../../data/copy'
import ProductCard from '../product/ProductCard'

export default function Featured({ onCustomize }) {
  const featured = products.filter((product) => product.featured)
  return (
    <section id="featured" className="px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-brand-dark">{copy.featuredHeading}</h2>
        <p className="mt-2 text-sm text-ink/70">{copy.featuredSub}</p>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </div>
    </section>
  )
}
