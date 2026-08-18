import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'light'
  href?: string
}

const variants = {
  primary:
    'bg-olive-deep text-white hover:bg-olive shadow-[0_10px_30px_-18px_rgba(42,54,40,0.9)]',
  secondary:
    'border border-olive/25 bg-transparent text-olive-deep hover:bg-olive-deep hover:text-cream',
  light:
    'border border-cream/55 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream hover:text-olive-deep'
}

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay'

export function Button ({
  children,
  variant = 'primary',
  href,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = `${baseClass} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
