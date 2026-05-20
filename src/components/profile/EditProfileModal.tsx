import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import { useUserStore } from '@/stores/useUserStore'

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function EditProfileModal({ isOpen, onClose }: EditProfileModalProps) {
  const { user, updateProfile } = useUserStore()
  const [username, setUsername] = useState(user?.username || '')
  const [bio, setBio] = useState('')
  const [gender, setGender] = useState<'male' | 'female' | 'secret'>('secret')
  const [birthday, setBirthday] = useState('')

  if (!user) return null

  const handleSave = () => {
    updateProfile({ username })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="编辑资料" size="md">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--gradient-3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: 700,
              color: '#fff',
            }}
          >
            {user.username[0]}
          </div>
          <span
            style={{
              fontSize: '13px',
              color: 'var(--primary-light)',
              cursor: 'pointer',
            }}
            onClick={() => {}}
          >
            更换头像
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            昵称
          </label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            个人简介
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="介绍一下自己吧..."
            rows={3}
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              resize: 'none',
              fontFamily: 'inherit',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            邮箱
          </label>
          <input
            value={user.email}
            readOnly
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              opacity: 0.6,
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            性别
          </label>
          <div style={{ display: 'flex', gap: '10px' }}>
            {([
              { key: 'male' as const, label: '男' },
              { key: 'female' as const, label: '女' },
              { key: 'secret' as const, label: '保密' },
            ]).map((item) => (
              <button
                key={item.key}
                onClick={() => setGender(item.key)}
                style={{
                  padding: '6px 20px',
                  borderRadius: '20px',
                  border: '1px solid var(--border)',
                  background: gender === item.key ? 'var(--primary)' : 'var(--bg-input)',
                  color: gender === item.key ? '#fff' : 'var(--text-secondary)',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            生日
          </label>
          <input
            type="date"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              colorScheme: 'dark',
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              border: '1px solid var(--border)',
              background: 'none',
              color: 'var(--text-secondary)',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            取消
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              border: 'none',
              background: 'var(--gradient-3)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            保存修改
          </button>
        </div>
      </div>
    </Modal>
  )
}
