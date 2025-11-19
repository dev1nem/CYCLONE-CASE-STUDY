'use client'

import { Settings, Key, Bell, Globe } from 'lucide-react'

export default function SettingsView() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Key className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">API Configuration</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OpenWeatherMap API Key
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your API key"
            />
            <p className="text-xs text-gray-500 mt-1">
              Get your free API key from{' '}
              <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                openweathermap.org
              </a>
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NASA API Key (Optional)
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your NASA API key"
            />
            <p className="text-xs text-gray-500 mt-1">
              For satellite imagery. Get from{' '}
              <a href="https://api.nasa.gov/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                api.nasa.gov
              </a>
            </p>
          </div>
          <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium">
            Save API Keys
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Notification Settings</h3>
        </div>
        <div className="space-y-4">
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="w-5 h-5 text-primary-600 rounded" defaultChecked />
            <span className="text-sm text-gray-700">Email notifications for critical alerts</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="w-5 h-5 text-primary-600 rounded" defaultChecked />
            <span className="text-sm text-gray-700">Push notifications for new cyclones</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="w-5 h-5 text-primary-600 rounded" />
            <span className="text-sm text-gray-700">SMS alerts for high-risk areas</span>
          </label>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Globe className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Regional Settings</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default Region
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Indian Ocean</option>
              <option>Pacific Ocean</option>
              <option>Atlantic Ocean</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Zone
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>IST (UTC+5:30)</option>
              <option>UTC</option>
              <option>PST (UTC-8)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 mb-2">📚 Integration Guide</h4>
        <p className="text-sm text-blue-800 mb-4">
          To integrate real cyclone data, you can use the following APIs:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-blue-800">
          <li><strong>OpenWeatherMap:</strong> Weather data and forecasts</li>
          <li><strong>NASA APIs:</strong> Satellite imagery and earth observation data</li>
          <li><strong>JTWC:</strong> Joint Typhoon Warning Center data (if available)</li>
          <li><strong>Regional Met Services:</strong> IMD (India), NHC (USA), etc.</li>
        </ul>
        <p className="text-sm text-blue-800 mt-4">
          Update the API services in <code className="bg-blue-100 px-2 py-1 rounded">services/api/</code> directory.
        </p>
      </div>
    </div>
  )
}

