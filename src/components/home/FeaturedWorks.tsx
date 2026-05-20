import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FEATURED_WORKS } from '@/services/mockData'
import { formatNumber } from '@/utils/format'
import { SkeletonGrid } from '@/components/ui/Skeleton'

interface FeaturedWorksProps {
  loading?: boolean
}

export default function FeaturedWorks({ loading = false }: FeaturedWorksProps) {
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
          🔥 精选<span style={{ color: 'var(--primary-light)' }}>社区作品</span>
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
          发现更多 →
        </div>
      </div>

      {loading ? (
        <SkeletonGrid count={4} />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {FEATURED_WORKS.map((work, i) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => navigate(`/work/${work.id}`)}
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'var(--shadow)'
                e.currentTarget.style.borderColor = 'var(--primary)'
                const playBtn = e.currentTarget.querySelector('.play-btn-overlay')
                if (playBtn) (playBtn as HTMLElement).style.opacity = '1'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.borderColor = 'var(--border)'
                const playBtn = e.currentTarget.querySelector('.play-btn-overlay')
                if (playBtn) (playBtn as HTMLElement).style.opacity = '0'
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: work.thumbnailGradient,
                  }}
                />
                <div
                  className="play-btn-overlay"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    style={{
                      width: '20px',
                      height: '20px',
                      marginLeft: '2px',
                    }}
                  >
                    <path d="M8 5v14l11-7z" fill="white" />
                  </svg>
                </div>
              </div>

              <div style={{ padding: '14px 16px' }}>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {work.prompt}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '10px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'var(--gradient-1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 600,
                        color: 'white',
                      }}
                    >
                      {work.username.charAt(0)}
                    </div>
                    {work.username}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      ❤️ {formatNumber(work.likes)}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      🔗 {formatNumber(work.views)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
