import { ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import { copy } from '../../data/copy'

export default function Categories({ onCategory }) {
  return (
    <section id="categories" className="px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-brand-dark">{copy.categoriesHeading}</h2>
        <p className="mt-2 text-sm text-ink/70">{copy.categoriesSub}</p>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
          {categories.map((category) => {
            const count = products.filter((product) => product.category === category.id || product.alsoIn?.includes(category.id)).length
            return (
              <button key={category.id} type="button" onClick={() => onCategory(category.id)} className="relative aspect-[4/3] overflow-hidden rounded-2xl text-left text-white">
                <img src={`/images/${category.image}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/25 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
                  <div>
                    <span className="block font-display text-base leading-5 font-bold sm:text-xl">{category.name}</span>
                    <span className="mt-1 block text-[10px] text-white/75">{count} products</span>
                  </div>
                  <ArrowRight size={18} />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
