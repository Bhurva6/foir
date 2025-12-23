import React, { useState } from 'react'
import { DollarSign, AlertCircle } from 'lucide-react'

export default function SalaryInput({ monthlySalary, onSalaryChange }) {
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    
    if (value === '') {
      onSalaryChange('')
      setError('')
      return
    }

    const numValue = parseFloat(value)
    if (isNaN(numValue) || numValue < 0) {
      setError('Please enter a valid salary amount')
      return
    }

    if (numValue === 0) {
      setError('Salary must be greater than 0')
      return
    }

    setError('')
    onSalaryChange(numValue)
  }

  return (
    <div className="glass-effect shadow-smooth rounded-2xl p-8 animate-slide-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg">
          <DollarSign className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Monthly Salary</h2>
      </div>

      <div className="max-w-md">
        <div className="relative">
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 font-semibold">
            ₹
          </span>
          <input
            type="number"
            value={monthlySalary}
            onChange={handleChange}
            placeholder="Enter your monthly salary"
            className="w-full pl-8 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none smooth-transition text-lg"
          />
        </div>

        {error && (
          <div className="mt-3 flex items-center gap-2 text-red-600 text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {monthlySalary && !error && (
          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-800 text-sm">
              <span className="font-semibold">Monthly Income:</span> ₹
              {parseFloat(monthlySalary).toLocaleString('en-IN', {
                maximumFractionDigits: 2,
                minimumFractionDigits: 2,
              })}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-blue-800 text-sm">
          <span className="font-semibold">📌 Tip:</span> Your monthly salary should include base salary, bonuses, and other
          regular income sources.
        </p>
      </div>
    </div>
  )
}
