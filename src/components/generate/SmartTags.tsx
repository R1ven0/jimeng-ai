import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'
import { SMART_TAGS } from '@/services/mockData'

export default function SmartTags() {
  const prompt = useGenerateStore((s) => s.prompt)
  const setPrompt = useGenerateStore((s) => s.setPrompt)
  const [hoveredTag, setHoveredTag] = useState<string | null>(null)

  const isActive = (tag: string) => {
    const parts = prompt.split('，').map((p) => p.trim())
    return parts.includes(tag)
  }

  const toggleTag = (tag: string) => {
    if (isActive(tag)) {
      const parts = prompt.split('，').map((p) => p.trim()).filter((p) => p && p !== tag)
      setPrompt(parts.join('，'))
    } else {
      const newPrompt = prompt ? `${prompt}，${tag}` : tag
      setPrompt(newPrompt)
    }
  }

  const getTagStyle = (tag: string) => {
    const active = isActive(tag)
    const hovered = hoveredTag === tag

    if (active) {
      return {
        padding: '5px 14px',
        borderRadius: 16,
        fontSize: 12,
        background: 'var(--primary)',
        color: '#FFFFFF',
        border: '1px solid var(--primary)',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }
    }

    return {
      padding: '5px 14px',
      borderRadius: 16,
      fontSize: 12,
      background: hovered ? 'rgba(108,92,231,0.2)' : 'rgba(108,92,231,0.1)',
      color: 'var(--primary-light)',
      border: `1px solid ${hovered ? 'var(--primary)' : 'rgba(108,92,231,0.2)'}`,
      cursor: 'pointer',
      transition: 'all 0.2s',
    }
  }

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          fontSize: 13,
          color: 'var(--text-muted)',
          marginBottom: 10,
        }}
      >
        💡 智能推荐 — 点击添加到提示词
      </div>

      {SMART_TAGS.map((group) => (
        <div key={group.category}>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text-muted)',
              margin: '12px 0 6px',
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {group.category}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {group.tags.map((tag) => (
              <span
                key={tag}
                style={getTagStyle(tag)}
                onClick={() => toggleTag(tag)}
                onMouseEnter={() => setHoveredTag(tag)}
                onMouseLeave={() => setHoveredTag(null)}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
