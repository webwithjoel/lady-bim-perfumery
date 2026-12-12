import { packTotal, cartSubtotal, deliveryFee, orderTotal, lineTotal } from './pricing.js'

const chocomusk = { id: 'chocomusk', name: 'Chocomusk Eau de Parfum 50ml', price: 5500, type: 'simple' }
const candyMist = { id: 'candy-mist', name: 'Candy Body Mist', price: 1500, type: 'simple' }
const touchOil = {
  id: 'touch-oil',
  name: 'Touch Concentrated Perfume Oil 5ml',
  type: 'wholesale',
  packs: [{ qty: 6, price: 3000 }, { qty: 12, price: 5800 }, { qty: 24, price: 11000 }],
}

const examples = {
  chocomuskX2: lineTotal({ product: chocomusk, quantity: 2 }),
  touchOil12X2: packTotal(touchOil, 1, 2),
  oilBundle24: packTotal(
    { type: 'wholesale', packs: [{ qty: 12, price: 3900 }, { qty: 24, price: 7800 }, { qty: 48, price: 15000 }] },
    1,
    1,
  ),
  birthdayPackage: 30000 + 500 + 1500,
  cart: cartSubtotal([
    { product: chocomusk, quantity: 1 },
    { product: candyMist, quantity: 2 },
  ]),
}

if (examples.chocomuskX2 !== 11000) throw new Error('Chocomusk pricing example failed')
if (examples.touchOil12X2 !== 11600) throw new Error('Touch Oil pricing example failed')
if (examples.oilBundle24 !== 7800) throw new Error('Oil Bundle pricing example failed')
if (examples.birthdayPackage !== 32000) throw new Error('Birthday Package pricing example failed')
if (deliveryFee('Ibadan') !== 2000) throw new Error('Ibadan delivery example failed')
if (orderTotal([
  { product: chocomusk, quantity: 1 },
  { product: candyMist, quantity: 2 },
], 'Ibadan') !== 10500) throw new Error('Cart delivery example failed')

export { examples }
