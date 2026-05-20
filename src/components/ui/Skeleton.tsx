export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-dark-card p-4 space-y-3" style={{ borderRadius: '16px' }}>
      <div className="w-full h-3 rounded-md bg-dark-hover animate-pulse" style={{ borderRadius: '6px' }} />
      <div className="h-3 rounded-md bg-dark-hover animate-pulse" style={{ width: '70%', borderRadius: '6px' }} />
      <div className="h-3 rounded-md bg-dark-hover animate-pulse" style={{ width: '40%', borderRadius: '6px' }} />
    </div>
  )
}

interface SkeletonGridProps {
  count?: number
}

export function SkeletonGrid({ count = 4 }: SkeletonGridProps) {
  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
