import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'

export default function PromptInput() {
  const prompt = useGenerateStore((s) => s.prompt)
  const setPrompt = useGenerateStore((s) => s.setPrompt)
  const [focused, setFocused] = useState(false)

  const len = prompt.length
  const quality =
    len < 20
      ? { label: '弱', percent: 25, color: '#e17055' }
      : len <= 50
        ? { label: '中', percent: 55, color: 'var(--warning)' }
        : { label: '强', percent: 75, color: 'var(--success)' }

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 16 }}>✏️</span>
        描述你想要的视频
      </div>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={'输入视频描述，如：一只金色的凤凰在云海中翱翔，电影级画面，暖色调光影...\n\n支持中英文混合输入，越详细生成效果越好'}
        style={{
          width: '100%',
          minHeight: 120,
          padding: 16,
          borderRadius: 12,
          background: 'var(--bg-input)',
          border: `1px solid ${focused ? 'var(--primary)' : 'var(--border)'}`,
          color: 'var(--text-primary)',
          fontSize: 15,
          lineHeight: 1.6,
          resize: 'vertical',
          outline: 'none',
          transition: 'border-color 0.3s',
        }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 8,
        }}
      >
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {len}/500
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
          }}
        >
          <span>提示词质量：</span>
          <div
            style={{
              width: 80,
              height: 4,
              borderRadius: 2,
              background: 'var(--bg-input)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: 2,
                transition: 'width 0.5s, background 0.5s',
                width: `${quality.percent}%`,
                background: quality.color,
              }}
            />
          </div>
          <span style={{ color: quality.color }}>{quality.label}</span>
        </div>
      </div>
    </div>
  )
}
