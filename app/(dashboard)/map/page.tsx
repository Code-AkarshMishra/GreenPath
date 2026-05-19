'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowLeftRight, Wind, Filter, Share2, Save } from 'lucide-react'

export default function MapPage() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setShowResults(true)
      setLoading(false)
    }, 1500)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
      <div className="grid lg:grid-cols-3 gap-6 h-full">
        {/* Left Sidebar - Route Planner */}
        <div className="lg:col-span-1 glass rounded-xl p-6 h-fit lg:h-full flex flex-col">
          <h2 className="text-2xl font-bold mb-6">Route Planner</h2>

          <div className="space-y-4 flex-1">
            {/* Origin Input */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-primary-glow" />
                <input
                  type="text"
                  placeholder="Your Location"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                />
              </div>
            </div>

            {/* Swap Button */}
            <button
              className="w-full py-2 flex items-center justify-center gap-2 hover:bg-background-secondary rounded-lg transition"
              onClick={() => {
                setOrigin(destination)
                setDestination(origin)
              }}
            >
              <ArrowLeftRight className="w-5 h-5 text-secondary-glow" />
              Swap
            </button>

            {/* Destination Input */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-accent-glow" />
                <input
                  type="text"
                  placeholder="Destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/50 transition text-sm">
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-glow to-cyan-light text-background font-semibold hover:shadow-glow-blue transition disabled:opacity-60"
                onClick={handleSearch}
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>

          {/* Results Preview */}
          {showResults && (
            <div className="mt-6 pt-6 border-t border-foreground-tertiary/10 space-y-4">
              <h3 className="font-semibold">Recommended Routes</h3>

              {[
                { name: 'Healthiest', time: '25 min', distance: '5.8 km', score: 92, aqi: 32 },
                { name: 'Fastest', time: '20 min', distance: '5.2 km', score: 78, aqi: 65 },
                { name: 'Balanced', time: '22 min', distance: '5.5 km', score: 85, aqi: 48 },
              ].map((route, i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/30 cursor-pointer transition group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-semibold text-sm">{route.name}</div>
                      <div className="text-xs text-foreground-secondary">{route.distance}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{route.time}</div>
                      <div className="text-xs text-foreground-secondary">{route.score} health</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 text-xs py-1 rounded px-2 bg-primary-glow/10 text-primary-light hover:bg-primary-glow/20 transition">
                      <Save className="w-3 h-3 inline mr-1" />
                      Save
                    </button>
                    <button className="flex-1 text-xs py-1 rounded px-2 border border-foreground-tertiary/20 hover:border-primary-glow/50 transition">
                      <Share2 className="w-3 h-3 inline mr-1" />
                      Share
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Main Map Area */}
        <div className="lg:col-span-2 glass rounded-xl p-6 flex flex-col items-center justify-center min-h-96 lg:min-h-full relative">
          <div className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-br from-primary-glow/10 via-background-secondary to-secondary-glow/10">
            {/* Map Placeholder with animated elements */}
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="text-center">
                <Wind className="w-16 h-16 text-primary-glow/30 mx-auto mb-4 animate-float" />
                <h3 className="text-foreground-secondary mb-2">Interactive Map</h3>
                <p className="text-sm text-foreground-secondary/50">Mapbox integration with pollution overlays</p>

                {/* Animated grid pattern */}
                <div className="mt-8 relative w-64 h-64 mx-auto">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-32 h-32 border border-primary-glow/20 rounded-lg"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10 + i * 2, repeat: Infinity, ease: 'linear' }}
                      style={{ top: `${i * 8}px`, left: `${i * 8}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* AQI Heatmap Legend */}
              <div className="absolute bottom-6 left-6 glass rounded-lg p-4">
                <div className="text-sm font-semibold mb-3">AQI Legend</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-success"></div>
                    <span>Good (0-50)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-warning"></div>
                    <span>Moderate (51-100)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-danger"></div>
                    <span>Poor (100+)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
