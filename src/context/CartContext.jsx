/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage, removeStorage } from '../utils/storage'
import { cartSubtotal, deliveryFee, lineTotal, orderTotal } from '../utils/pricing'

const CartContext = createContext(null)
const CART_KEY = 'ladybim-cart'
const CHECKOUT_KEY = 'ladybim-checkout'

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => readStorage(CART_KEY, []))
  const [checkout, setCheckout] = useState(() => readStorage(CHECKOUT_KEY, {
    fullName: '', phone: '', address: '', city: '', state: '', note: '', date: '',
  }))

  useEffect(() => writeStorage(CART_KEY, lines), [lines])
  useEffect(() => writeStorage(CHECKOUT_KEY, checkout), [checkout])

  const value = useMemo(() => ({
    lines,
    checkout,
    setCheckout,
    addLine(line) {
      setLines((current) => [...current, { ...line, key: `${line.product.id}-${Date.now()}-${Math.random()}` }])
    },
    updateQuantity(key, quantity) {
      setLines((current) => current.map((line) => line.key === key
        ? { ...line, quantity: Math.max(1, quantity), packCount: line.product.type === 'wholesale' ? Math.max(1, quantity) : line.packCount }
        : line))
    },
    removeLine(key) {
      setLines((current) => current.filter((line) => line.key !== key))
    },
    clearCart() {
      setLines([])
      removeStorage(CART_KEY)
    },
    subtotal: cartSubtotal(lines),
    fee: deliveryFee(checkout.city),
    total: orderTotal(lines, checkout.city),
    itemCount: lines.reduce((total, line) => total + (line.product.type === 'wholesale' ? (line.packCount || 1) : (line.quantity || 1)), 0),
    lineTotal,
  }), [lines, checkout])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
