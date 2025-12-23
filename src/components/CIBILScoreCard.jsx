import React from 'react'
import { TrendingUp } from 'lucide-react'

export default function CIBILScoreCard({ score }) {
  const getScoreColor = (score) => {
    if (score >= 750) return { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700', label: 'Excellent' }
    if (score >= 700) return { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-700', label: 'Good' }
    if (score >= 650) return { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700', label: 'Fair' }
    return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', label: 'Poor' }
  }

  const scoreStyle = getScoreColor(score)

  return (
    <div className={`${scoreStyle.bg} shadow-smooth rounded-2xl p-8 border-2 ${scoreStyle.border} glass-effect`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">CIBIL Score</h3>
        <TrendingUp className={`w-6 h-6 ${scoreStyle.text}`} />
      </div>
      
      <div className="relative w-32 h-32 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${(score / 900) * 339.3} 339.3`}
            className={scoreStyle.text}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800">{score}</div>
            <div className="text-xs text-gray-600 mt-1">/900</div>
          </div>
        </div>
      </div>

      <p className={`text-center font-bold text-lg ${scoreStyle.text}`}>
        {scoreStyle.label}
      </p>
      
      <div className="mt-4 pt-4 border-t border-gray-300">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Score Range</span>
            <span className="font-semibold text-gray-800">{score}/900</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                score >= 750 ? 'bg-green-500' :
                score >= 700 ? 'bg-blue-500' :
                score >= 650 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${(score / 900) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}
