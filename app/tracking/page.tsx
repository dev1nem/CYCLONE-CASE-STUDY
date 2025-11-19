import TrackingMap from '@/components/Tracking/TrackingMap'
import Sidebar from '@/components/Layout/Sidebar'
import Header from '@/components/Layout/Header'

export default function TrackingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Cyclone Tracking</h2>
            <p className="text-gray-600">Real-time tracking of active cyclones on interactive map</p>
          </div>
          <TrackingMap />
        </main>
      </div>
    </div>
  )
}

