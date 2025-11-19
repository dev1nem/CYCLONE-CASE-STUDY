'use client'

import { Alert } from '@/types'
import { AlertTriangle, Clock, MapPin } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface AlertCardProps {
  alert: Alert
}

export default function AlertCard({ alert }: AlertCardProps) {
  const severityColors = {
    low: 'border-l-green-500 bg-green-50',
    medium: 'border-l-yellow-500 bg-yellow-50',
    high: 'border-l-orange-500 bg-orange-50',
    critical: 'border-l-red-500 bg-red-50',
  }

  const typeColors = {
    warning: 'text-red-600',
    watch: 'text-orange-600',
    advisory: 'text-yellow-600',
  }

  return (
    <div className={`border-l-4 ${severityColors[alert.severity]} bg-white rounded-lg p-4 shadow-sm`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className={`h-5 w-5 ${typeColors[alert.type]}`} />
            <span className={`font-semibold uppercase text-sm ${typeColors[alert.type]}`}>
              {alert.type}
            </span>
            <span className={`px-2 py-1 rounded text-xs font-semibold ${
              alert.severity === 'critical' ? 'bg-red-200 text-red-800' :
              alert.severity === 'high' ? 'bg-orange-200 text-orange-800' :
              alert.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
              'bg-green-200 text-green-800'
            }`}>
              {alert.severity}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 mb-1">{alert.title}</h4>
          <p className="text-gray-700 text-sm mb-2">{alert.message}</p>
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>{alert.area}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

