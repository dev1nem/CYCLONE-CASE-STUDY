import HistoryView from '@/components/History/HistoryView'
import Sidebar from '@/components/Layout/Sidebar'
import Header from '@/components/Layout/Header'

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Historical Data</h2>
            <p className="text-gray-600">Historical cyclone data and impact analysis</p>
          </div>
          <HistoryView />
        </main>
      </div>
    </div>
  )
}

