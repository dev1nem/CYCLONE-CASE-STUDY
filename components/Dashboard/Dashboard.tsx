'use client'

import { useEffect, useState } from 'react'
import { Cyclone, Alert } from '@/types'
import { getActiveCyclones } from '@/services/api/cycloneApi'
import { getWeatherByCity, WeatherData } from '@/services/api/weatherApi'
import CycloneCard from './CycloneCard'
import AlertCard from './AlertCard'
import StatsCard from './StatsCard'
import PredictionChart from './PredictionChart'
import WeatherSearch from './WeatherSearch'
import WeatherCard from './WeatherCard'
import { AlertTriangle, Wind, MapPin, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const [cyclones, setCyclones] = useState<Cyclone[]>([])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
    loadDefaultWeather()
    const interval = setInterval(loadData, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const loadDefaultWeather = async () => {
    try {
      // Load default weather for Mumbai
      const data = await getWeatherByCity('Mumbai', 'Maharashtra', 'IN')
      setWeatherData(data)
    } catch (error) {
      console.error('Error loading default weather:', error)
      // Don't show error toast for default location, just log it
    }
  }

  const loadData = async () => {
    try {
      const activeCyclones = await getActiveCyclones()
      setCyclones(activeCyclones)
      
      // Generate mock alerts based on cyclones
      const mockAlerts: Alert[] = activeCyclones.map((cyclone) => ({
        id: `alert-${cyclone.id}`,
        type: cyclone.category >= 3 ? 'warning' : 'watch',
        severity: cyclone.category >= 4 ? 'critical' : cyclone.category >= 2 ? 'high' : 'medium',
        title: `${cyclone.name} - ${cyclone.category > 0 ? `Category ${cyclone.category}` : 'Tropical Storm'}`,
        message: `Cyclone ${cyclone.name} is currently active with wind speeds of ${cyclone.windSpeed} km/h.`,
        area: cyclone.affectedAreas?.join(', ') || 'Unknown',
        timestamp: cyclone.lastUpdate,
        expiresAt: new Date(Date.now() + 24 * 3600000).toISOString(),
      }))
      setAlerts(mockAlerts)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalAffected = cyclones.reduce((sum, c) => sum + (c.affectedAreas?.length || 0), 0)
  const avgWindSpeed = cyclones.length > 0
    ? Math.round(cyclones.reduce((sum, c) => sum + c.windSpeed, 0) / cyclones.length)
    : 0

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Real-time cyclone monitoring and disaster management</p>
      </div>

      {/* Weather Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <WeatherSearch onWeatherUpdate={setWeatherData} />
        </div>
        <div className="lg:col-span-1">
          <WeatherCard weatherData={weatherData} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Active Cyclones"
          value={cyclones.length.toString()}
          icon={AlertTriangle}
          color="red"
          change="+2 from last week"
        />
        <StatsCard
          title="Total Affected Areas"
          value={totalAffected.toString()}
          icon={MapPin}
          color="orange"
          change="3 regions"
        />
        <StatsCard
          title="Avg Wind Speed"
          value={weatherData ? `${(weatherData.wind.speed * 3.6).toFixed(1)} km/h` : `${avgWindSpeed} km/h`}
          icon={Wind}
          color="blue"
          change={weatherData ? `Current: ${weatherData.name}` : "Increasing"}
        />
        <StatsCard
          title="Active Alerts"
          value={alerts.length.toString()}
          icon={TrendingUp}
          color="purple"
          change={`${alerts.filter(a => a.severity === 'critical').length} critical`}
        />
      </div>

      {/* Active Cyclones */}
      {/* <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Active Cyclones</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cyclones.map((cyclone) => (
            <CycloneCard key={cyclone.id} cyclone={cyclone} />
          ))}
        </div>
      </div> */}

      {/* Recent Alerts */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {alerts.slice(0, 3).map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      </div>

      {/* Prediction Chart */}
      {cyclones.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Intensity Predictions</h3>
          <PredictionChart cyclone={cyclones[0]} />
        </div>
      )}
    </div>
  )
}

