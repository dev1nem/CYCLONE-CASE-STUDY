'use client'

import { Cyclone } from '@/types'
import { Wind, Gauge, MapPin, AlertCircle } from 'lucide-react'
import { CYCLONE_CATEGORIES } from '@/utils/constants'
import Link from 'next/link'

interface CycloneCardProps {
  cyclone: Cyclone
}

export default function CycloneCard({ cyclone }: CycloneCardProps) {
  const category = CYCLONE_CATEGORIES[cyclone.category as keyof typeof CYCLONE_CATEGORIES]
  const statusColor =
    cyclone.status === 'active'
      ? 'bg-green-100 text-green-800'
      : cyclone.status === 'warning'
      ? 'bg-yellow-100 text-yellow-800'
      : 'bg-gray-100 text-gray-800'

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="text-xl font-bold text-gray-900">{cyclone.name}</h4>
          <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${statusColor} mt-1`}>
            {cyclone.status.toUpperCase()}
          </span>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">
            Cat {cyclone.category}
          </div>
          <div className="text-xs text-gray-500">Category</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Wind className="h-4 w-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Wind Speed</div>
            <div className="font-semibold">{cyclone.windSpeed} km/h</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Gauge className="h-4 w-4 text-gray-500" />
          <div>
            <div className="text-sm text-gray-500">Pressure</div>
            <div className="font-semibold">{cyclone.pressure} hPa</div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
          <MapPin className="h-4 w-4" />
          <span className="font-medium">Location:</span>
        </div>
        <div className="text-sm text-gray-700">
          {cyclone.latitude.toFixed(2)}°N, {cyclone.longitude.toFixed(2)}°E
        </div>
      </div>

      {cyclone.affectedAreas && cyclone.affectedAreas.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <AlertCircle className="h-4 w-4" />
            <span className="font-medium">Affected Areas:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {cyclone.affectedAreas.map((area, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      )}

      <Link
        href={`/tracking/${cyclone.id}`}
        className="block w-full text-center py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
      >
        View Details
      </Link>
    </div>
  )
}

