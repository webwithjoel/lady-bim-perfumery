export default function VariantChips({ variants, value, onChange }) {
  if (!variants?.length) return null
  return (
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choose a flavour">
      {variants.map((variant) => (
        <button
          type="button"
          key={variant}
          onClick={() => onChange(variant)}
          aria-pressed={value === variant}
          className={`min-h-11 shrink-0 rounded-full px-3 text-xs font-medium ${value === variant ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}
        >
          {variant}
        </button>
      ))}
    </div>
  )
}
