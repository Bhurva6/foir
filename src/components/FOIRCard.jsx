import React from 'react'
import { Activity, AlertCircle, CheckCircle, TrendingDown } from 'lucide-react'

export default function FOIRCard({ foir, riskCategory }) {
  const getColorClass = () => {
    if (foir < 30) return { bg: 'bg-green-50', border: 'border-green-300', icon: CheckCircle, iconColor: 'text-green-600' }
    if (foir < 40) return { bg: 'bg-blue-50', border: 'border-blue-300', icon: Activity, iconColor: 'text-blue-600' }
    if (foir < 50) return { bg: 'bg-yellow-50', border: 'border-yellow-300', icon: AlertCircle, iconColor: 'text-yellow-600' }
    return { bg: 'bg-red-50', border: 'border-red-300', icon: TrendingDown, iconColor: 'text-red-600' }
  }

  const colors = getColorClass()
  const Icon = colors.icon

  return (
    <div className={`${colors.bg} shadow-smooth rounded-2xl p-8 border-2 ${colors.border} glass-effect`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">FOIR Score</h3>
        <Icon className={`w-6 h-6 ${colors.iconColor}`} />
      </div>

      <div className="mb-6">
        <div className="text-5xl font-bold text-gray-800 mb-2">
          {foir.toFixed(2)}%
        </div>
        <p className="text-sm text-gray-600">Fixed Obligations to Income Ratio</p>
      </div>

      <div className="space-y-3">
        <div className="p-3 bg-white bg-opacity-60 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">Risk Level</p>
          <p className="font-bold text-gray-800">{riskCategory.level}</p>
        </div>
        <div className="p-3 bg-white bg-opacity-60 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">Status</p>
          <p className="font-bold text-gray-800">{riskCategory.description}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-300">
        <p className="text-xs text-gray-600 text-center">
          Formula: (Total Monthly Obligations / Monthly Salary) × 100
        </p>
      </div>
    </div>
  )
}
