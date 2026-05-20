import { Heart, Eye } from 'lucide-react'
import type { Work } from '@/types'
import { formatNumber, formatDate } from '@/utils/format'
import Tag from '@/components/ui/Tag'

interface WorkInfoProps {
  work: Work
}

export default function WorkInfo({ work }: WorkInfoProps) {
  return (
    <div
      style={{
        borderRadius: '16px',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
        padding: '24px',
      }}
    >
      <p
        style={{
          fontSize: '18px',
          color: 'var(--text-primary)',
          lineHeight: 1.6,
          marginBottom: '16px',
        }}
      >
        {work.prompt}
      </p>

      {work.negativePrompt && (
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              marginBottom: '4px',
            }}
          >
            负面提示词
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            {work.negativePrompt}
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        <Tag>{work.duration}s</Tag>
        <Tag>{work.aspectRatio}</Tag>
        <Tag>{work.fps}fps</Tag>
        <Tag variant="primary">{work.style}</Tag>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '14px',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span>{formatDate(work.createdAt)}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                display: 'inline-flex',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                fontSize: '10px',
                fontWeight: 700,
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                background: 'var(--gradient-2)',
              }}
            >
              {work.username[0]}
            </span>
            {work.username}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Heart size={14} style={{ color: 'var(--accent)' }} />
            {formatNumber(work.likes)}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Eye size={14} />
            {formatNumber(work.views)}
          </span>
        </div>
      </div>
    </div>
  )
}
