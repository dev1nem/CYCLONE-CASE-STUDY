import { Cyclone, Prediction, Coordinate } from '@/types'

/**
 * Simple prediction model based on historical patterns
 * For production, integrate with ML models or use pre-trained models
 * Options:
 * - TensorFlow.js for client-side predictions
 * - Python ML model served via API (Flask/FastAPI)
 * - Pre-trained models from research institutions
 */

interface PredictionInput {
  currentPosition: Coordinate
  windSpeed: number
  pressure: number
  category: number
  historicalPath: Coordinate[]
}

export const predictCyclonePath = (
  input: PredictionInput,
  hours: number = 48
): Coordinate[] => {
  const { currentPosition, windSpeed, historicalPath } = input
  const predictions: Coordinate[] = []
  
  // Simple linear extrapolation based on recent movement
  let lastLat = currentPosition.lat
  let lastLng = currentPosition.lng
  
  // Calculate average movement from historical path
  let avgLatDelta = 0
  let avgLngDelta = 0
  
  if (historicalPath.length >= 2) {
    const recent = historicalPath.slice(-3)
    for (let i = 1; i < recent.length; i++) {
      avgLatDelta += recent[i].lat - recent[i - 1].lat
      avgLngDelta += recent[i].lng - recent[i - 1].lng
    }
    avgLatDelta /= recent.length - 1
    avgLngDelta /= recent.length - 1
  } else {
    // Default movement pattern (northwest for Northern Hemisphere)
    avgLatDelta = 0.1
    avgLngDelta = -0.1
  }
  
  // Generate predictions for next N hours (6-hour intervals)
  for (let h = 6; h <= hours; h += 6) {
    const timeFactor = h / 24 // Decay factor over time
    lastLat += avgLatDelta * (1 - timeFactor * 0.1)
    lastLng += avgLngDelta * (1 - timeFactor * 0.1)
    
    predictions.push({
      lat: lastLat,
      lng: lastLng,
      timestamp: new Date(Date.now() + h * 3600000).toISOString(),
    })
  }
  
  return predictions
}

export const predictIntensity = (
  currentWindSpeed: number,
  currentPressure: number,
  hours: number
): { windSpeed: number; pressure: number; category: number } => {
  // Simple intensity prediction
  // In production, use ML models trained on historical data
  
  const intensityChange = Math.random() * 0.2 - 0.1 // ±10% variation
  const predictedWindSpeed = currentWindSpeed * (1 + intensityChange)
  const predictedPressure = currentPressure * (1 - intensityChange * 0.5)
  
  // Determine category based on wind speed (Saffir-Simpson scale)
  let category = 0
  if (predictedWindSpeed >= 252) category = 5
  else if (predictedWindSpeed >= 209) category = 4
  else if (predictedWindSpeed >= 178) category = 3
  else if (predictedWindSpeed >= 154) category = 2
  else if (predictedWindSpeed >= 119) category = 1
  
  return {
    windSpeed: Math.round(predictedWindSpeed),
    pressure: Math.round(predictedPressure),
    category,
  }
}

export const assessImpact = (
  cyclone: Cyclone,
  targetLocation: { lat: number; lng: number }
): {
  distance: number
  estimatedWindSpeed: number
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  estimatedDamage: string
} => {
  // Calculate distance from cyclone center
  const distance = calculateDistance(
    cyclone.latitude,
    cyclone.longitude,
    targetLocation.lat,
    targetLocation.lng
  )
  
  // Estimate wind speed at location (decreases with distance)
  const estimatedWindSpeed = cyclone.windSpeed * Math.exp(-distance / 500)
  
  let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low'
  let estimatedDamage = 'Minimal'
  
  if (distance < 100) {
    riskLevel = 'critical'
    estimatedDamage = 'Severe - Complete evacuation recommended'
  } else if (distance < 200) {
    riskLevel = 'high'
    estimatedDamage = 'Significant - Prepare for major impact'
  } else if (distance < 400) {
    riskLevel = 'medium'
    estimatedDamage = 'Moderate - Take precautions'
  }
  
  return {
    distance: Math.round(distance),
    estimatedWindSpeed: Math.round(estimatedWindSpeed),
    riskLevel,
    estimatedDamage,
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

