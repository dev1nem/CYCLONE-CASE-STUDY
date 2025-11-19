'use client'

import { AlertTriangle, Bell, GithubIcon } from 'lucide-react'
import Link from 'next/link'
import { Github } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="h-8 w-8 text-primary-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Disaster Management System
            </h1>
            <p className="text-sm text-gray-500">Cyclone Tracking & Prediction</p>
          </div>
        </div>
        {/* made by tushar panchal */}
        <div className="text-sm text-gray-500">
          Made by Tushar Panchal
        </div>
        <div className="text-sm text-gray-500">
          <Link href="https://github.com/dev1nem">
            <Github className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  )
}

