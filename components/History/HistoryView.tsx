'use client'

import { HistoricalData } from '@/types'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, AlertTriangle, DollarSign, Users } from 'lucide-react'

const historicalData: HistoricalData[] = [
  { year: 2018, cyclones: 12, totalDamage: 15000000000, fatalities: 450, affectedPopulation: 2500000 },
  { year: 2019, cyclones: 15, totalDamage: 18000000000, fatalities: 520, affectedPopulation: 3200000 },
  { year: 2020, cyclones: 18, totalDamage: 22000000000, fatalities: 680, affectedPopulation: 4100000 },
  { year: 2021, cyclones: 14, totalDamage: 19000000000, fatalities: 550, affectedPopulation: 2800000 },
  { year: 2022, cyclones: 16, totalDamage: 21000000000, fatalities: 620, affectedPopulation: 3600000 },
  { year: 2023, cyclones: 20, totalDamage: 25000000000, fatalities: 750, affectedPopulation: 4800000 },
]

export default function HistoryView() {
  const totalCyclones = historicalData.reduce((sum, d) => sum + d.cyclones, 0)
  const totalDamage = historicalData.reduce((sum, d) => sum + d.totalDamage, 0)
  const totalFatalities = historicalData.reduce((sum, d) => sum + d.fatalities, 0)
  const totalAffected = historicalData.reduce((sum, d) => sum + d.affectedPopulation, 0)

  const chartData = historicalData.map(d => ({
    year: d.year,
    cyclones: d.cyclones,
    damage: d.totalDamage / 1000000000, // Convert to billions
    fatalities: d.fatalities,
    affected: d.affectedPopulation / 1000000, // Convert to millions
  }))

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Total Cyclones</p>
              <p className="text-3xl font-bold text-gray-900">{totalCyclones}</p>
              <p className="text-xs text-gray-500">2018-2023</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Total Damage</p>
              <p className="text-3xl font-bold text-gray-900">
                ${(totalDamage / 1000000000).toFixed(1)}B
              </p>
              <p className="text-xs text-gray-500">2018-2023</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <Users className="h-8 w-8 text-red-600" />
            <div>
              <p className="text-sm text-gray-600">Total Fatalities</p>
              <p className="text-3xl font-bold text-gray-900">{totalFatalities.toLocaleString()}</p>
              <p className="text-xs text-gray-500">2018-2023</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Affected Population</p>
              <p className="text-3xl font-bold text-gray-900">
                {(totalAffected / 1000000).toFixed(1)}M
              </p>
              <p className="text-xs text-gray-500">2018-2023</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cyclones by Year</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cyclones" fill="#3b82f6" name="Number of Cyclones" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Damage Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis label={{ value: 'Damage (Billions USD)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="damage" stroke="#10b981" strokeWidth={2} name="Damage (Billions USD)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fatalities Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="fatalities" stroke="#ef4444" strokeWidth={2} name="Fatalities" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Affected Population</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis label={{ value: 'Population (Millions)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="affected" fill="#8b5cf6" name="Affected Population (Millions)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Historical Data Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cyclones</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Damage (USD)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fatalities</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Affected Population</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {historicalData.map((data) => (
                <tr key={data.year} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{data.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{data.cyclones}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    ${(data.totalDamage / 1000000000).toFixed(2)}B
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{data.fatalities.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {(data.affectedPopulation / 1000000).toFixed(2)}M
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

