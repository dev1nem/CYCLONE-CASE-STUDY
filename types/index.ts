export interface Cyclone {
  id: string
  name: string
  category: number
  latitude: number
  longitude: number
  windSpeed: number
  pressure: number
  status: 'active' | 'dissipated' | 'warning'
  lastUpdate: string
  predictedPath?: Coordinate[]
  affectedAreas?: string[]
}

export interface Coordinate {
  lat: number
  lng: number
  timestamp: string
}

export interface Prediction {
  cycloneId: string
  predictedLandfall: {
    location: string
    time: string
    intensity: number
  }
  impactAssessment: {
    windSpeed: number
    stormSurge: number
    rainfall: number
    affectedPopulation: number
  }
  confidence: number
  timestamp: string
}

export interface Alert {
  id: string
  type: 'warning' | 'watch' | 'advisory'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  area: string
  timestamp: string
  expiresAt: string
}

export interface Resource {
  id: string
  name: string
  type: 'shelter' | 'medical' | 'food' | 'equipment' | 'personnel'
  location: {
    lat: number
    lng: number
    address: string
  }
  capacity: number
  available: number
  status: 'available' | 'in-use' | 'depleted'
}

export interface EvacuationPlan {
  id: string
  cycloneId: string
  area: string
  evacuationZones: EvacuationZone[]
  shelters: string[]
  routes: EvacuationRoute[]
  estimatedTime: number
  status: 'draft' | 'active' | 'completed'
}

export interface EvacuationZone {
  id: string
  name: string
  coordinates: Coordinate[]
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  population: number
}

export interface EvacuationRoute {
  id: string
  from: string
  to: string
  distance: number
  estimatedTime: number
  status: 'open' | 'closed' | 'congested'
}

export interface HistoricalData {
  year: number
  cyclones: number
  totalDamage: number
  fatalities: number
  affectedPopulation: number
}

