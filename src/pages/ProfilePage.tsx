import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Download, Share2, Trash2, Loader2 } from 'lucide-react'
import { useWorksStore } from '@/stores/useWorksStore'
import ProfileCard from '@/components/profile/ProfileCard'
import MemberCard from '@/components/profile/MemberCard'
import StatsDashboard from '@/components/profile/StatsDashboard'
import EmptyState from '@/components/ui/EmptyState'
import type { Work } from '@/types'

const TABS = [
  { key: 'all', label: '全部作品' },
  { key: 'favorites', label: '收藏作品' },
  { key: 'processing', label: '生成中' },
  { key: 'stats', label: '创作数据' },
] as const

type TabKey = (typeof TABS)[number]['key']

const SORT_OPTIONS = [
  { value: 'newest', label: '最新优先' },
  { value: 'oldest', label: '最旧优先' },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabKey>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const navigate = useNavigate()
  const { userWorks, favorites, featuredWorks, deleteWork } = useWorksStore()

  const favoriteWorks = featuredWorks.filter((w) =>
    favorites.some((f) => f.workId === w.id)
  )
  const processingWorks = userWorks.filter((w) => w.status === 'processing')

  const getDisplayWorks = (): Work[] => {
    switch (activeTab) {
      case 'all':
        return userWorks
      case 'favorites':
        return favoriteWorks
      case 'processing':
        return processingWorks
      default:
        return []
    }
  }

  const showGallery = activeTab !== 'stats'
  const displayWorks = getDisplayWorks()

  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '32px',
        paddingTop: 'calc(64px + 32px)',
      }}
    >
      <ProfileCard />
      <MemberCard />
      <StatsDashboard />

      <div
        style={{
          display: 'flex',
          gap: '4px',
          marginBottom: '24px',
          borderBottom: '1px solid var(--border)',
          paddingBottom: 0,
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: 500,
              color:
                activeTab === tab.key
                  ? 'var(--primary-light)'
                  : 'var(--text-muted)',
              cursor: 'pointer',
              borderBottom:
                activeTab === tab.key
                  ? '2px solid var(--primary)'
                  : '2px solid transparent',
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab.key) {
                e.currentTarget.style.color = 'var(--text-secondary)'
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.key) {
                e.currentTarget.style.color = 'var(--text-muted)'
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {showGallery && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', gap: '4px' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '14px',
                background:
                  viewMode === 'grid' ? 'var(--primary)' : 'none',
                border:
                  viewMode === 'grid'
                    ? '1px solid var(--primary)'
                    : '1px solid var(--border)',
                color:
                  viewMode === 'grid' ? 'white' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              ▦
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '14px',
                background:
                  viewMode === 'list' ? 'var(--primary)' : 'none',
                border:
                  viewMode === 'list'
                    ? '1px solid var(--primary)'
                    : '1px solid var(--border)',
                color:
                  viewMode === 'list' ? 'white' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              ☰
            </button>
          </div>

          <div
            style={{
              fontSize: '13px',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            排序：
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '4px 8px',
                borderRadius: '6px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                fontSize: '13px',
              }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {showGallery ? (
        displayWorks.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                viewMode === 'grid'
                  ? 'repeat(auto-fill, minmax(220px, 1fr))'
                  : '1fr',
              gap: '16px',
            }}
          >
            {displayWorks.map((work) => (
              <GalleryItem
                key={work.id}
                work={work}
                onDelete={deleteWork}
                onClick={() => navigate(`/work/${work.id}`)}
              />
            ))}
          </div>
        ) : activeTab === 'favorites' ? (
          <EmptyState
            icon="❤️"
            title="还没有收藏"
            description="浏览社区作品，收藏你喜欢的"
          />
        ) : (
          <EmptyState
            icon="🎬"
            title="还没有作品"
            description="去创作你的第一个视频吧"
            actionLabel="开始创作"
            onAction={() => navigate('/generate')}
          />
        )
      ) : (
        <StatsTab />
      )}
    </div>
  )
}

function GalleryItem({
  work,
  onDelete,
  onClick,
}: {
  work: Work
  onDelete: (id: string) => void
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'var(--bg-card)',
        border: hovered ? '1px solid var(--primary)' : '1px solid var(--border)',
        cursor: 'pointer',
        transition: 'all 0.3s',
        position: 'relative',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 8px 30px rgba(0,0,0,0.3)' : 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio: '16/9',
          background: work.thumbnailGradient,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.4)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              onClick()
            }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
            }}
          >
            ▶
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
            }}
          >
            ⬇
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
            }}
          >
            🔗
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(work.id)
            }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
            }}
          >
            🗑
          </button>
        </div>
      </div>

      <div style={{ padding: '10px 12px' }}>
        <div
          style={{
            fontSize: '12px',
            color: 'var(--text-secondary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {work.prompt}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '6px',
            fontSize: '11px',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            {work.duration}秒 · {work.aspectRatio}
          </span>
          {work.status === 'completed' && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '8px',
                fontSize: '10px',
                fontWeight: 600,
                background: 'rgba(0,184,148,0.15)',
                color: 'var(--success)',
              }}
            >
              已完成
            </span>
          )}
          {work.status === 'processing' && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '8px',
                fontSize: '10px',
                fontWeight: 600,
                background: 'rgba(108,92,231,0.15)',
                color: 'var(--primary-light)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
              }}
            >
              <Loader2 size={8} className="animate-spin" />
              生成中
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function StatsTab() {
  const stats = [
    { label: '本周生成', value: 24, change: '+18%' },
    { label: '本周下载', value: 12, change: '+5%' },
    { label: '本周分享', value: 8, change: '+22%' },
    { label: '本周获赞', value: 340, change: '+31%' },
  ]

  return (
    <div
      style={{
        borderRadius: '16px',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
        padding: '24px',
      }}
    >
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '16px',
        }}
      >
        创作数据
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '16px',
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'var(--bg-card-hover)',
              border: '1px solid var(--border)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginTop: '4px',
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--success)',
                marginTop: '4px',
              }}
            >
              {s.change}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          height: '160px',
          borderRadius: '12px',
          background: 'var(--bg-card-hover)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-muted)',
          fontSize: '14px',
        }}
      >
        创作趋势图表（开发中）
      </div>
    </div>
  )
}
