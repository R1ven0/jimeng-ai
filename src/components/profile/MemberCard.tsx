import { useState } from 'react'
import { useUserStore } from '@/stores/useUserStore'
import MemberModal from '@/components/profile/MemberModal'

export default function MemberCard() {
  const { user } = useUserStore()
  const [memberModalOpen, setMemberModalOpen] = useState(false)

  const maxCredits = 200
  const remaining = user?.remainingCredits ?? 120
  const pct = Math.min((remaining / maxCredits) * 100, 100)

  return (
    <>
      <div
        style={{
          padding: '24px 28px',
          borderRadius: 16,
          background: 'linear-gradient(135deg, #2D1B69, #1A0A3E)',
          border: '1px solid rgba(108, 92, 231, 0.3)',
          marginBottom: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          transition: 'filter 0.2s',
        }}
        onClick={() => setMemberModalOpen(true)}
        onMouseEnter={(e) => {
          e.currentTarget.style.filter = 'brightness(1.05)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.filter = 'brightness(1)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              padding: '6px 16px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 600,
              background: 'var(--gradient-2)',
              color: '#1A0A3E',
            }}
          >
            👑 专业会员
          </span>
          <div>
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 2,
                color: 'var(--text-primary)',
              }}
            >
              即梦AI专业版
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              有效期至 2025.12.31
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: 'var(--primary-light)',
            }}
          >
            {remaining}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            今日剩余次数 / {maxCredits}次
          </div>
          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 2,
              background: 'rgba(108, 92, 231, 0.2)',
              marginTop: 6,
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                borderRadius: 2,
                background: 'var(--gradient-1)',
              }}
            />
          </div>
        </div>
      </div>

      <MemberModal isOpen={memberModalOpen} onClose={() => setMemberModalOpen(false)} />
    </>
  )
}
