import { useState } from 'react'
import { useUserStore } from '@/stores/useUserStore'
import EditProfileModal from '@/components/profile/EditProfileModal'
import SettingsModal from '@/components/profile/SettingsModal'

export default function ProfileCard() {
  const { user } = useUserStore()
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [settingsModalOpen, setSettingsModalOpen] = useState(false)

  const username = user?.username || '创意探索者'
  const userId = user?.id || 'JM20240001'
  const bio = user?.bio || '用AI描绘想象，让每个灵感都有画面 ✦'

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '28px 32px',
          borderRadius: 16,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          marginBottom: 28,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'var(--gradient-3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            fontWeight: 700,
            color: '#fff',
            flexShrink: 0,
          }}
        >
          {username[0]}
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 4,
              color: 'var(--text-primary)',
            }}
          >
            {username}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            ID: {userId}
          </div>
          <div
            style={{
              fontSize: 14,
              color: 'var(--text-secondary)',
              marginTop: 8,
            }}
          >
            {bio}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => setEditModalOpen(true)}
            style={{
              padding: '8px 20px',
              borderRadius: 20,
              fontSize: 13,
              background: 'none',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--primary-light)'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
          >
            ✏️ 编辑资料
          </button>
          <button
            onClick={() => setSettingsModalOpen(true)}
            style={{
              padding: '8px 20px',
              borderRadius: 20,
              fontSize: 13,
              background: 'none',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--primary-light)'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
          >
            ⚙️ 设置
          </button>
        </div>
      </div>

      <EditProfileModal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} />
      <SettingsModal isOpen={settingsModalOpen} onClose={() => setSettingsModalOpen(false)} />
    </>
  )
}
