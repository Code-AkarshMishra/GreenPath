'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Check, Eye, EyeOff, X, Zap } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import type { User } from '@/types'

interface AuthApiResponse {
  success: boolean
  error?: string
  user?: User
}

export default function SignupPageContent() {
  const router = useRouter()
  const setUser = useAppStore((state) => state.setUser)
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: formData.email,
          name: formData.name,
          password: formData.password,
        }),
      })
      const data = (await response.json()) as AuthApiResponse

      if (!response.ok || !data.success || !data.user) {
        throw new Error(data.error ?? 'Unable to create account.')
      }

      setUser(data.user)
      router.push('/dashboard')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.')
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const strength = passwordStrength(formData.password)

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
          <p className="text-foreground-secondary">Join millions breathing cleaner</p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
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
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-foreground-secondary"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {formData.password && (
              <div className="mt-2 space-y-2">
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full ${
                        i < strength ? 'bg-gradient-to-r from-primary-glow to-cyan-light' : 'bg-background-secondary'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs text-foreground-secondary">
                  {['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][strength]}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-foreground-tertiary/10 focus:border-primary-glow transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3 text-foreground-secondary"
                aria-label={showConfirm ? 'Hide password confirmation' : 'Show password confirmation'}
              >
                {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              {formData.confirmPassword && (
                <div className="absolute right-12 top-3">
                  {formData.password === formData.confirmPassword ? (
                    <Check className="w-5 h-5 text-success" />
                  ) : (
                    <X className="w-5 h-5 text-danger" />
                  )}
                </div>
              )}
            </div>
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 rounded mt-1"
              required
            />
            <span className="text-sm text-foreground-secondary">
              I agree to the{' '}
              <Link href="#" className="text-primary-light hover:text-primary-glow">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="#" className="text-primary-light hover:text-primary-glow">
                Privacy Policy
              </Link>
            </span>
          </label>

          <motion.button
            type="submit"
            disabled={loading || !agreedToTerms}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-glow to-cyan-light text-background font-semibold shadow-glow-blue hover:shadow-glow-lg transition disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-foreground-secondary">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-primary-light hover:text-primary-glow font-semibold">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
