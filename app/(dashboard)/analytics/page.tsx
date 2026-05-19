'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, TrendingUp, Wind, Heart, AlertCircle } from 'lucide-react'

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState('month')

    const metrics = [
        { label: 'Total Routes', value: '124', unit: 'journeys', trend: 23 },
        { label: 'Avg Health Score', value: '84.2', unit: '/100', trend: 5.4 },
        { label: 'Avg AQI', value: '52', unit: 'moderate', trend: -8 },
        { label: 'CO2 Saved', value: '47.8kg', unit: 'equiv', trend: 12 },
    ]

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Analytics</h1>
                    <p className="text-foreground-secondary">Track your environmental impact and health metrics</p>
                </div>
                <button className="px-6 py-2 rounded-lg border border-primary-glow/30 flex items-center gap-2 hover:bg-primary-glow/5 transition">
                    <Download className="w-4 h-4" />
                    Export Report
                </button>
            </div>

            {/* Time Range Selector */}
            <div className="flex gap-2 glass rounded-lg p-1 w-fit">
                {['week', 'month', 'year'].map((range) => (
                    <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-4 py-2 rounded-md transition capitalize ${timeRange === range
                                ? 'bg-primary-glow/20 text-primary-light'
                                : 'text-foreground-secondary hover:text-foreground'
                            }`}
                    >
                        {range}
                    </button>
                ))}
            </div>

            {/* Metrics Grid */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                initial="initial"
                animate="animate"
                variants={{
                    animate: { transition: { staggerChildren: 0.1 } },
                }}
            >
                {metrics.map((metric) => (
                    <motion.div
                        key={metric.label}
                        className="glass rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -5 }}
                    >
                        <div className="text-sm text-foreground-secondary mb-2">{metric.label}</div>
                        <div className="text-3xl font-bold mb-3">{metric.value}</div>
                        <div className="flex items-center justify-between">
                            <div className="text-xs text-foreground-secondary">{metric.unit}</div>
                            <div className={`text-xs font-semibold ${metric.trend > 0 ? 'text-success' : 'text-accent'}`}>
                                {metric.trend > 0 ? '+' : ''}{metric.trend}%
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Health Score Trend */}
                <motion.div className="glass rounded-xl p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold">Health Score Trend</h3>
                        <TrendingUp className="w-5 h-5 text-success" />
                    </div>

                    <div className="h-64 flex items-end justify-around gap-2">
                        {[65, 72, 78, 85, 82, 89, 84].map((value, i) => (
                            <motion.div
                                key={i}
                                className="flex-1 rounded-t-lg bg-gradient-to-t from-primary-glow/50 to-primary-light/30"
                                initial={{ height: 0 }}
                                animate={{ height: `${(value / 100) * 100}%` }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="text-xs text-center text-primary-light pt-2">{value}</div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex justify-between text-xs text-foreground-secondary mt-4">
                        <span>Mon</span>
                        <span>Sun</span>
                    </div>
                </motion.div>

                {/* AQI Distribution */}
                <motion.div className="glass rounded-xl p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold">AQI Distribution</h3>
                        <Wind className="w-5 h-5 text-primary-glow" />
                    </div>

                    <div className="space-y-4">
                        {[
                            { label: 'Good (0-50)', percentage: 45, color: 'from-success' },
                            { label: 'Moderate (51-100)', percentage: 35, color: 'from-warning' },
                            { label: 'Poor (100+)', percentage: 20, color: 'from-danger' },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex items-center justify-between text-sm mb-2">
                                    <span>{item.label}</span>
                                    <span className="font-semibold">{item.percentage}%</span>
                                </div>
                                <div className="h-2 bg-background-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full bg-gradient-to-r ${item.color}`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.percentage}%` }}
                                        transition={{ delay: 0.2, duration: 1 }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Detailed Stats */}
            <motion.div className="glass rounded-xl p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <h3 className="text-lg font-semibold mb-6">Detailed Statistics</h3>

                <div className="space-y-4">
                    {[
                        { icon: Heart, label: 'Avg Health Score', value: '84.2', desc: 'Up 5.4% from last month' },
                        { icon: Wind, label: 'Avg AQI Exposure', value: '52', desc: 'Down 8% from last month' },
                        { icon: AlertCircle, label: 'High Pollution Days', value: '5', desc: 'Successfully avoided 12 days' },
                        { icon: TrendingUp, label: 'Monthly Improvement', value: '+12%', desc: 'Your routes are healthier' },
                    ].map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <motion.div
                                key={i}
                                className="flex items-center justify-between p-4 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/30 transition"
                                whileHover={{ x: 5 }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-lg bg-primary-glow/10">
                                        <Icon className="w-6 h-6 text-primary-glow" />
                                    </div>
                                    <div>
                                        <div className="font-semibold">{stat.label}</div>
                                        <div className="text-sm text-foreground-secondary">{stat.desc}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </motion.div>
        </motion.div>
    )
}
