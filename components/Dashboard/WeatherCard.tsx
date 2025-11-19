'use client'

import { WeatherData } from '@/services/api/weatherApi'
import { MapPin, Wind, Droplets, Gauge, Thermometer } from 'lucide-react'

interface WeatherCardProps {
  weatherData: WeatherData | null
}

export default function WeatherCard({ weatherData }: WeatherCardProps) {
  if (!weatherData) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">No weather data available</p>
          <p className="text-gray-400 text-xs mt-2">Search for a location to see weather</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <MapPin className="h-4 w-4 text-primary-600 flex-shrink-0" />
            <h3 className="text-base font-semibold text-gray-900 leading-tight">
              {weatherData.name}
              {weatherData.sys?.country && `, ${weatherData.sys.country}`}
            </h3>
          </div>
          <p className="text-xs text-gray-500 ml-6">Current Weather Conditions</p>
        </div>
        {weatherData.weather[0] && (
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
            className="h-12 w-12 flex-shrink-0 ml-2"
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Thermometer className="h-4 w-4 text-blue-600" />
            <span className="text-xs text-gray-600">Temperature</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.round(weatherData.main.temp)}°C</p>
        </div>

        <div className="p-3 bg-green-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Wind className="h-4 w-4 text-green-600" />
            <span className="text-xs text-gray-600">Wind</span>
          </div>
          <p className="text-xl font-bold text-gray-900">
            {(weatherData.wind.speed * 3.6).toFixed(1)} km/h
          </p>
        </div>

        <div className="p-3 bg-purple-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Gauge className="h-4 w-4 text-purple-600" />
            <span className="text-xs text-gray-600">Pressure</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{weatherData.main.pressure} hPa</p>
        </div>

        <div className="p-3 bg-cyan-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Droplets className="h-4 w-4 text-cyan-600" />
            <span className="text-xs text-gray-600">Humidity</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{weatherData.main.humidity}%</p>
        </div>
      </div>

      {weatherData.weather[0] && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Conditions</p>
          <p className="text-lg font-semibold text-gray-900 capitalize">
            {weatherData.weather[0].main} - {weatherData.weather[0].description}
          </p>
        </div>
      )}
    </div>
  )
}

