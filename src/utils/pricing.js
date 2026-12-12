// Worked examples:
// Chocomusk x2 = ₦11,000.
// Touch Oil 12-pack x2 = ₦11,600.
// Oil Bundle 24 pcs x1 = ₦7,800.
// Birthday Package + message card + premium bag = ₦32,000.
// Chocomusk x1 + Candy Mist x2 delivered to Ibadan = 5,500 + 3,000 + 2,000 = ₦10,500.

export function unitPrice(product, selection = {}) {
  if (!product) return 0
  if (product.type === 'wholesale') {
    const packIndex = Number.isInteger(selection.packIndex) ? selection.packIndex : 0
    return product.packs?.[packIndex]?.price || 0
  }
  return product.price || 0
}

export function packTotal(product, packIndex = 0, packCount = 1) {
  if (product?.type !== 'wholesale') return 0
  const pack = product.packs?.[packIndex]
  if (!pack) return 0
  return pack.price * Math.max(1, Number(packCount) || 1)
}

export function addOnTotal(config = {}, selection = {}) {
  let total = 0
  if (selection.messageCard) total += 500
  if (selection.premiumBag) total += 1500
  for (const addOn of config.addOns || []) {
    if (selection[addOn.key]) total += Number(addOn.price) || 0
  }
  return total
}

export function lineTotal(line) {
  if (!line) return 0
  const quantity = Math.max(1, Number(line.quantity) || 1)
  if (line.product?.type === 'wholesale') {
    const packCount = Math.max(1, Number(line.packCount) || 1)
    const packIndex = Number.isInteger(line.packIndex) ? line.packIndex : 0
    return packTotal(line.product, packIndex, packCount) * (line.packsQuantity || 1)
  }
  const unit = unitPrice(line.product, line.selection)
  const addOns = addOnTotal(line.config, line.selection)
  return (unit + addOns) * quantity
}

export function cartSubtotal(lines = []) {
  return lines.reduce((total, line) => total + lineTotal(line), 0)
}

export function deliveryFee(city) {
  if (city === 'Ibadan') return 2000
  if (city === 'Akure') return 3000
  if (city) return 4500
  return 0
}

export function orderTotal(lines = [], city) {
  return cartSubtotal(lines) + deliveryFee(city)
}
