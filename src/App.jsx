import { useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import MenuDrawer from './components/layout/MenuDrawer'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import StatStrip from './components/sections/StatStrip'
import Categories from './components/sections/Categories'
import FindYourScent from './components/sections/FindYourScent'
import Featured from './components/sections/Featured'
import Gifts from './components/sections/Gifts'
import MeetAbimbola from './components/sections/MeetAbimbola'
import Reviews from './components/sections/Reviews'
import FinalCTA from './components/sections/FinalCTA'
import CategoryPanel from './components/product/CategoryPanel'
import SearchOverlay from './components/layout/SearchOverlay'
import ProductModal from './components/product/ProductModal'
import ScentFinderModal from './components/scent/ScentFinderModal'
import { CartProvider } from './context/CartContext'
import { useCart } from './context/CartContext'
import CartDrawer from './components/cart/CartDrawer'
import CartBar from './components/layout/CartBar'

function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  )
}

function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [categoryId, setCategoryId] = useState(null)
  const [productModal, setProductModal] = useState(null)
  const [scentModal, setScentModal] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { addLine } = useCart()

  return (
    <div className="min-h-screen bg-cream">
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} onCart={() => setCartOpen(true)} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero onFindScent={() => setScentModal(true)} />
        <StatStrip />
        <Categories onCategory={setCategoryId} />
        <FindYourScent onOpen={() => setScentModal(true)} />
        <Featured onCustomize={setProductModal} />
        <Gifts onViewAll={() => setCategoryId('gifts')} onCustomize={setProductModal} />
        <MeetAbimbola />
        <Reviews />
        <FinalCTA onFindScent={() => setScentModal(true)} />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CategoryPanel categoryId={categoryId} onClose={() => setCategoryId(null)} onCustomize={setProductModal} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onCustomize={setProductModal} />
      <ProductModal product={productModal} onClose={() => setProductModal(null)} onAdd={(line) => { addLine(line); setProductModal(null); setCartOpen(true) }} />
      <ScentFinderModal open={scentModal} onClose={() => setScentModal(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onShop={() => { setCartOpen(false); document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }) }} />
      <CartBar onOpen={() => setCartOpen(true)} />
    </div>
  )
}

export default App
