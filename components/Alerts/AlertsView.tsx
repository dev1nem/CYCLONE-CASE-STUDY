'use client'

import { useEffect, useState } from 'react'
import { Alert } from '@/types'
import { getActiveCyclones } from '@/services/api/cycloneApi'
import AlertCard from '@/components/Dashboard/AlertCard'
import { Bell, Filter } from 'lucide-react'

export default function AlertsView() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAlerts()
    const interval = setInterval(loadAlerts, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadAlerts = async () => {
    try {
      const cyclones = await getActiveCyclones()
      const mockAlerts: Alert[] = cyclones.flatMap((cyclone) => [
        {
          id: `alert-${cyclone.id}`,
          type: cyclone.category >= 3 ? 'warning' : 'watch',
          severity: cyclone.category >= 4 ? 'critical' : cyclone.category >= 2 ? 'high' : 'medium',
          title: `${cyclone.name} - ${cyclone.category > 0 ? `Category ${cyclone.category}` : 'Tropical Storm'}`,
          message: `Cyclone ${cyclone.name} is currently active with wind speeds of ${cyclone.windSpeed} km/h. Residents in affected areas should prepare for potential impact.`,
          area: cyclone.affectedAreas?.join(', ') || 'Unknown',
          timestamp: cyclone.lastUpdate,
          expiresAt: new Date(Date.now() + 24 * 3600000).toISOString(),
        },
        ...(cyclone.affectedAreas || []).map((area, idx) => ({
          id: `area-alert-${cyclone.id}-${idx}`,
          type: 'advisory' as const,
          severity: (cyclone.category >= 3 ? 'high' : 'medium') as 'high' | 'medium',
          title: `Area Advisory: ${area}`,
          message: `Area ${area} is under ${cyclone.category >= 3 ? 'high' : 'moderate'} risk from ${cyclone.name}. Monitor updates and prepare evacuation plans.`,
          area,
          timestamp: cyclone.lastUpdate,
          expiresAt: new Date(Date.now() + 48 * 3600000).toISOString(),
        })),
      ])
      setAlerts(mockAlerts)
    } catch (error) {
      console.error('Error loading alerts:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.severity === filter)

  const criticalCount = alerts.filter(a => a.severity === 'critical').length
  const highCount = alerts.filter(a => a.severity === 'high').length
  const mediumCount = alerts.filter(a => a.severity === 'medium').length

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3">
            <Bell className="h-8 w-8 text-red-600" />
            <div>
              <p className="text-sm text-gray-600">Total Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{alerts.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
              {criticalCount}
            </div>
            <div>
              <p className="text-sm text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-red-600">{criticalCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
              {highCount}
            </div>
            <div>
              <p className="text-sm text-gray-600">High</p>
              <p className="text-2xl font-bold text-orange-600">{highCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
              {mediumCount}
            </div>
            <div>
              <p className="text-sm text-gray-600">Medium</p>
              <p className="text-2xl font-bold text-yellow-600">{mediumCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-gray-500" />
          <div className="flex space-x-2">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === f
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 border border-gray-200 text-center">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No alerts found for the selected filter</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))
        )}
      </div>
    </div>
  )
}

