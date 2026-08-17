import { useId } from 'react'

const cell =
  'group flex flex-col justify-center px-4 py-3 text-left transition-colors duration-300 sm:px-5'
const labelClass =
  'mb-1 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted'
const control =
  'w-full appearance-none border-0 bg-transparent p-0 text-[0.9375rem] text-ink outline-none placeholder:text-muted/70 focus:ring-0'

export function DateField({
  label,
  value,
  onChange,
  min,
  max,
  className = '',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  min?: string
  max?: string
  className?: string
}) {
  const id = useId()
  return (
    <div className={`${cell} ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(event.target.value)}
        className={`${control} cursor-pointer`}
      />
    </div>
  )
}

export function GuestField({
  label = 'Guests',
  value,
  onChange,
  max = 6,
  className = '',
}: {
  label?: string
  value: number
  onChange: (value: number) => void
  max?: number
  className?: string
}) {
  const id = useId()
  return (
    <div className={`${cell} relative ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={`${control} cursor-pointer pr-6`}
      >
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>
            {n} {n === 1 ? 'guest' : 'guests'}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 10 6"
        className="pointer-events-none absolute right-4 bottom-4 h-[6px] w-[10px] text-muted sm:right-5"
      >
        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </div>
  )
}
