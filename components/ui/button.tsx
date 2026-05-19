'use client'

import Link from 'next/link'
import { Slot } from '@radix-ui/react-slot'
import { motion } from 'framer-motion'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-primary-light via-primary to-cyan-light text-background shadow-glow-blue hover:shadow-glow-lg',
  secondary:
    'bg-background-secondary/80 text-foreground border border-primary-glow/20 hover:border-primary-glow/50 hover:bg-background-tertiary',
  ghost: 'text-foreground-secondary hover:text-foreground hover:bg-foreground/5',
  outline:
    'border border-primary-glow/35 bg-primary-glow/5 text-primary-light hover:bg-primary-glow/10 hover:border-primary-glow',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  asChild?: boolean
  href?: string
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function Button({
  asChild,
  className,
  children,
  href,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  if (href) {
    return (
      <motion.div whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    )
  }

  const Comp = asChild ? Slot : 'button'

  return (
    <motion.div whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
      <Comp className={classes} {...props}>
        {children}
      </Comp>
    </motion.div>
  )
}
