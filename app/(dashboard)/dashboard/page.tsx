'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Wind, TrendingUp, Heart, MapPin, Zap, ArrowUp, Clock, AlertCircle } from 'lucide-react'

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
}

export default function DashboardPage() {
    const stats = [
        {
            label: 'Current AQI',
            value: '45',
            unit: 'Good',
            icon: Wind,
            color: 'from-primary-glow to-cyan-light',
            trend: -5,
        },
        {
            label: 'Health Score',
            value: '92',
            unit: 'Excellent',
            icon: Heart,
            color: 'from-accent-light to-secondary-light',
            trend: 8,
        },
        {
            label: 'Journeys Today',
            value: '3',
            unit: 'routes',
            icon: MapPin,
            color: 'from-secondary-light to-accent-light',
            trend: 1,
        },
        {
            label: 'Pollutant Saved',
            value: '2.4kg',
            unit: 'CO2 equiv',
            icon: Zap,
            color: 'from-cyan-light to-primary-light',
            trend: 12,
        },
    ]

    const recentRoutes = [
        {
            id: 1,
            from: 'Home',
            to: 'Office',
            time: '2:45 PM',
            distance: '5.2 km',
            healthScore: 85,
            aqi: 48,
            status: 'completed',
        },
        {
            id: 2,
            from: 'Office',
            to: 'Gym',
            time: '6:15 PM',
            distance: '3.8 km',
            healthScore: 78,
            aqi: 62,
            status: 'completed',
        },
        {
            id: 3,
            from: 'Current Location',
            to: 'Restaurant',
            time: 'Now',
            distance: '2.1 km',
            healthScore: 92,
            aqi: 32,
            status: 'active',
        },
    ]

    return (
        <motion.div className="space-y-8" initial="initial" animate="animate" variants={staggerContainer}>
            {/* Header */}
            <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" variants={fadeInUp}>
                <div>
                    <h1 className="text-3xl font-bold mb-2">Welcome back, Alex</h1>
                    <p className="text-foreground-secondary">You&apos;re breathing cleaner air today</p>
                </div>
                <Link href="/dashboard/map" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary-glow to-cyan-light text-background font-semibold shadow-glow-blue hover:shadow-glow-lg transition text-center">
                    Start New Journey
                </Link>
            </motion.div>

            {/* Stats Grid */}
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={staggerContainer}>
                {stats.map((stat) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.label}
                            className="glass rounded-xl p-6 hover:border-primary-glow/50 transition group"
                            variants={fadeInUp}
                            whileHover={{ y: -5 }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} opacity-20`}>
                                    <Icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                                </div>
                                <div className="flex items-center gap-1 text-success text-sm">
                                    <ArrowUp className="w-4 h-4" />
                                    {stat.trend}%
                                </div>
                            </div>
                            <div className="mb-2">
                                <div className="text-foreground-secondary text-sm">{stat.label}</div>
                                <div className="text-3xl font-bold">{stat.value}</div>
                            </div>
                            <div className="text-foreground-secondary text-xs">{stat.unit}</div>
                        </motion.div>
                    )
                })}
            </motion.div>

            {/* Main Content Grid */}
            <motion.div className="grid lg:grid-cols-3 gap-6" variants={staggerContainer}>
                {/* Recent Routes */}
                <motion.div className="lg:col-span-2 glass rounded-xl p-6" variants={fadeInUp}>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold">Recent Journeys</h2>
                        <Link href="/dashboard/map" className="text-primary-light hover:text-primary-glow transition text-sm">
                            View All
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {recentRoutes.map((route) => (
                            <motion.div
                                key={route.id}
                                className="p-4 rounded-lg border border-foreground-tertiary/10 hover:border-primary-glow/30 transition group cursor-pointer"
                                whileHover={{ x: 5 }}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm text-foreground-secondary mb-1">
                                            <MapPin className="inline w-3 h-3 mr-1" />
                                            {route.from} to {route.to}
                                        </div>
                                        <div className="flex items-center gap-4 text-xs text-foreground-secondary">
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {route.time}
                                            </span>
                                            <span>{route.distance}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <div className={`text-2xl font-bold ${route.healthScore >= 80 ? 'text-success' : 'text-warning'}`}>
                                                {route.healthScore}
                                            </div>
                                            <div className="text-xs text-foreground-secondary">Health</div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`text-2xl font-bold ${route.aqi <= 50 ? 'text-success' : 'text-warning'}`}>
                                                {route.aqi}
                                            </div>
                                            <div className="text-xs text-foreground-secondary">AQI</div>
                                        </div>
                                        <div
                                            className={`w-3 h-3 rounded-full ${route.status === 'active' ? 'bg-accent animate-pulse' : 'bg-success'
                                                }`}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Health Insights */}
                <motion.div className="glass rounded-xl p-6" variants={fadeInUp}>
                    <h3 className="text-lg font-semibold mb-6">Health Insights</h3>

                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                            <div className="flex items-start gap-3">
                                <Zap className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                <div>
                                    <div className="font-semibold text-sm">Great Air Quality</div>
                                    <div className="text-xs text-foreground-secondary mt-1">
                                        AQI levels have been below 100 for 3 consecutive days
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                                <div>
                                    <div className="font-semibold text-sm">Avoid Charbagh</div>
                                    <div className="text-xs text-foreground-secondary mt-1">
                                        Pollution spike expected tomorrow due to traffic congestion
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-primary-glow/10 border border-primary-glow/20">
                            <div className="flex items-start gap-3">
                                <TrendingUp className="w-5 h-5 text-primary-glow flex-shrink-0 mt-0.5" />
                                <div>
                                    <div className="font-semibold text-sm">Monthly Stats</div>
                                    <div className="text-xs text-foreground-secondary mt-1">
                                        You&apos;ve improved your health score by 12% this month
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link href="/dashboard/analytics" className="block w-full mt-4 px-4 py-2 rounded-lg border border-primary-glow/30 text-primary-light hover:bg-primary-glow/5 transition text-center">
                            View Detailed Analytics
                        </Link>
                    </div>
                </motion.div>
            </motion.div>

            {/* Alert Banner */}
            <motion.div className="p-4 rounded-lg bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/20" variants={fadeInUp}>
                <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                        <div className="font-semibold text-sm">Construction Alert</div>
                        <div className="text-sm text-foreground-secondary mt-1">
                            New construction site detected near Polytechnic Chauraha. We&apos;ve updated route recommendations.
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}
