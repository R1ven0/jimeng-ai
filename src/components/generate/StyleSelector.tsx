import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'
import { STYLE_TEMPLATES } from '@/services/mockData'

export default function StyleSelector() {
  const selectedStyle = useGenerateStore((s) => s.selectedStyle)
  const setStyle = useGenerateStore((s) => s.setStyle)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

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
        <span style={{ fontSize: 16 }}>🎨</span>
        <span>选择风格</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 12,
          overflowX: 'auto',
          paddingBottom: 8,
        }}
      >
        <style>{`
          .style-scroll::-webkit-scrollbar { height: 4px; }
          .style-scroll::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
          .style-scroll::-webkit-scrollbar-track { background: transparent; }
        `}</style>
        {STYLE_TEMPLATES.map((style) => {
          const isSelected = selectedStyle === style.id
          const isHovered = hoveredId === style.id

          let borderColor = 'transparent'
          if (isSelected) borderColor = 'var(--primary)'
          else if (isHovered) borderColor = 'var(--primary-light)'

          return (
            <div
              key={style.id}
              className="style-scroll"
              onClick={() => setStyle(style.id)}
              onMouseEnter={() => setHoveredId(style.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                flexShrink: 0,
                width: 100,
                borderRadius: 8,
                overflow: 'hidden',
                cursor: 'pointer',
                border: `2px solid ${borderColor}`,
                transition: 'all 0.3s',
                boxShadow: isSelected
                  ? '0 0 0 2px rgba(108,92,231,0.3)'
                  : 'none',
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 60,
                  background: style.gradient,
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  textAlign: 'center',
                  padding: 4,
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: 'var(--bg-card)',
                }}
              >
                {style.name}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
