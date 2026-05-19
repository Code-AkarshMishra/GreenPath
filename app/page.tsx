import { AnimatedGradient } from '@/components/animations/AnimatedGradient'
import { FloatingParticles } from '@/components/animations/FloatingParticles'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import {
  CTASection,
  DemoSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
  LandingFooter,
  PricingSection,
} from '@/components/landing/sections'

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <AnimatedGradient />
      <FloatingParticles />
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <DemoSection />
      <HowItWorksSection />
      <PricingSection />
      <CTASection />
      <LandingFooter />
    </main>
  )
}
