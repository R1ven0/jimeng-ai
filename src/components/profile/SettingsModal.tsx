import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import { useUserStore } from '@/stores/useUserStore'
import { ChevronRight } from 'lucide-react'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

interface ToggleProps {
  enabled: boolean
  onToggle: () => void
}

function Toggle({ enabled, onToggle }: ToggleProps) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: '40px',
        height: '22px',
        borderRadius: '11px',
        background: enabled ? 'var(--primary)' : 'var(--bg-input)',
        position: 'relative',
        cursor: 'pointer',
        transition: 'background 0.3s',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: 'white',
          position: 'absolute',
          top: '2px',
          left: enabled ? '20px' : '2px',
          transition: 'left 0.3s',
        }}
      />
    </div>
  )
}

interface SettingRowProps {
  label: string
  right?: React.ReactNode
}

function SettingRow({ label, right }: SettingRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
        {label}
      </span>
      {right}
    </div>
  )
}

interface GroupTitleProps {
  title: string
  style?: React.CSSProperties
}

function GroupTitle({ title, style }: GroupTitleProps) {
  return (
    <div
      style={{
        fontSize: '12px',
        color: 'var(--text-muted)',
        marginBottom: '8px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        ...style,
      }}
    >
      {title}
    </div>
  )
}

function ArrowRight() {
  return (
    <ChevronRight
      size={16}
      style={{ color: 'var(--text-muted)', flexShrink: 0 }}
    />
  )
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { logout } = useUserStore()
  const [twoStep, setTwoStep] = useState(false)
  const [genNotify, setGenNotify] = useState(true)
  const [communityNotify, setCommunityNotify] = useState(true)
  const [systemNotify, setSystemNotify] = useState(false)
  const [publicWork, setPublicWork] = useState(true)
  const [allowCollect, setAllowCollect] = useState(true)

  const handleLogout = () => {
    logout()
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="设置" size="lg">
      <GroupTitle title="账号安全" style={{ marginTop: '0px' }} />
      <SettingRow label="修改密码" right={<ArrowRight />} />
      <SettingRow
        label="绑定手机"
        right={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              未绑定
            </span>
            <ArrowRight />
          </div>
        }
      />
      <SettingRow
        label="两步验证"
        right={<Toggle enabled={twoStep} onToggle={() => setTwoStep(!twoStep)} />}
      />

      <GroupTitle title="通知设置" style={{ marginTop: '20px' }} />
      <SettingRow
        label="生成完成通知"
        right={<Toggle enabled={genNotify} onToggle={() => setGenNotify(!genNotify)} />}
      />
      <SettingRow
        label="社区互动通知"
        right={<Toggle enabled={communityNotify} onToggle={() => setCommunityNotify(!communityNotify)} />}
      />
      <SettingRow
        label="系统公告通知"
        right={<Toggle enabled={systemNotify} onToggle={() => setSystemNotify(!systemNotify)} />}
      />

      <GroupTitle title="隐私设置" style={{ marginTop: '20px' }} />
      <SettingRow
        label="作品默认公开"
        right={<Toggle enabled={publicWork} onToggle={() => setPublicWork(!publicWork)} />}
      />
      <SettingRow
        label="允许他人收藏"
        right={<Toggle enabled={allowCollect} onToggle={() => setAllowCollect(!allowCollect)} />}
      />

      <GroupTitle title="其他" style={{ marginTop: '20px' }} />
      <SettingRow label="清除缓存" right={<ArrowRight />} />
      <SettingRow
        label="关于即梦AI"
        right={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              v1.0.0
            </span>
            <ArrowRight />
          </div>
        }
      />

      <button
        onClick={handleLogout}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '12px',
          border: '1px solid rgba(214,48,49,0.3)',
          background: 'rgba(214,48,49,0.1)',
          color: '#d63031',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
          marginTop: '24px',
        }}
      >
        退出登录
      </button>
    </Modal>
  )
}
