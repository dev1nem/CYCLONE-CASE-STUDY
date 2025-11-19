'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Map,
  AlertCircle,
  TrendingUp,
  History,
  Package,
  Users,
  Settings,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  // { name: 'Cyclone Tracking', icon: Map, path: '/tracking' },
  { name: 'Predictions', icon: TrendingUp, path: '/predictions' },
  { name: 'Alerts', icon: AlertCircle, path: '/alerts' },
  { name: 'Resources', icon: Package, path: '/resources' },
  { name: 'Evacuation', icon: Users, path: '/evacuation' },
  { name: 'History', icon: History, path: '/history' },
  { name: 'Settings', icon: Settings, path: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white shadow-sm min-h-screen border-r border-gray-200">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.path
            return (
              <li key={item.name}>
                <Link
                  href={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

