import { ChevronDown, Camera, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'

export default function MenuDrawer({ open, onClose }) {
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  if (!open) return null

  const categories = [
    'Designer Perfumes', 'Perfume Oils', 'Body Mists', 'Deodorants & Body Sprays',
    'Kid Sprays', 'Home & Car Fragrance', 'Watches & Accessories', 'Gift Packages', 'Wholesale',
  ]

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" aria-label="Close menu" className="absolute inset-0 bg-plum/50" onClick={onClose} />
      <aside className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-cream px-5 py-5 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <img src="/images/logo-mark.png" alt="LadyBim Scent" className="h-12 w-12" />
          <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 place-items-center rounded-full">
            <X size={22} />
          </button>
        </div>
        <nav className="flex flex-col">
          {[
            ['Home', '#top'], ['Find Your Scent', '#find-your-scent'], ['Gift Packages', '#gifts'],
            ['Wholesale', '#featured'], ['Meet Abimbola', '#meet-abimbola'], ['Reviews', '#reviews'], ['Contact', '#contact'],
          ].map(([label, href], index) => (
            index === 1 ? (
              <a key={label} href={href} onClick={onClose} className="border-b border-brand/10 py-4 font-medium">{label}</a>
            ) : (
              <a key={label} href={href} onClick={onClose} className="border-b border-brand/10 py-4 font-medium">{label}</a>
            )
          ))}
          <button type="button" onClick={() => setCategoriesOpen((value) => !value)} className="flex min-h-12 items-center justify-between border-b border-brand/10 py-4 text-left font-medium">
            Shop by Category <ChevronDown size={18} className={categoriesOpen ? 'rotate-180' : ''} />
          </button>
          {categoriesOpen && (
            <div className="py-2 pl-4">
              {categories.map((category) => (
                <a key={category} href="#categories" onClick={onClose} className="block py-3 text-sm text-brand-dark">{category}</a>
              ))}
            </div>
          )}
          <a href="https://instagram.com/ladybimscent_and_more" target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-3 border-b border-brand/10 py-4 font-medium">
            <Camera size={19} /> Instagram
          </a>
          <a href="https://wa.me/2348147609567?text=Hello%20LadyBim%20Scent" target="_blank" rel="noreferrer" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-semibold text-white">
            <MessageCircle size={20} /> WhatsApp
          </a>
        </nav>
      </aside>
    </div>
  )
}
