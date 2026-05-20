import { useState } from 'react'
import { Download, Crown } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { cn } from '@/utils/cn'

interface DownloadModalProps {
  isOpen: boolean
  onClose: () => void
}

const FORMATS = ['MP4', 'WebM', 'GIF'] as const
const RESOLUTIONS = ['720p', '1080p', '4K'] as const

export default function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [format, setFormat] = useState<string>('MP4')
  const [resolution, setResolution] = useState<string>('1080p')
  const [noWatermark, setNoWatermark] = useState(false)

  const handleDownload = () => {
    alert('下载功能演示')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="下载视频">
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm text-[var(--text-secondary)]">格式</label>
          <div className="grid grid-cols-3 gap-2">
            {FORMATS.map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={cn(
                  'py-2.5 rounded-xl border text-sm font-medium transition-all',
                  format === f
                    ? 'border-primary bg-primary/10 text-primary-light'
                    : 'border-border bg-dark-hover text-[var(--text-secondary)] hover:border-primary/50'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-[var(--text-secondary)]">分辨率</label>
          <div className="grid grid-cols-3 gap-2">
            {RESOLUTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setResolution(r)}
                className={cn(
                  'py-2.5 rounded-xl border text-sm font-medium transition-all',
                  resolution === r
                    ? 'border-primary bg-primary/10 text-primary-light'
                    : 'border-border bg-dark-hover text-[var(--text-secondary)] hover:border-primary/50'
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setNoWatermark(!noWatermark)}
          className={cn(
            'w-full flex items-center justify-between p-3 rounded-xl border transition-all',
            noWatermark
              ? 'border-accent-light/50 bg-accent-light/5'
              : 'border-border bg-dark-hover'
          )}
        >
          <div className="flex items-center gap-2">
            <Crown size={16} className="text-accent-light" />
            <span className="text-sm text-white">VIP无水印</span>
          </div>
          <span
            className={cn(
              'text-xs px-2 py-0.5 rounded-full font-medium',
              'bg-gradient-to-r from-accent-light to-accent text-dark'
            )}
          >
            VIP
          </span>
        </button>

        <button
          onClick={handleDownload}
          className="w-full py-3 rounded-xl font-medium text-white bg-gradient-to-r from-primary to-primary-light hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <Download size={16} />
          确认下载
        </button>
      </div>
    </Modal>
  )
}
