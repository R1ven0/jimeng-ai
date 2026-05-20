import { useState } from 'react'
import { Copy, QrCode } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { cn } from '@/utils/cn'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  workId: string
}

const SOCIAL_PLATFORMS = [
  { name: '微信', icon: '💬' },
  { name: '微博', icon: '📢' },
  { name: 'X', icon: '𝕏' },
  { name: 'TikTok', icon: '🎵' },
]

export default function ShareModal({ isOpen, onClose, workId }: ShareModalProps) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedEmbed, setCopiedEmbed] = useState(false)

  const shareLink = `https://jimeng.ai/work/${workId}`
  const embedCode = `<iframe src="${shareLink}/embed" width="640" height="360" frameborder="0"></iframe>`

  const copyToClipboard = async (text: string, type: 'link' | 'embed') => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === 'link') {
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2000)
      } else {
        setCopiedEmbed(true)
        setTimeout(() => setCopiedEmbed(false), 2000)
      }
    } catch {
      // fallback
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="分享作品">
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm text-[var(--text-secondary)]">分享链接</label>
          <div className="flex gap-2">
            <input
              readOnly
              value={shareLink}
              className="flex-1 px-3 py-2 rounded-lg bg-dark-input border border-border text-sm text-white outline-none"
            />
            <button
              onClick={() => copyToClipboard(shareLink, 'link')}
              className={cn(
                'px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1',
                copiedLink
                  ? 'bg-success/20 text-success border border-success/30'
                  : 'bg-primary/20 text-primary-light border border-primary/30 hover:bg-primary/30'
              )}
            >
              <Copy size={14} />
              {copiedLink ? '已复制' : '复制'}
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 py-4">
          <div className="w-32 h-32 rounded-xl bg-dark-input border border-border flex items-center justify-center">
            <QrCode size={48} className="text-muted" />
          </div>
          <span className="text-xs text-muted">扫码分享</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          {SOCIAL_PLATFORMS.map((p) => (
            <button
              key={p.name}
              className="w-10 h-10 rounded-full bg-dark-hover border border-border flex items-center justify-center text-lg hover:bg-primary/20 hover:border-primary/50 hover:text-primary-light transition-all"
              title={p.name}
            >
              {p.icon}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-sm text-[var(--text-secondary)]">嵌入代码</label>
          <div className="flex gap-2">
            <input
              readOnly
              value={embedCode}
              className="flex-1 px-3 py-2 rounded-lg bg-dark-input border border-border text-sm text-white outline-none truncate"
            />
            <button
              onClick={() => copyToClipboard(embedCode, 'embed')}
              className={cn(
                'px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 whitespace-nowrap',
                copiedEmbed
                  ? 'bg-success/20 text-success border border-success/30'
                  : 'bg-primary/20 text-primary-light border border-primary/30 hover:bg-primary/30'
              )}
            >
              <Copy size={14} />
              {copiedEmbed ? '已复制' : '复制'}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
