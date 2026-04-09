interface PlaceholderBlockProps {
  label: string
  className?: string
}

export function PlaceholderBlock({ label, className = '' }: PlaceholderBlockProps) {
  return (
    <div
      className={`grid min-h-[180px] place-items-center rounded-2xl border border-dashed border-brand-blue/35 bg-gradient-to-br from-brand-accent to-white text-center ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="px-3 text-sm font-semibold text-brand-blue/80">{label}</span>
    </div>
  )
}
