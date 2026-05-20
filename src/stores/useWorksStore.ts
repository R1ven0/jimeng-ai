import { create } from 'zustand'
import type { Work, Favorite } from '@/types'
import { FEATURED_WORKS, USER_WORKS } from '@/services/mockData'

interface WorksState {
  allWorks: Work[]
  featuredWorks: Work[]
  userWorks: Work[]
  favorites: Favorite[]
  currentWork: Work | null

  loadFeaturedWorks: () => void
  loadWorkDetail: (id: string) => void
  toggleFavorite: (workId: string) => void
  isFavorite: (workId: string) => boolean
  deleteWork: (id: string) => void
  addWork: (work: Work) => void
}

export const useWorksStore = create<WorksState>()((set, get) => ({
  allWorks: FEATURED_WORKS,
  featuredWorks: FEATURED_WORKS,
  userWorks: USER_WORKS,
  favorites: [],
  currentWork: null,

  loadFeaturedWorks: () => set({ featuredWorks: FEATURED_WORKS }),
  loadWorkDetail: (id) => {
    const work = get().allWorks.find(w => w.id === id) || null
    set({ currentWork: work })
  },
  toggleFavorite: (workId) => set((state) => {
    const exists = state.favorites.find(f => f.workId === workId)
    if (exists) {
      return { favorites: state.favorites.filter(f => f.workId !== workId) }
    }
    return {
      favorites: [...state.favorites, {
        id: `fav-${Date.now()}`,
        userId: 'u001',
        workId,
        createdAt: new Date().toISOString(),
      }],
    }
  }),
  isFavorite: (workId) => get().favorites.some(f => f.workId === workId),
  deleteWork: (id) => set((state) => ({
    allWorks: state.allWorks.filter(w => w.id !== id),
    userWorks: state.userWorks.filter(w => w.id !== id),
    featuredWorks: state.featuredWorks.filter(w => w.id !== id),
  })),
  addWork: (work) => set((state) => ({
    allWorks: [work, ...state.allWorks],
    userWorks: [work, ...state.userWorks],
  })),
}))
