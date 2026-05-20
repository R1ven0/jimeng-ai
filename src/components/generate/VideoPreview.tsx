import { useState } from 'react'
import { useGenerateStore } from '@/stores/useGenerateStore'
import ProgressRing from '@/components/generate/ProgressRing'

export default function VideoPreview() {
  const isGenerating = useGenerateStore((s) => s.isGenerating)
  const currentTask = useGenerateStore((s) => s.currentTask)
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null)

  const isCompleted = currentTask?.status === 'completed'

  if (!isGenerating && !isCompleted) {
    return (
      <div
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            aspectRatio: '16/9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ fontSize: 48, opacity: 0.3 }}>🎬</div>
          <p style={{ fontSize: 14, margin: 0 }}>视频将在这里预览</p>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>
            输入提示词并点击生成
          </p>
        </div>
      </div>
    )
  }

  if (isGenerating && currentTask) {
    const estimatedTime = currentTask.progress < 10
      ? 10
      : currentTask.progress < 30
        ? 8
        : currentTask.progress < 70
          ? 5
          : currentTask.progress < 95
            ? 3
            : 1

    return (
      <div
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
        }}
      >
        <ProgressRing
          progress={currentTask.progress}
          stage={currentTask.stage}
          estimatedTime={estimatedTime}
        />
      </div>
    )
  }

  const getPrimaryBtnStyle = (isHovered: boolean) => ({
    flex: 1,
    padding: 10,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500 as const,
    background: isHovered ? 'var(--primary-dark)' : 'var(--primary)',
    border: '1px solid var(--primary)',
    color: '#FFFFFF',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 6,
    transition: 'all 0.2s',
  })

  const getSecondaryBtnStyle = (isHovered: boolean) => ({
    flex: 1,
    padding: 10,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500 as const,
    border: `1px solid ${isHovered ? 'var(--primary-light)' : 'var(--border)'}`,
    background: isHovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
    color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 6,
    transition: 'all 0.2s',
  })

  return (
    <div
      id="previewResult"
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          aspectRatio: '16/9',
          position: 'relative',
          background: 'linear-gradient(135deg, #6C5CE7, #A29BFE, #FD79A8)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '12px 16px',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <button
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              fontSize: 16,
              padding: 4,
            }}
          >
            ▶
          </button>
          <div
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.2)',
            }}
          >
            <div
              style={{
                width: '35%',
                height: '100%',
                borderRadius: 2,
                background: 'var(--primary)',
              }}
            />
          </div>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            0:02 / 0:05
          </span>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              fontSize: 16,
              padding: 4,
            }}
          >
            ⛶
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 16, padding: '0 0 0 0' }}>
        <button
          style={getPrimaryBtnStyle(hoveredBtn === 'download')}
          onMouseEnter={() => setHoveredBtn('download')}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          ⬇ 下载
        </button>
        <button
          style={getSecondaryBtnStyle(hoveredBtn === 'share')}
          onMouseEnter={() => setHoveredBtn('share')}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          🔗 分享
        </button>
        <button
          style={getSecondaryBtnStyle(hoveredBtn === 'favorite')}
          onMouseEnter={() => setHoveredBtn('favorite')}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          ❤ 收藏
        </button>
        <button
          style={getSecondaryBtnStyle(hoveredBtn === 'regenerate')}
          onMouseEnter={() => setHoveredBtn('regenerate')}
          onMouseLeave={() => setHoveredBtn(null)}
        >
          🔄 重生成
        </button>
      </div>
    </div>
  )
}
