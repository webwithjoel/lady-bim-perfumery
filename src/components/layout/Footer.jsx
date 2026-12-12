import { Camera, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="bg-plum px-5 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <img src="/images/logo-mark.png" alt="" className="h-12 w-12" />
          <div>
            <p className="font-display text-xl font-bold">LadyBim Scent</p>
            <p className="mt-1 text-xs text-white/70">Leave a trace with your scent.</p>
          </div>
        </div>
        <div className="mt-7 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
          <a href="#top" className="py-2">Home</a>
          <a href="#categories" className="py-2">Shop by category</a>
          <a href="#find-your-scent" className="py-2">Find Your Scent</a>
          <a href="#gifts" className="py-2">Gift Packages</a>
          <a href="https://wa.me/2348147609567" target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2"><MessageCircle size={17} /> 0814 760 9567</a>
          <a href="https://instagram.com/ladybimscent_and_more" target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2"><Camera size={17} /> @ladybimscent_and_more</a>
          <span className="py-2">Facebook: Ladybim_scent</span>
          <span className="py-2">Open 24 hours</span>
          <span className="py-2">Ibadan &amp; Akure</span>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 text-xs text-white/60">© 2026 LadyBim Scent</p>
      </div>
    </footer>
  )
}
