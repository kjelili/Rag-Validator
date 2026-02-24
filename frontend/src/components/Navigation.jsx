import React from 'react'
import { Shield, FileCheck, BarChart3 } from 'lucide-react'

export default function Navigation({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'validator', label: 'Validator', icon: FileCheck },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => setCurrentPage('landing')}
            className="flex items-center gap-3 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-lg py-1 pr-2 min-h-[44px] touch-manipulation"
          >
            <Shield className="h-6 w-6 text-primary-600" aria-hidden />
            <span className="text-xl font-bold text-gray-900">RAG Truth Validator™</span>
          </button>
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                    currentPage === item.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
