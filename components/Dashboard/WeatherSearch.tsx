'use client'

import { useState } from 'react'
import { Search, MapPin, Wind, Droplets, Gauge, Thermometer } from 'lucide-react'
import { getWeatherByCity, WeatherData } from '@/services/api/weatherApi'
import toast from 'react-hot-toast'

interface WeatherSearchProps {
  onWeatherUpdate?: (data: WeatherData) => void
}

export default function WeatherSearch({ onWeatherUpdate }: WeatherSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      toast.error('Please enter a city name')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Try to parse city, state format
      const parts = searchQuery.split(',').map(s => s.trim())
      let city = parts[0]
      let state = parts[1]
      let country = parts[2] || 'IN' // Default to India

      const data = await getWeatherByCity(city, state, country)
      setWeatherData(data)
      if (onWeatherUpdate) {
        onWeatherUpdate(data)
      }
      toast.success(`Weather data loaded for ${data.name}`)
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to fetch weather data'
      setError(errorMessage)
      toast.error(errorMessage)
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Weather by Location</h3>
      
      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter city (e.g., Mumbai) or city, state (e.g., Mumbai, Maharashtra)"
              className="w-full text-black pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Search'}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Format: City or City, State (e.g., "Delhi" or "Mumbai, Maharashtra")
        </p>
      </form>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {weatherData && (
        <div className="border-t border-gray-200 pt-4 mt-4">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="h-5 w-5 text-primary-600" />
            <h4 className="text-lg font-semibold text-gray-900">
              {weatherData.name}
              {weatherData.sys?.country && `, ${weatherData.sys.country}`}
            </h4>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Thermometer className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Temperature</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{Math.round(weatherData.main.temp)}°C</p>
              <p className="text-xs text-gray-500">
                Feels like {Math.round(weatherData.main.feels_like)}°C
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Wind className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">Wind Speed</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {(weatherData.wind.speed * 3.6).toFixed(1)} km/h
              </p>
              <p className="text-xs text-gray-500">
                Direction: {weatherData.wind.deg}°
              </p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Gauge className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-600">Pressure</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{weatherData.main.pressure} hPa</p>
              <p className="text-xs text-gray-500">
                Humidity: {weatherData.main.humidity}%
              </p>
            </div>

            <div className="p-4 bg-cyan-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Droplets className="h-5 w-5 text-cyan-600" />
                <span className="text-sm text-gray-600">Conditions</span>
              </div>
              <p className="text-lg font-semibold text-gray-900 capitalize">
                {weatherData.weather[0]?.description || 'N/A'}
              </p>
              <p className="text-xs text-gray-500">
                {weatherData.main.temp_min}°C / {weatherData.main.temp_max}°C
              </p>
            </div>
          </div>

          {weatherData.weather[0] && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <img
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                  alt={weatherData.weather[0].description}
                  className="h-16 w-16"
                />
                <div>
                  <p className="text-sm text-gray-600">Current Conditions</p>
                  <p className="text-lg font-semibold text-gray-900 capitalize">
                    {weatherData.weather[0].main} - {weatherData.weather[0].description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

