import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { STYLE_TEMPLATES } from '@/services/mockData'

const VISIBLE_TEMPLATES = STYLE_TEMPLATES.slice(0, 6)

const emojiMap: Record<string, string> = {
  cinematic: '🎬',
  cyberpunk: '✨',
  anime: '🌸',
  ink: '🎨',
  documentary: '📷',
  vaporwave: '🪄',
}

export default function StyleTemplates() {
  const navigate = useNavigate()

  return (
    <section
      style={{
        padding: '60px 32px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '32px',
        }}
      >
        <div style={{ fontSize: '24px', fontWeight: 700 }}>
          🎨 热门<span style={{ color: 'var(--primary-light)' }}>风格模板</span>
        </div>
        <div
          style={{
            fontSize: '14px',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'color 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--primary-light)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-muted)'
          }}
        >
          查看全部 →
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '16px',
        }}
      >
        {VISIBLE_TEMPLATES.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            onClick={() => navigate('/generate')}
            style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s',
              border: '2px solid transparent',
              aspectRatio: '16/10',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = 'var(--primary)'
              e.currentTarget.style.boxShadow = 'var(--shadow)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'transparent'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                padding: '12px',
                background: template.gradient,
              }}
            >
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  background: 'rgba(0,0,0,0.6)',
                  backdropFilter: 'blur(8px)',
                  color: 'white',
                }}
              >
                {emojiMap[template.id]} {template.name}
              </span>
            </div>
            {template.hot && (
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  padding: '2px 8px',
                  borderRadius: '8px',
                  fontSize: '10px',
                  background: 'var(--accent)',
                  color: 'white',
                }}
              >
                HOT
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
