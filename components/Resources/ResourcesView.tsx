'use client'

import { useState } from 'react'
import { Resource } from '@/types'
import { Package, MapPin, Users, Activity } from 'lucide-react'

const mockResources: Resource[] = [
  {
    id: '1',
    name: 'Emergency Shelter - Ahmedabad',
    type: 'shelter',
    location: { lat: 23.0225, lng: 72.5714, address: 'Ahmedabad, Gujarat' },
    capacity: 500,
    available: 320,
    status: 'available',
  },
  {
    id: '2',
    name: 'Medical Camp - Surat',
    type: 'medical',
    location: { lat: 21.1702, lng: 72.8311, address: 'Surat, Gujarat' },
    capacity: 200,
    available: 150,
    status: 'available',
  },
  {
    id: '3',
    name: 'Food Distribution Center - Mumbai',
    type: 'food',
    location: { lat: 19.0760, lng: 72.8777, address: 'Mumbai, Maharashtra' },
    capacity: 1000,
    available: 450,
    status: 'available',
  },
  {
    id: '4',
    name: 'Rescue Team Alpha',
    type: 'personnel',
    location: { lat: 22.3072, lng: 73.1812, address: 'Vadodara, Gujarat' },
    capacity: 50,
    available: 30,
    status: 'in-use',
  },
  {
    id: '5',
    name: 'Emergency Equipment Depot',
    type: 'equipment',
    location: { lat: 23.2599, lng: 77.4126, address: 'Bhopal, Madhya Pradesh' },
    capacity: 100,
    available: 75,
    status: 'available',
  },
]

const typeIcons = {
  shelter: Package,
  medical: Activity,
  food: Package,
  equipment: Package,
  personnel: Users,
}

const typeColors = {
  shelter: 'bg-blue-100 text-blue-800',
  medical: 'bg-red-100 text-red-800',
  food: 'bg-green-100 text-green-800',
  equipment: 'bg-purple-100 text-purple-800',
  personnel: 'bg-orange-100 text-orange-800',
}

export default function ResourcesView() {
  const [resources] = useState<Resource[]>(mockResources)
  const [filter, setFilter] = useState<Resource['type'] | 'all'>('all')

  const filteredResources = filter === 'all'
    ? resources
    : resources.filter(r => r.type === filter)

  const stats = {
    total: resources.length,
    available: resources.filter(r => r.status === 'available').length,
    inUse: resources.filter(r => r.status === 'in-use').length,
    totalCapacity: resources.reduce((sum, r) => sum + r.capacity, 0),
    totalAvailable: resources.reduce((sum, r) => sum + r.available, 0),
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Total Resources</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Available</p>
          <p className="text-3xl font-bold text-green-600">{stats.available}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">In Use</p>
          <p className="text-3xl font-bold text-orange-600">{stats.inUse}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Total Capacity</p>
          <p className="text-3xl font-bold text-blue-600">{stats.totalCapacity.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {(['shelter', 'medical', 'food', 'equipment', 'personnel'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === type
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const Icon = typeIcons[resource.type]
          const usagePercent = (resource.available / resource.capacity) * 100

          return (
            <div key={resource.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${typeColors[resource.type]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{resource.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      resource.status === 'available' ? 'bg-green-100 text-green-800' :
                      resource.status === 'in-use' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {resource.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span>{resource.location.address}</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Capacity</span>
                  <span className="font-semibold">{resource.capacity}</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Available</span>
                  <span className="font-semibold text-green-600">{resource.available}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all"
                    style={{ width: `${usagePercent}%` }}
                  ></div>
                </div>
              </div>

              <button className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium">
                View Details
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

