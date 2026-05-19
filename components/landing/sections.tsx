'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, HeartPulse, Leaf, MapPin, RadioTower, Shield, Sparkles, TrendingUp, Wind } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { DashboardPreview } from '@/components/landing/DashboardPreview'

const features = [
  {
    icon: Wind,
    title: 'Live AQI Intelligence',
    desc: 'Fuse air quality, wind movement, and pollution hotspots into route decisions before exposure happens.',
  },
  {
    icon: HeartPulse,
    title: 'Personal Health Scoring',
    desc: 'Tune recommendations for respiratory sensitivity, walking pace, trip duration, and exposure tolerance.',
  },
  {
    icon: MapPin,
    title: 'Eco-Aware Routing',
    desc: 'Compare fastest, balanced, and cleanest paths with clear tradeoffs for time, risk, and comfort.',
  },
  {
    icon: Shield,
    title: 'Risk Zone Avoidance',
    desc: 'Detect construction corridors, industrial blocks, and traffic canyons that compound health risk.',
  },
  {
    icon: TrendingUp,
    title: 'Exposure Analytics',
    desc: 'Track cumulative pollutant exposure and prove healthier route choices over weeks and months.',
  },
  {
    icon: RadioTower,
    title: 'City Data Ready',
    desc: 'Built for scalable integrations with sensors, mobility APIs, and enterprise location platforms.',
  },
]

const steps = [
  ['01', 'Plan the journey', 'Enter origin and destination, then choose whether speed, health, or balance matters most.'],
  ['02', 'Analyze the environment', 'The engine evaluates AQI, traffic density, construction, industrial zones, and microclimate signals.'],
  ['03', 'Compare route impact', 'See health score, exposure avoided, travel time, and clean-air alternatives in one view.'],
  ['04', 'Move with confidence', 'Use cleaner navigation and keep learning from trip history as conditions change.'],
]

const plans = [
  { name: 'Explorer', price: 'Free', features: ['Clean route planner', 'AQI overlays', 'Basic exposure history'] },
  { name: 'Pro', price: '$12', features: ['Advanced health profile', 'Saved routes', 'Weekly exposure analytics'] },
  { name: 'Enterprise', price: 'Custom', features: ['Fleet dashboards', 'Sensor integrations', 'Governance controls'] },
]

export function HeroSection() {
  return (
    <section id="hero" className="relative px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-glow/20 bg-primary-glow/8 px-3 py-2 text-sm text-primary-light">
              <Sparkles className="h-4 w-4" />
              Futuristic route intelligence for healthier cities
            </div>
            <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="gradient-text-neon">Navigate smarter.</span>
              <span className="block text-foreground">Breathe cleaner.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground-secondary sm:text-xl">
              The Green Path helps commuters, wellness teams, and smart-city operators choose lower-pollution routes
              using real-time environmental intelligence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/auth/signup" size="lg">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#demo" variant="outline" size="lg">
                View Live Demo
              </Button>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 text-sm text-foreground-secondary">
              {['Real-time AQI', 'Health scoring', 'Enterprise ready'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary-light" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-8 rounded-full bg-primary-glow/10 blur-3xl" />
            <div className="relative rounded-2xl border border-primary-glow/20 bg-background-secondary/70 p-4 backdrop-blur-xl">
              <div className="rounded-xl bg-background/80 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-foreground-secondary">Recommended route</p>
                    <h2 className="text-2xl font-bold">Botanical Loop</h2>
                  </div>
                  <div className="rounded-full bg-primary-glow/12 px-3 py-2 text-sm font-semibold text-primary-light">
                    94 health
                  </div>
                </div>
                <div className="relative min-h-72 overflow-hidden rounded-xl bg-gradient-to-br from-background-tertiary to-background">
                  <div className="absolute inset-0 eco-grid opacity-50" />
                  <div className="absolute left-7 top-10 h-14 w-14 rounded-full border border-primary-light/40 bg-primary-glow/15" />
                  <div className="absolute bottom-10 right-9 h-20 w-20 rounded-full border border-secondary-light/30 bg-secondary-glow/12" />
                  <div className="absolute left-10 right-10 top-1/2 h-2 rounded-full bg-gradient-to-r from-primary-light via-secondary-light to-accent-light" />
                  <div className="absolute left-8 top-[calc(50%-18px)] grid h-10 w-10 place-items-center rounded-full bg-primary-light text-background">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div className="absolute right-8 top-[calc(50%-18px)] grid h-10 w-10 place-items-center rounded-full bg-accent text-background">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-light">Platform</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Eco-tech routing without the noise</h2>
          <p className="mt-4 text-lg text-foreground-secondary">
            Premium SaaS ergonomics with environmental intelligence built into every decision.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.04}>
              <Link
                href="#demo"
                className="group block h-full rounded-xl border border-primary-glow/14 bg-foreground/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-glow/45 hover:bg-primary-glow/[0.055] hover:shadow-glow-sm"
              >
                <feature.icon className="h-10 w-10 text-primary-light transition group-hover:text-secondary-light" />
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-foreground-secondary">{feature.desc}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DemoSection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <ScrollReveal className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary-light">Preview</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">A dashboard that explains the route</h2>
      </ScrollReveal>
      <ScrollReveal className="mt-12" delay={0.1}>
        <DashboardPreview />
      </ScrollReveal>
    </section>
  )
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-light">Workflow</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">From noisy city data to a cleaner route</h2>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {steps.map(([step, title, desc], index) => (
            <ScrollReveal key={step} delay={index * 0.05}>
              <div className="h-full rounded-xl border border-foreground/8 bg-background-secondary/55 p-6">
                <div className="gradient-text text-4xl font-bold">{step}</div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-foreground-secondary">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent-light">Plans</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Start small, scale city-wide</h2>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <ScrollReveal key={plan.name} delay={index * 0.06}>
              <div className="flex h-full flex-col rounded-xl border border-primary-glow/14 bg-foreground/[0.035] p-6">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="mt-4 text-4xl font-bold gradient-text">{plan.price}</div>
                <ul className="mt-6 flex-1 space-y-3 text-foreground-secondary">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href={plan.name === 'Enterprise' ? '/auth/signup?plan=enterprise' : '/auth/signup'} variant={index === 1 ? 'primary' : 'outline'} className="mt-7">
                  Choose {plan.name}
                </Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CTASection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <ScrollReveal>
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-primary-glow/25 bg-gradient-to-br from-primary-glow/12 via-background-secondary to-secondary-glow/10 p-8 text-center shadow-glow-blue sm:p-12">
          <Leaf className="mx-auto mb-5 h-10 w-10 text-primary-light" />
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Ready to breathe cleaner?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground-secondary">
            Create your account, plan a route, and start reducing unnecessary pollution exposure today.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/auth/signup" size="lg">
              Start Your Free Trial
            </Button>
            <Button href="/dashboard" variant="secondary" size="lg">
              Open Dashboard
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}

export function LandingFooter() {
  return (
    <footer className="border-t border-primary-glow/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-foreground-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 The Green Path. Healthier routes for cleaner cities.</p>
        <div className="flex gap-5">
          <Link href="#features" className="hover:text-primary-light">
            Features
          </Link>
          <Link href="/auth/login" className="hover:text-primary-light">
            Login
          </Link>
          <Link href="/auth/signup" className="hover:text-primary-light">
            Sign up
          </Link>
        </div>
      </div>
    </footer>
  )
}
