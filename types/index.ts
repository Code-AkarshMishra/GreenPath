// User Types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string | null
  role: 'user' | 'admin' | 'enterprise'
  subscription: SubscriptionPlan
  preferences: UserPreferences
  createdAt: string
  updatedAt: string
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto'
  healthPriority: number // 0-100, higher = more health-focused
  preferredRouteType: 'fastest' | 'healthiest' | 'balanced'
  showAQI: boolean
  showTraffic: boolean
  enableNotifications: boolean
  aqi_sensitivity: 'low' | 'medium' | 'high'
  respiratory_condition?: string
}

// Route Types
export interface Route {
  id: string
  userId: string
  origin: GeoLocation
  destination: GeoLocation
  distance: number
  duration: number
  polyline: string
  healthScore: number
  aqi: number
  trafficLevel: 'low' | 'medium' | 'high'
  constructionZones: ConstructionZone[]
  industrialZones: IndustrialZone[]
  savedAt?: Date
  favorite: boolean
}

export interface GeoLocation {
  lat: number
  lng: number
  address: string
  placeId?: string
}

export interface ConstructionZone {
  id: string
  lat: number
  lng: number
  radius: number
  severity: 'low' | 'medium' | 'high'
  type: 'road_work' | 'building' | 'demolition'
  expectedCompletion?: Date
}

export interface IndustrialZone {
  id: string
  name: string
  lat: number
  lng: number
  radius: number
  industryType: string
  pollutionLevel: number
}

// AQI & Pollution Types
export interface AQIData {
  location: GeoLocation
  aqi: number
  pm25: number
  pm10: number
  o3: number
  no2: number
  so2: number
  co: number
  timestamp: Date
  source: string
}

export interface HealthScore {
  overall: number
  aqi: number
  traffic: number
  construction: number
  industrial: number
  temperature: number
  humidity: number
  explanation: string
  recommendations: string[]
}

// Route Comparison
export interface RouteComparison {
  routes: Route[]
  comparison: {
    fastest: Route
    healthiest: Route
    balanced: Route
  }
  metrics: {
    avgDistance: number
    avgDuration: number
    avgHealthScore: number
    avgAQI: number
  }
}

// Traffic Types
export interface TrafficData {
  location: GeoLocation
  level: 'low' | 'medium' | 'high' | 'severe'
  congestionLevel: number
  averageSpeed: number
  freeFlowSpeed: number
  timestamp: Date
}

// Health Related
export interface HealthMetrics {
  userId: string
  date: Date
  exposureLevel: number
  pollutantExposure: {
    pm25: number
    pm10: number
    o3: number
    no2: number
  }
  journeyCount: number
  totalDistance: number
  healthScore: number
}

// Subscription Types
export type SubscriptionPlan = 'free' | 'starter' | 'pro' | 'enterprise'

export interface SubscriptionDetails {
  plan: SubscriptionPlan
  status: 'active' | 'cancelled' | 'suspended'
  currentPeriodStart: Date
  currentPeriodEnd: Date
  nextBillingDate?: Date
  price: number
  features: string[]
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: Date
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Alerts & Notifications
export interface Alert {
  id: string
  userId: string
  type: 'health' | 'traffic' | 'construction' | 'pollution'
  title: string
  message: string
  location: GeoLocation
  severity: 'low' | 'medium' | 'high' | 'critical'
  read: boolean
  createdAt: Date
}

export interface Notification {
  id: string
  userId: string
  title: string
  body: string
  action?: string
  actionUrl?: string
  type: 'info' | 'warning' | 'error' | 'success'
  read: boolean
  createdAt: Date
}

// Map & GIS Types
export interface MapStyle {
  name: string
  url: string
  layers: MapLayer[]
}

export interface MapLayer {
  id: string
  name: string
  type: 'raster' | 'vector' | 'heatmap'
  visible: boolean
  opacity: number
  source: string
}

// Analytics
export interface Analytics {
  userId: string
  eventType: string
  eventData: Record<string, unknown>
  timestamp: Date
  metadata: Record<string, unknown>
}

// Weather Data
export interface WeatherData {
  location: GeoLocation
  temperature: number
  humidity: number
  windSpeed: number
  windDirection: string
  condition: string
  uvIndex: number
  visibility: number
  timestamp: Date
}

// Chat/AI Related
export interface ChatMessage {
  id: string
  userId: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  citations?: string[]
}

export interface RouteRecommendation {
  route: Route
  reason: string
  healthBenefit: number
  healthScore: HealthScore
  alternatives: Route[]
}

// Report Types
export interface TravelReport {
  id: string
  userId: string
  date: Date
  routes: Route[]
  totalDistance: number
  totalDuration: number
  averageHealthScore: number
  totalPollutantExposure: number
  recommendations: string[]
}
