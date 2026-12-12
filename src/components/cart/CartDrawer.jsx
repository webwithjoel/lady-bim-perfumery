import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/format'
import { whatsappUrl } from '../../utils/whatsapp'
import CartLine from './CartLine'
import Checkout from './Checkout'
import OrderThankYou from './OrderThankYou'

export default function CartDrawer({ open, onClose, onShop }) {
  const [step, setStep] = useState('cart')
  const [orderUrl, setOrderUrl] = useState('')
  const { lines, itemCount, subtotal, total, lineTotal, updateQuantity, removeLine, clearCart, checkout } = useCart()

  const close = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, close])

  if (!open) return null

  function createOrder() {
    const items = lines.map((line, index) => {
      const variantOrPack = line.product.type === 'wholesale'
        ? `${line.product.packs[line.packIndex].qty} pcs pack`
        : line.variant || ''
      const quantity = line.product.type === 'wholesale' ? line.packCount : line.quantity
      const details = line.customisation?.details ? `\n   ${line.customisation.details}` : ''
      return `${index + 1}. ${line.product.name}${variantOrPack ? ` (${variantOrPack})` : ''} x${quantity} = ${formatNaira(lineTotal(line))}${details}`
    }).join('\n')
    const delivery = checkout.city === 'Other' ? 'Other city' : checkout.city
    const message = `Hello LadyBim Scent! I'd like to place an order.\n\n*ORDER*\n${items}\n\nSubtotal: ${formatNaira(subtotal)}\nDelivery (estimated, ${delivery}): ${formatNaira(total - subtotal)}\n*Total: ${formatNaira(total)}*\n\n*DELIVERY DETAILS*\nName: ${checkout.fullName}\nPhone: ${checkout.phone}\nAddress: ${checkout.address}\nCity/State: ${checkout.city}, ${checkout.state}\nPreferred date: ${checkout.date || 'Not specified'}\nNote: ${checkout.note || 'None'}\n\nCustomised items (watch, engraving) take 72 hours.\nThank you!`
    setOrderUrl(whatsappUrl(message))
    setStep('thankyou')
  }

  return (
    <div className="fixed inset-0 z-[110] bg-plum/55" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button type="button" aria-label="Close cart" onClick={close} className="absolute inset-0" />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-cream shadow-2xl">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-brand/10 px-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && <button type="button" aria-label="Back to cart" onClick={() => setStep('cart')} className="grid size-11 place-items-center"><ArrowLeft size={20} /></button>}
            <h2 className="font-display text-xl font-bold text-brand-dark">{step === 'checkout' ? 'Checkout' : step === 'thankyou' ? 'Order sent' : `Your Cart (${itemCount})`}</h2>
          </div>
          <button type="button" aria-label="Close cart" onClick={close} className="grid size-11 place-items-center"><X size={21} /></button>
        </header>

        {step === 'checkout' ? (
          <div className="flex-1 overflow-y-auto"><Checkout onBack={() => setStep('cart')} onSubmit={createOrder} /></div>
        ) : step === 'thankyou' ? (
          <OrderThankYou url={orderUrl} onRedirect={clearCart} />
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={40} className="text-brand/50" />
            <p className="mt-4 font-display text-xl font-bold text-brand-dark">Your cart is waiting for a little something.</p>
            <button type="button" onClick={() => { close(); onShop() }} className="mt-5 min-h-12 rounded-full bg-brand px-6 text-sm font-semibold text-white">Browse categories</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              {lines.map((line) => (
                <CartLine
                  key={line.key}
                  line={line}
                  total={lineTotal(line)}
                  onQuantity={(quantity) => updateQuantity(line.key, quantity)}
                  onRemove={() => removeLine(line.key)}
                />
              ))}
              <button type="button" onClick={() => { close(); onShop() }} className="my-4 min-h-11 text-sm font-semibold text-brand-dark">← Add more</button>
            </div>
            <div className="shrink-0 border-t border-brand/10 bg-white px-5 py-4">
              <div className="flex justify-between text-sm"><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></div>
              <button type="button" onClick={() => setStep('checkout')} className="mt-4 min-h-12 w-full rounded-full bg-brand text-sm font-semibold text-white">Checkout · {formatNaira(total)}</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
