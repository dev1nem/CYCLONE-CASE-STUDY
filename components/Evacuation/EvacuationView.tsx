'use client'

import { useState } from 'react'
import { EvacuationPlan, EvacuationZone } from '@/types'
import { MapPin, Users, Route, Clock } from 'lucide-react'

const mockEvacuationPlans: EvacuationPlan[] = [
  {
    id: '1',
    cycloneId: '1',
    area: 'Gujarat Coast',
    evacuationZones: [
      {
        id: 'zone-1',
        name: 'Zone A - High Risk',
        coordinates: [
          { lat: 23.0, lng: 68.0, timestamp: new Date().toISOString() },
          { lat: 23.5, lng: 68.0, timestamp: new Date().toISOString() },
          { lat: 23.5, lng: 68.5, timestamp: new Date().toISOString() },
          { lat: 23.0, lng: 68.5, timestamp: new Date().toISOString() },
        ],
        riskLevel: 'critical',
        population: 50000,
      },
      {
        id: 'zone-2',
        name: 'Zone B - Medium Risk',
        coordinates: [
          { lat: 22.5, lng: 67.5, timestamp: new Date().toISOString() },
          { lat: 23.0, lng: 67.5, timestamp: new Date().toISOString() },
          { lat: 23.0, lng: 68.0, timestamp: new Date().toISOString() },
          { lat: 22.5, lng: 68.0, timestamp: new Date().toISOString() },
        ],
        riskLevel: 'high',
        population: 75000,
      },
    ],
    shelters: ['Emergency Shelter - Ahmedabad', 'Emergency Shelter - Surat'],
    routes: [
      {
        id: 'route-1',
        from: 'Zone A',
        to: 'Emergency Shelter - Ahmedabad',
        distance: 150,
        estimatedTime: 180,
        status: 'open',
      },
      {
        id: 'route-2',
        from: 'Zone B',
        to: 'Emergency Shelter - Surat',
        distance: 120,
        estimatedTime: 150,
        status: 'open',
      },
    ],
    estimatedTime: 4,
    status: 'active',
  },
]

const riskColors = {
  low: 'bg-green-100 text-green-800 border-green-300',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  high: 'bg-orange-100 text-orange-800 border-orange-300',
  critical: 'bg-red-100 text-red-800 border-red-300',
}

export default function EvacuationView() {
  const [plans] = useState<EvacuationPlan[]>(mockEvacuationPlans)
  const [selectedPlan, setSelectedPlan] = useState<EvacuationPlan | null>(plans[0] || null)

  const totalPopulation = plans.reduce((sum, plan) => 
    sum + plan.evacuationZones.reduce((s, zone) => s + zone.population, 0), 0
  )

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Active Plans</p>
          <p className="text-3xl font-bold text-gray-900">{plans.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Total Zones</p>
          <p className="text-3xl font-bold text-blue-600">
            {plans.reduce((sum, p) => sum + p.evacuationZones.length, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Affected Population</p>
          <p className="text-3xl font-bold text-orange-600">{totalPopulation.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Evacuation Routes</p>
          <p className="text-3xl font-bold text-purple-600">
            {plans.reduce((sum, p) => sum + p.routes.length, 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Evacuation Plans</h3>
            <div className="space-y-3">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selectedPlan?.id === plan.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="font-semibold text-gray-900">{plan.area}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    {plan.evacuationZones.length} zones • {plan.routes.length} routes
                  </div>
                  <div className={`inline-block mt-2 px-2 py-1 rounded text-xs font-semibold ${
                    plan.status === 'active' ? 'bg-green-100 text-green-800' :
                    plan.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {plan.status.toUpperCase()}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Plan Details */}
        {selectedPlan && (
          <div className="lg:col-span-2 space-y-6">
            {/* Plan Overview */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Area</p>
                  <p className="font-semibold">{selectedPlan.area}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Estimated Time</p>
                  <p className="font-semibold">{selectedPlan.estimatedTime} hours</p>
                </div>
              </div>
            </div>

            {/* Evacuation Zones */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Evacuation Zones</h3>
              <div className="space-y-4">
                {selectedPlan.evacuationZones.map((zone) => (
                  <div
                    key={zone.id}
                    className={`p-4 rounded-lg border-2 ${riskColors[zone.riskLevel]}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{zone.name}</h4>
                      <span className="text-xs font-bold uppercase">{zone.riskLevel}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{zone.population.toLocaleString()} people</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{zone.coordinates.length} coordinates</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Evacuation Routes */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Evacuation Routes</h3>
              <div className="space-y-3">
                {selectedPlan.routes.map((route) => (
                  <div
                    key={route.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Route className="h-5 w-5 text-primary-600" />
                        <span className="font-semibold">{route.from} → {route.to}</span>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        route.status === 'open' ? 'bg-green-100 text-green-800' :
                        route.status === 'closed' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {route.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{route.distance} km</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{route.estimatedTime} minutes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shelters */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Designated Shelters</h3>
              <div className="space-y-2">
                {selectedPlan.shelters.map((shelter, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary-600" />
                    <span className="font-medium">{shelter}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

