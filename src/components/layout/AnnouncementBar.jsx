import { useState } from 'react'
import { X } from 'lucide-react'
import { copy } from '../../data/copy'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="relative flex min-h-10 items-center justify-center bg-plum px-11 py-2 text-center text-xs font-medium text-white">
      <span>{copy.announcement}</span>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setVisible(false)}
        className="absolute right-2 grid size-8 place-items-center rounded-full text-white"
      >
        <X size={16} />
      </button>
    </div>
  )
}
