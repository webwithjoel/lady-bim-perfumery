import { useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import MenuDrawer from './components/layout/MenuDrawer'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import StatStrip from './components/sections/StatStrip'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream">
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <StatStrip />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
