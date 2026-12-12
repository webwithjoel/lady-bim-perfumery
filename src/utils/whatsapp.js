const base = 'https://wa.me/2348147609567'

export function whatsappUrl(message) {
  return `${base}?text=${encodeURIComponent(message)}`
}
