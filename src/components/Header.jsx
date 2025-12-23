import React from 'react'
import { BarChart3, TrendingUp } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white bg-opacity-10 backdrop-blur-md border-b border-white border-opacity-20">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white bg-opacity-20 rounded-lg">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">FOIR Calculator</h1>
              <p className="text-blue-100 text-sm">CIBIL Score Report Analyzer</p>
            </div>
          </div>
          <TrendingUp className="w-8 h-8 text-white opacity-50" />
        </div>
      </div>
    </header>
  )
}
