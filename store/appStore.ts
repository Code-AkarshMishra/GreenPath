import { create } from 'zustand'
import { User, Route, MapLayer, Alert, RouteComparison } from '@/types'

interface AppState {
  // User
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User | null) => void
  logout: () => void

  // Routes
  selectedRoute: Route | null
  savedRoutes: Route[]
  setSelectedRoute: (route: Route | null) => void
  addSavedRoute: (route: Route) => void
  removeSavedRoute: (routeId: string) => void
  setSavedRoutes: (routes: Route[]) => void

  // Comparison
  routeComparison: RouteComparison | null
  setRouteComparison: (comparison: RouteComparison | null) => void

  // Map
  mapLayers: MapLayer[]
  toggleMapLayer: (layerId: string) => void
  setMapLayers: (layers: MapLayer[]) => void

  // Alerts
  alerts: Alert[]
  addAlert: (alert: Alert) => void
  removeAlert: (alertId: string) => void
  clearAlerts: () => void

  // UI State
  sidebarOpen: boolean
  toggleSidebar: () => void
  darkMode: boolean
  toggleDarkMode: () => void

  // Loading
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  // User
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),

  // Routes
  selectedRoute: null,
  savedRoutes: [],
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  addSavedRoute: (route) =>
    set((state) => ({
      savedRoutes: [...state.savedRoutes, route],
    })),
  removeSavedRoute: (routeId) =>
    set((state) => ({
      savedRoutes: state.savedRoutes.filter((r) => r.id !== routeId),
    })),
  setSavedRoutes: (routes) => set({ savedRoutes: routes }),

  // Comparison
  routeComparison: null,
  setRouteComparison: (comparison) => set({ routeComparison: comparison }),

  // Map
  mapLayers: [],
  toggleMapLayer: (layerId) =>
    set((state) => ({
      mapLayers: state.mapLayers.map((layer) =>
        layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
      ),
    })),
  setMapLayers: (layers) => set({ mapLayers: layers }),

  // Alerts
  alerts: [],
  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
    })),
  removeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== alertId),
    })),
  clearAlerts: () => set({ alerts: [] }),

  // UI State
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  darkMode: true,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

  // Loading
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}))
