'use client'

import { useEffect, useState } from 'react'
import { Cyclone, Prediction } from '@/types'
import { getActiveCyclones, getCyclonePredictions } from '@/services/api/cycloneApi'
import { predictCyclonePath, predictIntensity, assessImpact } from '@/services/predictionService'
import { TrendingUp, MapPin, AlertTriangle, BarChart3 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function PredictionsView() {
  const [cyclones, setCyclones] = useState<Cyclone[]>([])
  const [selectedCyclone, setSelectedCyclone] = useState<Cyclone | null>(null)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (selectedCyclone) {
      loadPrediction(selectedCyclone.id)
    }
  }, [selectedCyclone])

  const loadData = async () => {
    try {
      const data = await getActiveCyclones()
      setCyclones(data)
      if (data.length > 0) {
        setSelectedCyclone(data[0])
      }
    } catch (error) {
      console.error('Error loading cyclones:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadPrediction = async (cycloneId: string) => {
    try {
      const pred = await getCyclonePredictions(cycloneId)
      setPrediction(pred)
    } catch (error) {
      console.error('Error loading prediction:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const pathData = selectedCyclone && selectedCyclone.predictedPath
    ? selectedCyclone.predictedPath.map((point, idx) => ({
        time: `${idx * 6}h`,
        lat: point.lat,
        lng: point.lng,
      }))
    : []

  const intensityData = selectedCyclone
    ? Array.from({ length: 9 }, (_, i) => {
        const hours = i * 6
        const intensity = predictIntensity(selectedCyclone.windSpeed, selectedCyclone.pressure, hours)
        return {
          time: `${hours}h`,
          windSpeed: intensity.windSpeed,
          category: intensity.category,
        }
      })
    : []

  const impactData = prediction
    ? [
        { name: 'Wind Speed', value: prediction.impactAssessment.windSpeed, unit: 'km/h' },
        { name: 'Storm Surge', value: prediction.impactAssessment.stormSurge, unit: 'm' },
        { name: 'Rainfall', value: prediction.impactAssessment.rainfall, unit: 'mm' },
      ]
    : []

  return (
    <div className="space-y-6">
      {/* Cyclone Selector */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Cyclone</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cyclones.map((cyclone) => (
            <button
              key={cyclone.id}
              onClick={() => setSelectedCyclone(cyclone)}
              className={`p-4 rounded-lg border-2 text-left transition ${
                selectedCyclone?.id === cyclone.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="font-semibold text-gray-900">{cyclone.name}</div>
              <div className="text-sm text-gray-600">Category {cyclone.category}</div>
            </button>
          ))}
        </div>
      </div>

      {selectedCyclone && prediction && (
        <>
          {/* Prediction Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-2">
                <MapPin className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-gray-600">Predicted Landfall</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{prediction.predictedLandfall.location}</p>
              <p className="text-sm text-gray-500 mt-1">
                {new Date(prediction.predictedLandfall.time).toLocaleString()}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-2">
                <TrendingUp className="h-5 w-5 text-orange-600" />
                <span className="text-sm text-gray-600">Predicted Intensity</span>
              </div>
              <p className="text-xl font-bold text-gray-900">Category {prediction.predictedLandfall.intensity}</p>
              <p className="text-sm text-gray-500 mt-1">At landfall</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <span className="text-sm text-gray-600">Affected Population</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {(prediction.impactAssessment.affectedPopulation / 1000).toFixed(0)}K
              </p>
              <p className="text-sm text-gray-500 mt-1">Estimated</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-600">Confidence</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{(prediction.confidence * 100).toFixed(0)}%</p>
              <p className="text-sm text-gray-500 mt-1">Model confidence</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Predicted Path (48h)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pathData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis label={{ value: 'Latitude', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="lat" stroke="#3b82f6" name="Latitude" />
                  <Line type="monotone" dataKey="lng" stroke="#ef4444" name="Longitude" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Intensity Forecast</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={intensityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="windSpeed" stroke="#f59e0b" name="Wind Speed (km/h)" />
                  <Line type="monotone" dataKey="category" stroke="#ef4444" name="Category" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Impact Assessment */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Impact Assessment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {impactData.map((item) => (
                <div key={item.name} className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">{item.name}</div>
                  <div className="text-2xl font-bold text-gray-900 mt-1">
                    {item.value} <span className="text-sm font-normal">{item.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

