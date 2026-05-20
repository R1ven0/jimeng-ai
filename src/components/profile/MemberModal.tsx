import Modal from '@/components/ui/Modal'
import { useUserStore } from '@/stores/useUserStore'

interface MemberModalProps {
  isOpen: boolean
  onClose: () => void
}

interface BenefitRowProps {
  name: string
  desc: string
}

function BenefitRow({ name, desc }: BenefitRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <span style={{ width: '20px', fontSize: '14px', color: 'var(--success)' }}>
        ✓
      </span>
      <span style={{ flex: 1, fontSize: '14px', color: 'var(--text-primary)' }}>
        {name}
      </span>
      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
        {desc}
      </span>
    </div>
  )
}

export default function MemberModal({ isOpen, onClose }: MemberModalProps) {
  const { user } = useUserStore()

  if (!user) return null

  const maxCredits = 200
  const remaining = user.remainingCredits
  const pct = Math.min((remaining / maxCredits) * 100, 100)

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="👑 会员中心" size="md">
      <div
        style={{
          padding: '24px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #2D1B69, #1A0A3E)',
        }}
      >
        <div
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}
        >
          专业会员
        </div>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
          有效期至 2025.12.31
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                marginBottom: '6px',
              }}
            >
              今日剩余次数 {remaining}/{maxCredits}
            </div>
            <div
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                background: 'rgba(108, 92, 231, 0.2)',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: '3px',
                  background: 'var(--gradient-1)',
                  transition: 'width 0.3s',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          fontSize: '16px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginTop: '24px',
          marginBottom: '16px',
        }}
      >
        会员权益
      </div>

      <BenefitRow name="每日200次生成" desc="基础用户50次" />
      <BenefitRow name="4K超清分辨率" desc="基础用户720p" />
      <BenefitRow name="优先排队生成" desc="跳过等待队列" />
      <BenefitRow name="无水印下载" desc="基础用户带水印" />
      <BenefitRow name="专属风格模板" desc="10+高级风格" />
      <BenefitRow name="API接口访问" desc="批量生成能力" />

      <button
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '12px',
          background: 'var(--gradient-3)',
          color: 'white',
          fontSize: '15px',
          fontWeight: 700,
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(253,121,168,0.3)',
          marginTop: '24px',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 6px 28px rgba(253,121,168,0.45)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(253,121,168,0.3)'
        }}
      >
        续费专业版 ¥99/月
      </button>
    </Modal>
  )
}
