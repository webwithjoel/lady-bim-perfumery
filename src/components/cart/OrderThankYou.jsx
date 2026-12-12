import { useEffect, useRef } from 'react'

export default function OrderThankYou({ url, onRedirect }) {
  const onRedirectRef = useRef(onRedirect)
  onRedirectRef.current = onRedirect

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onRedirectRef.current()
      window.location.href = url
    }, 2500)
    return () => window.clearTimeout(timer)
  }, [url])

  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center px-6 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-blush text-3xl text-brand">✓</div>
      <h2 className="mt-5 font-display text-3xl font-bold text-brand-dark">Thank you for your order!</h2>
      <p className="mt-3 text-sm text-ink/70">We are opening WhatsApp so Abimbola can confirm your order.</p>
      <a href={url} target="_blank" rel="noreferrer" className="mt-7 flex min-h-12 items-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white">Open WhatsApp now</a>
    </div>
  )
}
