import React from 'react'
import { BarChart3, TrendingUp, AlertTriangle } from 'lucide-react'

export default function CreditHealthIndicator({ foir, riskCategory }) {
  const getHealthPercentage = () => {
    // Convert FOIR to health score (inverse relationship)
    // Lower FOIR = Higher health
    if (foir > 100) return 0
    return Math.max(0, 100 - foir)
  }

  const healthScore = getHealthPercentage()
  const healthColor = healthScore >= 70 ? 'text-green-600' : healthScore >= 50 ? 'text-blue-600' : healthScore >= 30 ? 'text-yellow-600' : 'text-red-600'
  const healthBg = healthScore >= 70 ? 'bg-green-50' : healthScore >= 50 ? 'bg-blue-50' : healthScore >= 30 ? 'bg-yellow-50' : 'bg-red-50'
  const healthBorder = healthScore >= 70 ? 'border-green-300' : healthScore >= 50 ? 'border-blue-300' : healthScore >= 30 ? 'border-yellow-300' : 'border-red-300'

  return (
    <div className={`${healthBg} shadow-smooth rounded-2xl p-8 border-2 ${healthBorder} glass-effect`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Credit Health</h3>
        <BarChart3 className={`w-6 h-6 ${healthColor}`} />
      </div>

      <div className="mb-6">
        <div className="text-5xl font-bold text-gray-800 mb-2">
          {healthScore.toFixed(0)}%
        </div>
        <p className="text-sm text-gray-600">Overall Health Score</p>
      </div>

      <div className="space-y-3">
        <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              healthScore >= 70 ? 'bg-green-500' :
              healthScore >= 50 ? 'bg-blue-500' :
              healthScore >= 30 ? 'bg-yellow-500' :
              'bg-red-500'
            }`}
            style={{ width: `${healthScore}%` }}
          ></div>
        </div>

        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>Poor</span>
          <span>Excellent</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-300">
        <p className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          Optimal FOIR: &lt;40%
        </p>
      </div>
    </div>
  )
}
