import { useState } from 'react'
import { Play, Pause, Maximize } from 'lucide-react'

interface VideoPlayerProps {
  thumbnailGradient: string
}

export default function VideoPlayer({ thumbnailGradient }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(32)

  const formatTime = (pct: number) => {
    const totalSeconds = 5
    const current = Math.floor((pct / 100) * totalSeconds)
    const min = Math.floor(current / 60)
    const sec = current % 60
    return `${min}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        aspectRatio: '16/9',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: thumbnailGradient,
        }}
      />

      <button
        onClick={() => setIsPlaying(!isPlaying)}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          transition: 'opacity 0.3s',
          opacity: isPlaying ? 0 : 1,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          if (isPlaying) e.currentTarget.style.opacity = '1'
        }}
        onMouseLeave={(e) => {
          if (isPlaying) e.currentTarget.style.opacity = '0'
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isPlaying ? (
            <Pause size={20} style={{ color: 'white' }} />
          ) : (
            <Play size={20} style={{ color: 'white', marginLeft: '2px' }} />
          )}
        </div>
      </button>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.3), transparent)',
          backdropFilter: 'blur(4px)',
          transition: 'opacity 0.3s',
          opacity: isPlaying ? 0 : 1,
        }}
        onMouseEnter={(e) => {
          if (isPlaying) e.currentTarget.style.opacity = '1'
        }}
        onMouseLeave={(e) => {
          if (isPlaying) e.currentTarget.style.opacity = '0'
        }}
      >
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <div
          style={{
            flex: 1,
            height: '4px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '2px',
            cursor: 'pointer',
            position: 'relative',
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const pct = ((e.clientX - rect.left) / rect.width) * 100
            setProgress(Math.max(0, Math.min(100, pct)))
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              borderRadius: '2px',
              background: 'var(--primary)',
              width: `${progress}%`,
              transition: 'width 0.1s',
            }}
          />
        </div>

        <span
          style={{
            fontSize: '12px',
            color: 'rgba(255,255,255,0.8)',
            fontVariantNumeric: 'tabular-nums',
            whiteSpace: 'nowrap',
          }}
        >
          {formatTime(progress)} / 0:05
        </span>

        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.8)',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Maximize size={16} />
        </button>
      </div>
    </div>
  )
}
