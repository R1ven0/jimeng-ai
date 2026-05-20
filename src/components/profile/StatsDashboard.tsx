interface StatItem {
  icon: string
  value: string
  label: string
  change: string
}

const STATS: StatItem[] = [
  { icon: '🎬', value: '328', label: '累计生成', change: '↑ 12% 本周' },
  { icon: '⬇️', value: '156', label: '已下载', change: '↑ 8% 本周' },
  { icon: '🔗', value: '89', label: '已分享', change: '↑ 23% 本周' },
  { icon: '❤️', value: '2.1k', label: '获赞数', change: '↑ 15% 本周' },
]

export default function StatsDashboard() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        marginBottom: '28px',
      }}
    >
      {STATS.map((stat) => (
        <div
          key={stat.label}
          style={{
            padding: '20px',
            borderRadius: '12px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>
            {stat.icon}
          </div>
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            {stat.value}
          </div>
          <div
            style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              marginTop: '4px',
            }}
          >
            {stat.label}
          </div>
          <div
            style={{
              fontSize: '11px',
              color: 'var(--success)',
              marginTop: '4px',
            }}
          >
            {stat.change}
          </div>
        </div>
      ))}
    </div>
  )
}
