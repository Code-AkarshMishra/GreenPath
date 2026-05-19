'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, Sprout, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '#features', label: 'Features', id: 'features' },
  { href: '#demo', label: 'Demo', id: 'demo' },
  { href: '#how-it-works', label: 'Workflow', id: 'how-it-works' },
  { href: '#pricing', label: 'Pricing', id: 'pricing' },
]

export function LandingNavbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)

      const current = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean)
        .findLast((section) => section && section.getBoundingClientRect().top <= 120)

      setActiveSection(current?.id ?? 'hero')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition duration-300',
        scrolled
          ? 'border-primary-glow/15 bg-background/86 shadow-glow-sm backdrop-blur-xl'
          : 'border-transparent bg-background/35 backdrop-blur-md'
      )}
    >
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#hero" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-glow/12 text-primary-light eco-glow">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            The <span className="gradient-text">Green Path</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium transition',
                activeSection === item.id
                  ? 'bg-primary-glow/10 text-primary-light'
                  : 'text-foreground-secondary hover:bg-foreground/5 hover:text-foreground'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="/auth/login" variant="ghost" size="sm">
            Login
          </Button>
          <Button href="/auth/signup" size="sm">
            Start Free
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-primary-glow/20 bg-background-secondary/70 text-foreground md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-primary-glow/10 bg-background/96 px-4 py-4 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={cn(
                  'rounded-lg px-3 py-3 text-sm font-medium transition',
                  activeSection === item.id
                    ? 'bg-primary-glow/10 text-primary-light'
                    : 'text-foreground-secondary hover:bg-foreground/5 hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Button href="/auth/login" variant="outline" size="sm">
                Login
              </Button>
              <Button href="/auth/signup" size="sm">
                Start Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
