// String utilities
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ')
}

// Format number with commas
export const formatNumber = (num: number, decimals = 0): string => {
  return num.toLocaleString('en-US', { maximumFractionDigits: decimals })
}

// Format distance
export const formatDistance = (meters: number): string => {
  if (meters < 1000) return `${Math.round(meters)} m`
  return `${(meters / 1000).toFixed(1)} km`
}

// Format duration
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (hours > 0) return `${hours}h ${minutes}m`
  if (minutes > 0) return `${minutes}m`
  return `${seconds}s`
}

// Calculate health score
export const calculateHealthScore = (
  trafficWeight: number = 0,
  aqiWeight: number = 0,
  constructionWeight: number = 0,
  industrialWeight: number = 0
): number => {
  const totalWeight = trafficWeight * 0.5 + aqiWeight * 0.3 + constructionWeight * 0.15 + industrialWeight * 0.05
  return Math.min(100, Math.max(0, totalWeight))
}

// Get health score color
export const getHealthScoreColor = (score: number): string => {
  if (score >= 80) return 'bg-success text-white'
  if (score >= 60) return 'bg-warning text-white'
  if (score >= 40) return 'bg-danger text-white'
  return 'bg-red-600 text-white'
}

// Get AQI color
export const getAQIColor = (aqi: number): { bg: string; text: string; icon: string } => {
  if (aqi <= 50) return { bg: 'bg-success', text: 'text-success', icon: '😊' }
  if (aqi <= 100) return { bg: 'bg-yellow-500', text: 'text-yellow-500', icon: '😐' }
  if (aqi <= 150) return { bg: 'bg-orange-500', text: 'text-orange-500', icon: '😷' }
  if (aqi <= 200) return { bg: 'bg-danger', text: 'text-danger', icon: '😠' }
  return { bg: 'bg-red-900', text: 'text-red-600', icon: '🤢' }
}

// Get AQI label
export const getAQILabel = (aqi: number): string => {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups'
  if (aqi <= 200) return 'Unhealthy'
  if (aqi <= 300) return 'Very Unhealthy'
  return 'Hazardous'
}

// Traffic level to color
export const getTrafficColor = (level: string): string => {
  switch (level) {
    case 'low': return 'text-success'
    case 'medium': return 'text-warning'
    case 'high': return 'text-orange-500'
    default: return 'text-danger'
  }
}

// Convert degrees to cardinal direction
export const degreesToDirection = (deg: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round((deg % 360) / 22.5)
  return directions[index % 16]
}

// Validate email
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Generate route ID
export const generateRouteId = (): string => {
  return `route_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Calculate distance between two points (Haversine formula)
export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371 // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c * 1000 // Return in meters
}

type AnyFunction = (...args: never[]) => unknown

// Debounce function
export function debounce<T extends AnyFunction>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout | null = null

  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }) as T
}

// Throttle function
export function throttle<T extends AnyFunction>(func: T, limit: number): T {
  let inThrottle: boolean

  return ((...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }) as T
}

// Format date
export const formatDate = (date: Date | string, format: string = 'MMM DD, YYYY'): string => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthName = months[d.getMonth()]

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('MMM', monthName)
    .replace('HH', hours)
    .replace('mm', minutes)
}

// Get relative time
export const getRelativeTime = (date: Date | string): string => {
  const now = new Date()
  const then = new Date(date)
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000)

  let interval = seconds / 31536000
  if (interval > 1) return Math.floor(interval) + ' years ago'

  interval = seconds / 2592000
  if (interval > 1) return Math.floor(interval) + ' months ago'

  interval = seconds / 86400
  if (interval > 1) return Math.floor(interval) + ' days ago'

  interval = seconds / 3600
  if (interval > 1) return Math.floor(interval) + ' hours ago'

  interval = seconds / 60
  if (interval > 1) return Math.floor(interval) + ' minutes ago'

  return 'just now'
}

// Local storage utilities
export const storage = {
  get: <T = unknown>(key: string): T | null => {
    try {
      const item = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
      return item ? (JSON.parse(item) as T) : null
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return null
    }
  },
  set: (key: string, value: unknown) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(value))
      }
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error)
    }
  },
  remove: (key: string) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key)
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  },
}

// Session storage utilities
export const sessionStore = {
  get: <T = unknown>(key: string): T | null => {
    try {
      const item = typeof window !== 'undefined' ? window.sessionStorage.getItem(key) : null
      return item ? (JSON.parse(item) as T) : null
    } catch (error) {
      console.error(`Error reading sessionStorage key "${key}":`, error)
      return null
    }
  },
  set: (key: string, value: unknown) => {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(key, JSON.stringify(value))
      }
    } catch (error) {
      console.error(`Error writing sessionStorage key "${key}":`, error)
    }
  },
  remove: (key: string) => {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(key)
      }
    } catch (error) {
      console.error(`Error removing sessionStorage key "${key}":`, error)
    }
  },
}
