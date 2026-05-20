import { cn } from '@/utils/cn'

interface TagProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'accent'
  className?: string
  active?: boolean
  onClick?: () => void
}

export default function Tag({ children, variant = 'default', className, active, onClick }: TagProps) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={cn(
          'inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-all duration-200',
          active
            ? 'border-primary bg-primary text-white'
            : 'border-primary/20 bg-primary/10 text-primary-light hover:border-primary hover:bg-primary/20',
          className
        )}
      >
        {children}
      </button>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variant === 'default' && 'bg-dark-hover text-[var(--text-secondary)] border border-border',
        variant === 'primary' && 'bg-primary/20 text-primary-light border border-primary/30',
        variant === 'accent' && 'bg-accent/20 text-accent border border-accent/30',
        className
      )}
    >
      {children}
    </span>
  )
}
