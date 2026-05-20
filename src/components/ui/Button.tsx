import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading

  const variantStyles = {
    primary:
      'bg-[var(--gradient-3)] text-white shadow-[0_4px_20px_rgba(108,92,231,0.3)] hover:-translate-y-[1px] hover:shadow-[0_6px_30px_rgba(108,92,231,0.45)]',
    secondary:
      'bg-transparent border border-border text-primary-light hover:border-primary hover:bg-primary/10',
    ghost:
      'bg-transparent border-none text-[var(--text-secondary)] hover:bg-dark-hover',
    accent:
      'bg-accent text-white hover:brightness-110',
  }

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5',
    lg: 'px-8 py-3.5 text-lg',
  }

  return (
    <button
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center rounded-[20px] transition-all duration-200 active:scale-95',
        variantStyles[variant],
        sizeStyles[size],
        isDisabled && 'opacity-50 cursor-not-allowed',
        loading && 'text-[var(--text-muted)]',
        className
      )}
      {...rest}
    >
      {loading && (
        <svg
          className="mr-2 h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  )
}
