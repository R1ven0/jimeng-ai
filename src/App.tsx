import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import PageTransition from '@/components/layout/PageTransition'
import ToastContainer from '@/components/ui/Toast'
import HomePage from '@/pages/HomePage'
import GeneratePage from '@/pages/GeneratePage'
import WorkDetailPage from '@/pages/WorkDetailPage'
import ProfilePage from '@/pages/ProfilePage'
import { useUserStore } from '@/stores/useUserStore'

function AutoLogin() {
  const { user, login } = useUserStore()
  useEffect(() => {
    if (!user) login()
  }, [user, login])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/generate" element={<PageTransition><GeneratePage /></PageTransition>} />
        <Route path="/work/:id" element={<PageTransition><WorkDetailPage /></PageTransition>} />
        <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AutoLogin />
      <Navbar />
      <ToastContainer />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
