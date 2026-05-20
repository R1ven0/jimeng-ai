import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section
      style={{
        position: 'relative',
        padding: '80px 32px 60px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(ellipse at center, rgba(108,92,231,0.15) 0%, transparent 60%)',
          animation: 'heroPulse 8s ease-in-out infinite',
        }}
      />

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes heroBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            background: 'rgba(108,92,231,0.15)',
            color: 'var(--primary-light)',
            border: '1px solid rgba(108,92,231,0.3)',
            marginBottom: '24px',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--success)',
              animation: 'heroBlink 2s infinite',
            }}
          />
          AI视频生成引擎已就绪
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          style={{
            fontSize: '48px',
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: '16px',
          }}
        >
          用文字创造视频
          <br />
          <span className="gradient-text">让每个想象都有画面</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          style={{
            fontSize: '18px',
            color: 'var(--text-secondary)',
            marginBottom: '36px',
            lineHeight: 1.8,
          }}
        >
          输入一段描述，AI即刻为你生成高质量视频。无需拍摄、无需剪辑，
          <br />
          从灵感到作品，只需一步。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.45 }}
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => navigate('/generate')}
            style={{
              padding: '14px 36px',
              borderRadius: '28px',
              fontSize: '16px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              background: 'var(--gradient-3)',
              color: 'white',
              boxShadow: '0 4px 20px rgba(253,121,168,0.3)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 30px rgba(253,121,168,0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(253,121,168,0.3)'
            }}
          >
            ✦ 立即创作
          </button>
          <button
            style={{
              padding: '14px 36px',
              borderRadius: '28px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              background: 'rgba(108,92,231,0.15)',
              color: 'var(--primary-light)',
              border: '1px solid rgba(108,92,231,0.3)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.15)'
            }}
          >
            ▶ 观看演示
          </button>
        </motion.div>
      </div>
    </section>
  )
}
