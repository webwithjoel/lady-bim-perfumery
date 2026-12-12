import { Menu, Search, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function Header({ onMenu, onSearch, onCart }) {
  const { itemCount } = useCart()
  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <button type="button" aria-label="Open menu" onClick={onMenu} className="grid size-11 place-items-center rounded-full text-ink">
          <Menu size={23} />
        </button>
        <a href="#top" aria-label="LadyBim Scent home" className="flex items-center gap-2">
          <img src="/images/logo-mark.png" alt="" className="h-9 w-9 object-contain" />
          <span className="font-display text-lg font-bold text-brand-dark sm:text-xl">LadyBim Scent</span>
        </a>
        <div className="flex items-center">
          <button type="button" aria-label="Search products" onClick={onSearch} className="grid size-11 place-items-center rounded-full text-ink">
            <Search size={21} />
          </button>
          <button type="button" aria-label="Open cart" onClick={onCart} className="relative grid size-11 place-items-center rounded-full text-ink">
            <ShoppingBag size={21} />
            {itemCount > 0 && <span className="absolute right-0 top-0 grid min-h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">{itemCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
