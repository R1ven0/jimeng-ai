import { useNavigate } from 'react-router-dom'

export default function QuickCreateBar() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '-20px auto 0',
        padding: '0 32px',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        onClick={() => navigate('/generate')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-lg)',
          cursor: 'pointer',
        }}
      >
        <input
          readOnly
          placeholder="描述你想要的视频，如：一只金色的凤凰在云海中翱翔..."
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: '12px',
            background: 'var(--bg-input)',
            border: '1px solid transparent',
            color: 'var(--text-primary)',
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.3s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'transparent'
          }}
        />
        <button
          style={{
            whiteSpace: 'nowrap',
            padding: '12px 28px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 600,
            background: 'var(--gradient-1)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(108,92,231,0.3)',
          }}
        >
          生成视频 ✦
        </button>
      </div>
    </div>
  )
}
