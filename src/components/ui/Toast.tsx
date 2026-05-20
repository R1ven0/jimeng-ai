import { create } from 'zustand'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import { generateId } from '@/utils/format'
import { cn } from '@/utils/cn'

interface ToastItem {
  id: string
  message: string
  type: 'success' | 'error'
}

interface ToastState {
  toasts: ToastItem[]
  addToast: (message: string, type: 'success' | 'error') => void
  removeToast: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (message, type) => {
    const id = generateId()
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
    }, 3000)
  },
  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed right-4 top-20 z-[60] flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 80 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            onClick={() => removeToast(toast.id)}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-md',
              toast.type === 'success'
                ? 'border-success/30 bg-success/10 text-success'
                : 'border-accent/30 bg-accent/10 text-accent'
            )}
          >
            {toast.type === 'success' ? (
              <CheckCircle size={18} />
            ) : (
              <XCircle size={18} />
            )}
            <span className="text-sm font-medium text-white">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

