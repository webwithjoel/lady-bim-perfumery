import { formatNaira } from '../../utils/format'

export default function WholesalePacks({ packs, packIndex, onPackChange }) {
  return (
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choose a wholesale pack">
      {packs.map((pack, index) => (
        <button
          type="button"
          key={`${pack.qty}-${pack.price}`}
          onClick={() => onPackChange(index)}
          aria-pressed={packIndex === index}
          className={`min-h-11 shrink-0 rounded-full px-3 text-xs font-medium ${packIndex === index ? 'bg-gold text-plum' : 'bg-blush text-brand-dark'}`}
        >
          {pack.qty} pcs · {formatNaira(pack.price)}
        </button>
      ))}
    </div>
  )
}
