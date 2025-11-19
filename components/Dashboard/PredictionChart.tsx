'use client'

import { Cyclone } from '@/types'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface PredictionChartProps {
  cyclone: Cyclone
}

export default function PredictionChart({ cyclone }: PredictionChartProps) {
  // Generate prediction data for the next 48 hours
  const predictionData = []
  const now = new Date()
  
  for (let i = 0; i <= 48; i += 6) {
    const time = new Date(now.getTime() + i * 3600000)
    // Simulate wind speed prediction (slight variation)
    const predictedSpeed = cyclone.windSpeed * (1 + (Math.random() * 0.2 - 0.1))
    predictionData.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      hour: i,
      windSpeed: Math.round(predictedSpeed),
      pressure: Math.round(cyclone.pressure * (1 - (Math.random() * 0.1))),
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">
        {cyclone.name} - 48 Hour Forecast
      </h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={predictionData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12 }}
            interval={2}
          />
          <YAxis 
            label={{ value: 'Wind Speed (km/h)', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="windSpeed" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Wind Speed (km/h)"
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

