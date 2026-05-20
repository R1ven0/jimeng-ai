import { useWorksStore } from '@/stores/useWorksStore'
import { useNavigate } from 'react-router-dom'

export default function RelatedWorks() {
  const { featuredWorks } = useWorksStore()
  const navigate = useNavigate()
  const items = featuredWorks.slice(0, 4)

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">相关推荐</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {items.map((work) => (
          <button
            key={work.id}
            onClick={() => navigate(`/work/${work.id}`)}
            className="flex-shrink-0 w-56 group"
          >
            <div
              className="w-full rounded-xl overflow-hidden"
              style={{ aspectRatio: '16/9' }}
            >
              <div
                className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                style={{ background: work.thumbnailGradient }}
              />
            </div>
            <p className="mt-2 text-sm text-[var(--text-secondary)] truncate group-hover:text-white transition-colors">
              {work.prompt}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
