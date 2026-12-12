import { Menu, Search, ShoppingBag } from 'lucide-react'

export default function Header({ onMenu, onSearch }) {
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
          <button type="button" aria-label="Open cart" className="relative grid size-11 place-items-center rounded-full text-ink">
            <ShoppingBag size={21} />
          </button>
        </div>
      </div>
    </header>
  )
}
