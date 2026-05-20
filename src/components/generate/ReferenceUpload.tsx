import { useRef, useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'

export default function ReferenceUpload() {
  const referenceImages = useGenerateStore((s) => s.referenceImages)
  const addReferenceImage = useGenerateStore((s) => s.addReferenceImage)
  const removeReferenceImage = useGenerateStore((s) => s.removeReferenceImage)
  const inputRef = useRef<HTMLInputElement>(null)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || referenceImages.length >= 3) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const url = ev.target?.result as string
      if (url) addReferenceImage(url)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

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
        <span style={{ fontSize: 16 }}>🖼️</span>
        <span>参考图（可选）</span>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        {referenceImages.map((img, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              width: 100,
              height: 100,
              borderRadius: 12,
              borderStyle: 'solid',
              borderColor: 'var(--primary)',
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            {hoveredIdx === idx && (
              <div
                onClick={() => removeReferenceImage(idx)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.5)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 20,
                  cursor: 'pointer',
                }}
              >
                ✕
              </div>
            )}
          </div>
        ))}

        {referenceImages.length < 3 && (
          <div
            onClick={() => inputRef.current?.click()}
            style={{
              width: 100,
              height: 100,
              borderRadius: 12,
              border: '2px dashed var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontSize: 12,
              color: 'var(--text-muted)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--primary)'
              e.currentTarget.style.color = 'var(--primary-light)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            <span style={{ fontSize: 24 }}>+</span>
            <span>上传</span>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  )
}
