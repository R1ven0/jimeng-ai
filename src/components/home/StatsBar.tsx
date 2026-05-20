import { motion } from 'framer-motion'

const stats = [
  { value: '1,200万+', label: '视频已生成' },
  { value: '50万+', label: '活跃创作者' },
  { value: '50+', label: '视频风格' },
  { value: '4K', label: '最高分辨率' },
]

export default function StatsBar() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '60px',
        padding: '40px 32px',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        margin: '0 32px',
        flexWrap: 'wrap',
      }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          style={{ textAlign: 'center' }}
        >
          <div
            style={{
              fontSize: '32px',
              fontWeight: 800,
              background: 'var(--gradient-3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {stat.value}
          </div>
          <div
            style={{
              fontSize: '13px',
              color: 'var(--text-muted)',
              marginTop: '4px',
            }}
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
