import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/format'

export default function CartBar({ onOpen }) {
  const { itemCount, subtotal } = useCart()
  if (!itemCount) return null
  return (
    <button type="button" onClick={onOpen} className="fixed inset-x-0 bottom-0 z-30 flex min-h-14 items-center justify-between bg-brand px-5 pb-[env(safe-area-inset-bottom)] text-left text-sm font-semibold text-white shadow-[0_-8px_24px_rgba(58,18,48,0.2)]">
      <span>View Cart · {itemCount} items</span>
      <span>{formatNaira(subtotal)}</span>
    </button>
  )
}
