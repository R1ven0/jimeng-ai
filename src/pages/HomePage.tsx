import HeroSection from '@/components/home/HeroSection'
import QuickCreateBar from '@/components/home/QuickCreateBar'
import StatsBar from '@/components/home/StatsBar'
import StyleTemplates from '@/components/home/StyleTemplates'
import FeaturedWorks from '@/components/home/FeaturedWorks'

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-dark)' }}>
      <HeroSection />
      <QuickCreateBar />
      <StatsBar />
      <StyleTemplates />
      <FeaturedWorks />
    </div>
  )
}
