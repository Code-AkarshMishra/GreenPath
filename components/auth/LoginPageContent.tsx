'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import type { User } from '@/types'

interface AuthApiResponse {
  success: boolean
  error?: string
  user?: User
}

export default function LoginPageContent() {
  const router = useRouter()
  const setUser = useAppStore((state) => state.setUser)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })
      const data = (await response.json()) as AuthApiResponse

      if (!response.ok || !data.success || !data.user) {
        throw new Error(data.error ?? 'Unable to sign in.')
      }

      setUser(data.user)
      const nextUrl = new URLSearchParams(window.location.search).get('next')
      router.push(nextUrl?.startsWith('/dashboard') ? nextUrl : '/dashboard')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="fixed inset-0 -z-10 aurora-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary to-background opacity-40" />
      </div>

      <motion.div
        className="w-full max-w-md glass rounded-2xl p-8 border border-primary-glow/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary-glow" />
            <span className="text-2xl font-bold gradient-text">The Green Path</span>
          </div>
          <p className="text-foreground-secondary">Navigate smarter, breathe cleaner</p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-foreground-secondary hover:text-foreground"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-glow to-cyan-light text-background font-semibold shadow-glow-blue hover:shadow-glow-lg transition disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-foreground-secondary">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-primary-light hover:text-primary-glow font-semibold">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
