'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Menu, X, LogOut, Settings, BarChart3, Map, Heart, Bell, Home, MessageSquare } from 'lucide-react'
import { useAppStore } from '@/store/appStore'

interface DashboardLayoutProps {
    children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const router = useRouter()
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const { user, logout } = useAppStore()

    const menuItems = [
        { icon: Home, label: 'Dashboard', href: '/dashboard', color: 'text-primary-glow' },
        { icon: Map, label: 'Route Planner', href: '/dashboard/map', color: 'text-cyan-light' },
        { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics', color: 'text-secondary-light' },
        { icon: Heart, label: 'Health', href: '/dashboard/health', color: 'text-accent-light' },
        { icon: MessageSquare, label: 'AI Assistant', href: '/dashboard/ai', color: 'text-primary-light' },
        { icon: Bell, label: 'Alerts', href: '/dashboard/alerts', color: 'text-warning' },
        { icon: Settings, label: 'Settings', href: '/dashboard/settings', color: 'text-foreground-secondary' },
    ]

    const handleLogout = async () => {
        await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'include',
        })
        logout()
        router.push('/auth/login')
        router.refresh()
    }

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -300 }}
                animate={{ x: sidebarOpen ? 0 : -300 }}
                className={`${sidebarOpen ? 'w-64' : 'w-20'
                    } border-r border-foreground-tertiary/10 glass fixed lg:relative h-screen flex flex-col transition-all duration-300 z-40`}
            >
                <div className="p-6 border-b border-foreground-tertiary/10 flex items-center justify-between">
                    {sidebarOpen && <span className="gradient-text font-bold text-lg">The Green Path</span>}
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-background-secondary transition ${item.color}`}
                        >
                            <item.icon className="w-5 h-5" />
                            {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="border-t border-foreground-tertiary/10 p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-glow to-secondary-glow" />
                    {sidebarOpen && (
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold truncate">{user?.name || 'User'}</div>
                            <div className="text-xs text-foreground-secondary truncate">{user?.email}</div>
                        </div>
                    )}
                    <button
                        className="p-2 hover:bg-background-secondary rounded-lg transition"
                        onClick={handleLogout}
                        aria-label="Sign out"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col lg:ml-0">
                {/* Top Bar */}
                <header className="border-b border-foreground-tertiary/10 glass sticky top-0 z-30 px-6 py-4 flex items-center justify-between">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
                        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                    <div className="flex-1 max-w-md">
                        <input
                            type="search"
                            placeholder="Search routes, locations..."
                            className="w-full px-4 py-2 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-background-secondary rounded-lg transition relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-glow to-secondary-glow cursor-pointer" />
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6">{children}</main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden fixed inset-0 bg-black/50 z-30"
                />
            )}
        </div>
    )
}
