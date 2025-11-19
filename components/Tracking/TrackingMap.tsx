'use client'

import { useEffect, useState } from 'react'
import { Cyclone } from '@/types'
import { getActiveCyclones } from '@/services/api/cycloneApi'
import { MapPin, Wind, Gauge } from 'lucide-react'

export default function TrackingMap() {
  const [cyclones, setCyclones] = useState<Cyclone[]>([])
  const [selectedCyclone, setSelectedCyclone] = useState<Cyclone | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCyclones()
    const interval = setInterval(loadCyclones, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadCyclones = async () => {
    try {
      const data = await getActiveCyclones()
      setCyclones(data)
    } catch (error) {
      console.error('Error loading cyclones:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-white rounded-lg shadow">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 h-[600px] relative overflow-hidden">
          {/* Simple map visualization */}
          <div className="relative w-full h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
            
            {cyclones.map((cyclone) => {
              // Convert lat/lng to approximate pixel positions (simplified)
              const x = ((cyclone.longitude + 180) / 360) * 100
              const y = ((90 - cyclone.latitude) / 180) * 100
              
              return (
                <div
                  key={cyclone.id}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onClick={() => setSelectedCyclone(cyclone)}
                >
                  <div className={`relative ${
                    cyclone.category >= 4 ? 'text-red-600' :
                    cyclone.category >= 3 ? 'text-orange-600' :
                    cyclone.category >= 2 ? 'text-yellow-600' :
                    'text-blue-600'
                  }`}>
                    <MapPin className="h-8 w-8 fill-current animate-pulse" />
                    <div className="absolute -top-2 -right-2 bg-white rounded-full px-2 py-1 text-xs font-bold shadow">
                      {cyclone.category}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          
          <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
            <p className="text-xs text-gray-600">Map shows approximate cyclone positions</p>
            <p className="text-xs text-gray-500 mt-1">For production: Integrate with Leaflet/Mapbox/Google Maps</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Cyclones</h3>
          <div className="space-y-3">
            {cyclones.map((cyclone) => (
              <div
                key={cyclone.id}
                onClick={() => setSelectedCyclone(cyclone)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedCyclone?.id === cyclone.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{cyclone.name}</h4>
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-bold">
                    Cat {cyclone.category}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Wind className="h-4 w-4" />
                    <span>{cyclone.windSpeed} km/h</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-4 w-4" />
                    <span>{cyclone.pressure} hPa</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedCyclone && (
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500">Location:</span>
                <p className="font-medium">
                  {selectedCyclone.latitude.toFixed(2)}°N, {selectedCyclone.longitude.toFixed(2)}°E
                </p>
              </div>
              <div>
                <span className="text-gray-500">Status:</span>
                <p className="font-medium capitalize">{selectedCyclone.status}</p>
              </div>
              {selectedCyclone.affectedAreas && (
                <div>
                  <span className="text-gray-500">Affected Areas:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedCyclone.affectedAreas.map((area, idx) => (
                      <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

