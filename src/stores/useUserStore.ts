import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { CURRENT_USER } from '@/services/mockData'

interface UserState {
  user: User | null
  isLoggedIn: boolean
  login: () => void
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  consumeCredit: () => boolean
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      login: () => set({ user: CURRENT_USER, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
      updateProfile: (data) => set((state) => ({
        user: state.user ? { ...state.user, ...data } : null,
      })),
      consumeCredit: () => {
        const { user } = get()
        if (!user || user.remainingCredits <= 0) return false
        set({ user: { ...user, remainingCredits: user.remainingCredits - 1 } })
        return true
      },
    }),
    { name: 'jimeng-user' }
  )
)
