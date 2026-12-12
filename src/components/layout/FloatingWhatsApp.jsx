import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  const href = 'https://wa.me/2348147609567?text=Hello%20LadyBim%20Scent%2C%20I%27d%20like%20to%20make%20an%20enquiry.'
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Chat with LadyBim Scent on WhatsApp" className="fixed bottom-5 right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl">
      <MessageCircle size={26} fill="currentColor" />
    </a>
  )
}
