import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Download, Share2, Heart } from 'lucide-react'
import { useWorksStore } from '@/stores/useWorksStore'
import VideoPlayer from '@/components/work/VideoPlayer'
import WorkInfo from '@/components/work/WorkInfo'
import DownloadModal from '@/components/work/DownloadModal'
import ShareModal from '@/components/work/ShareModal'
import RelatedWorks from '@/components/work/RelatedWorks'

export default function WorkDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { currentWork, loadWorkDetail, toggleFavorite, isFavorite } = useWorksStore()
  const [showDownload, setShowDownload] = useState(false)
  const [showShare, setShowShare] = useState(false)

  useEffect(() => {
    if (id) loadWorkDetail(id)
  }, [id, loadWorkDetail])

  if (!currentWork) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
          404
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>作品不存在或已被删除</p>
        <Link
          to="/"
          style={{
            padding: '8px 16px',
            borderRadius: '12px',
            background: 'var(--primary)',
            color: 'white',
            fontSize: '14px',
            textDecoration: 'none',
          }}
        >
          返回首页
        </Link>
      </div>
    )
  }

  const favorited = isFavorite(currentWork.id)

  return (
    <div
      style={{
        minHeight: '100vh',
        paddingTop: 'calc(64px + 32px)',
        paddingBottom: '48px',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        <VideoPlayer thumbnailGradient={currentWork.thumbnailGradient} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setShowDownload(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              background: 'rgba(108,92,231,0.2)',
              border: '1px solid rgba(108,92,231,0.3)',
              color: 'var(--primary-light)',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.2)'
            }}
          >
            <Download size={16} />
            下载
          </button>
          <button
            onClick={() => setShowShare(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              background: 'rgba(108,92,231,0.2)',
              border: '1px solid rgba(108,92,231,0.3)',
              color: 'var(--primary-light)',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(108,92,231,0.2)'
            }}
          >
            <Share2 size={16} />
            分享
          </button>
          <button
            onClick={() => toggleFavorite(currentWork.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              border: favorited
                ? '1px solid rgba(253,121,168,0.3)'
                : '1px solid var(--border)',
              background: favorited
                ? 'rgba(253,121,168,0.2)'
                : 'var(--bg-card-hover)',
              color: favorited ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              if (!favorited) {
                e.currentTarget.style.borderColor = 'rgba(253,121,168,0.5)'
              }
            }}
            onMouseLeave={(e) => {
              if (!favorited) {
                e.currentTarget.style.borderColor = 'var(--border)'
              }
            }}
          >
            <Heart size={16} style={favorited ? { fill: 'var(--accent)' } : {}} />
            {favorited ? '已收藏' : '收藏'}
          </button>
        </div>

        <WorkInfo work={currentWork} />
        <RelatedWorks />

        <DownloadModal isOpen={showDownload} onClose={() => setShowDownload(false)} />
        <ShareModal isOpen={showShare} onClose={() => setShowShare(false)} workId={currentWork.id} />
      </div>
    </div>
  )
}
