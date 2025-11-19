import ResourcesView from '@/components/Resources/ResourcesView'
import Sidebar from '@/components/Layout/Sidebar'
import Header from '@/components/Layout/Header'

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Resource Management</h2>
            <p className="text-gray-600">Manage shelters, medical facilities, and emergency resources</p>
          </div>
          <ResourcesView />
        </main>
      </div>
    </div>
  )
}

