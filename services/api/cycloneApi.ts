import { Cyclone, Prediction } from '@/types'

// Mock API service - In production, replace with actual cyclone tracking API
// Options: NASA APIs, JTWC (Joint Typhoon Warning Center), or other public APIs

const MOCK_CYCLONES: Cyclone[] = [
  {
    id: '1',
    name: 'Cyclone Biparjoy',
    category: 3,
    latitude: 23.5,
    longitude: 68.0,
    windSpeed: 185,
    pressure: 950,
    status: 'active',
    lastUpdate: new Date().toISOString(),
    predictedPath: [
      { lat: 23.5, lng: 68.0, timestamp: new Date().toISOString() },
      { lat: 24.0, lng: 68.5, timestamp: new Date(Date.now() + 6 * 3600000).toISOString() },
      { lat: 24.5, lng: 69.0, timestamp: new Date(Date.now() + 12 * 3600000).toISOString() },
    ],
    affectedAreas: ['Gujarat', 'Rajasthan', 'Maharashtra'],
  },
  {
    id: '2',
    name: 'Cyclone Mocha',
    category: 4,
    latitude: 20.0,
    longitude: 92.0,
    windSpeed: 220,
    pressure: 930,
    status: 'active',
    lastUpdate: new Date().toISOString(),
    affectedAreas: ['West Bengal', 'Odisha', 'Bangladesh'],
  },
]

export const getActiveCyclones = async (): Promise<Cyclone[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return MOCK_CYCLONES
}

export const getCycloneById = async (id: string): Promise<Cyclone | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_CYCLONES.find((c) => c.id === id) || null
}

export const getCyclonePredictions = async (cycloneId: string): Promise<Prediction> => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  
  const cyclone = MOCK_CYCLONES.find((c) => c.id === cycloneId)
  if (!cyclone) {
    throw new Error('Cyclone not found')
  }

  return {
    cycloneId,
    predictedLandfall: {
      location: cyclone.affectedAreas?.[0] || 'Unknown',
      time: new Date(Date.now() + 48 * 3600000).toISOString(),
      intensity: cyclone.category,
    },
    impactAssessment: {
      windSpeed: cyclone.windSpeed * 1.1,
      stormSurge: 3.5,
      rainfall: 250,
      affectedPopulation: 500000,
    },
    confidence: 0.85,
    timestamp: new Date().toISOString(),
  }
}

// For production, integrate with real APIs:
// - NASA Worldview API for satellite imagery
// - JTWC data (if available)
// - Regional meteorological services APIs
// - OpenWeatherMap severe weather alerts

