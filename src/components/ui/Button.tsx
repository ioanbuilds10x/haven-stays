import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'light' | 'outlineLight'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide ' +
  'transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out ' +
  'active:translate-y-px disabled:opacity-50 disabled:pointer-events-none select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-shell hover:bg-ink-soft shadow-soft hover:shadow-lift',
  secondary: 'bg-transparent text-ink border border-line hover:border-ink/40 hover:bg-sand/60',
  light: 'bg-surface text-ink hover:bg-sand shadow-soft',
  outlineLight: 'bg-transparent text-white border border-white/45 hover:bg-white hover:text-ink',
}

const sizes: Record<Size, string> = {
  sm: 'text-[0.8125rem] px-4 py-2.5 rounded-full',
  md: 'text-sm px-6 py-3 rounded-full',
  lg: 'text-sm sm:text-[0.9375rem] px-8 py-4 rounded-full',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
