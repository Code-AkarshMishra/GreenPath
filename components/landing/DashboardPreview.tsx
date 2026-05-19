'use client'

import { motion } from 'framer-motion'
import { Activity, CloudSun, Leaf, Navigation, Route, ShieldCheck } from 'lucide-react'

const routeRows = [
  { label: 'Garden corridor', score: 94, delay: '+3 min', color: 'bg-primary-light' },
  { label: 'Blueway transit', score: 87, delay: '+1 min', color: 'bg-secondary-light' },
  { label: 'Urban express', score: 62, delay: 'fastest', color: 'bg-warning' },
]

export function DashboardPreview() {
  return (
    <div id="demo" className="relative mx-auto w-full max-w-6xl scroll-mt-28">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-primary-glow/18 via-secondary-glow/10 to-accent-glow/12 blur-3xl" />
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-primary-glow/20 bg-background-secondary/70 p-3 shadow-2xl backdrop-blur-xl sm:p-4 lg:p-5"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="rounded-xl border border-foreground/8 bg-background/86 p-4 sm:p-5 lg:p-6">
          <div className="mb-6 flex flex-col gap-4 border-b border-foreground/8 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-light">Live eco-routing</p>
              <h3 className="mt-2 text-2xl font-bold">Cleaner commute intelligence</h3>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-primary-glow/25 bg-primary-glow/10 px-3 py-2 text-sm text-primary-light">
              <Activity className="h-4 w-4" />
              AQI sync active
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-primary-glow/12 bg-gradient-to-br from-background-tertiary via-background-secondary to-background p-5">
              <div className="absolute inset-0 eco-grid opacity-40" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Leaf, label: 'Health score', value: '92' },
                    { icon: CloudSun, label: 'AQI avoided', value: '38%' },
                    { icon: ShieldCheck, label: 'Risk zones', value: '4' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-xl bg-background/50 p-3 ring-1 ring-foreground/8">
                      <metric.icon className="mb-3 h-5 w-5 text-primary-light" />
                      <div className="text-xl font-bold">{metric.value}</div>
                      <div className="mt-1 text-xs text-foreground-secondary">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="relative mt-10 h-36">
                  <motion.div
                    className="absolute left-4 top-14 h-2 w-[86%] rounded-full bg-gradient-to-r from-primary-light via-secondary-light to-accent-light"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="absolute left-4 top-10 grid h-10 w-10 place-items-center rounded-full bg-primary-light text-background shadow-glow-blue">
                    <Navigation className="h-5 w-5" />
                  </div>
                  <div className="absolute right-4 top-10 grid h-10 w-10 place-items-center rounded-full bg-accent text-background">
                    <Route className="h-5 w-5" />
                  </div>
                  {[18, 42, 66].map((left, index) => (
                    <motion.span
                      key={left}
                      className="absolute top-7 h-4 w-4 rounded-full border border-primary-light/70 bg-background"
                      style={{ left: `${left}%` }}
                      animate={{ scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.35 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {routeRows.map((route, index) => (
                <motion.div
                  key={route.label}
                  className="rounded-xl border border-foreground/8 bg-foreground/[0.035] p-4"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold">{route.label}</div>
                      <div className="text-sm text-foreground-secondary">{route.delay}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary-light">{route.score}</div>
                      <div className="text-xs text-foreground-secondary">health</div>
                    </div>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-background-tertiary">
                    <motion.div
                      className={`h-full ${route.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${route.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2 + index * 0.12 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
