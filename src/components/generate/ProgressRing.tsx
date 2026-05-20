interface ProgressRingProps {
  progress: number
  stage: string
  estimatedTime: number
}

export default function ProgressRing({ progress, stage, estimatedTime }: ProgressRingProps) {
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress / 100)

  return (
    <div
      style={{
        aspectRatio: '16/9',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        background: 'var(--bg-card)',
      }}
    >
      <div style={{ position: 'relative', width: 80, height: 80 }}>
        <svg
          width={80}
          height={80}
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle
            cx={40}
            cy={40}
            r={radius}
            fill="none"
            strokeWidth={4}
            stroke="var(--border)"
          />
          <circle
            cx={40}
            cy={40}
            r={radius}
            fill="none"
            strokeWidth={4}
            stroke="var(--primary)"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 0.5s' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--text-primary)',
          }}
        >
          {Math.round(progress)}%
        </div>
      </div>

      <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
        {stage || '正在生成视频...'}
      </div>

      {estimatedTime > 0 && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          预估剩余 {estimatedTime}秒
        </div>
      )}
    </div>
  )
}
