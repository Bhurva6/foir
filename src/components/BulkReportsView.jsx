import React, { useState } from 'react'
import { calculateFOIR, categorizeFOIRRisk } from '../utils/parser'
import { ChevronDown, ChevronUp, BarChart3, TrendingDown } from 'lucide-react'
import CIBILScoreCard from './CIBILScoreCard'
import FOIRCard from './FOIRCard'
import CreditHealthIndicator from './CreditHealthIndicator'
import ObligationsTable from './ObligationsTable'

export default function BulkReportsView({ reports, monthlySalary }) {
  const [expandedReport, setExpandedReport] = useState(null)
  const [sortBy, setSortBy] = useState('name')

  if (!monthlySalary) {
    return (
      <div className="glass-effect shadow-smooth rounded-2xl p-8 text-center">
        <p className="text-gray-700 text-lg font-medium">Please enter your monthly salary to see FOIR calculations</p>
      </div>
    )
  }

  // Calculate metrics for each report
  const reportMetrics = reports.map((report) => {
    const activeObligations = report.obligations || []
    const totalMonthlyObligation = activeObligations.reduce(
      (sum, ob) => sum + (ob.emi || ob.monthlyObligation || 0),
      0
    )
    const foir = calculateFOIR(totalMonthlyObligation, monthlySalary)
    const riskCategory = categorizeFOIRRisk(foir)

    return {
      ...report,
      foir,
      riskCategory,
      totalMonthlyObligation,
      activeObligations,
    }
  })

  // Calculate cumulative metrics
  const cumulativeMetrics = {
    totalReports: reports.length,
    averageCIBILScore: Math.round(
      reports.reduce((sum, r) => sum + (r.cibilScore || 0), 0) / reports.length
    ),
    totalObligations: reportMetrics.reduce((sum, m) => sum + m.activeObligations.length, 0),
    totalMonthlyObligation: reportMetrics.reduce((sum, m) => sum + m.totalMonthlyObligation, 0),
    averageFOIR: reportMetrics.reduce((sum, m) => sum + m.foir, 0) / reportMetrics.length,
  }

  const cumulativeFOIR = calculateFOIR(cumulativeMetrics.totalMonthlyObligation, monthlySalary)
  const cumulativeRisk = categorizeFOIRRisk(cumulativeFOIR)

  // Sort reports
  let sortedMetrics = [...reportMetrics]
  if (sortBy === 'foir-high') {
    sortedMetrics.sort((a, b) => b.foir - a.foir)
  } else if (sortBy === 'foir-low') {
    sortedMetrics.sort((a, b) => a.foir - b.foir)
  } else if (sortBy === 'score-high') {
    sortedMetrics.sort((a, b) => b.cibilScore - a.cibilScore)
  } else if (sortBy === 'score-low') {
    sortedMetrics.sort((a, b) => a.cibilScore - b.cibilScore)
  } else {
    sortedMetrics.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <div className="space-y-8">
      {/* Cumulative Summary */}
      <div className="animate-slide-in">
        <h2 className="text-3xl font-bold text-white mb-6">📊 Bulk Analysis Summary</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-effect shadow-smooth rounded-xl p-6">
            <p className="text-white text-sm font-medium mb-2">Total Reports</p>
            <p className="text-4xl font-bold text-white">{cumulativeMetrics.totalReports}</p>
          </div>
          <div className="glass-effect shadow-smooth rounded-xl p-6">
            <p className="text-white text-sm font-medium mb-2">Avg CIBIL Score</p>
            <p className="text-4xl font-bold text-blue-200">{cumulativeMetrics.averageCIBILScore}</p>
          </div>
          <div className="glass-effect shadow-smooth rounded-xl p-6">
            <p className="text-white text-sm font-medium mb-2">Total Obligations</p>
            <p className="text-4xl font-bold text-green-200">{cumulativeMetrics.totalObligations}</p>
          </div>
          <div className="glass-effect shadow-smooth rounded-xl p-6">
            <p className="text-white text-sm font-medium mb-2">Avg FOIR</p>
            <p className="text-4xl font-bold text-yellow-200">{cumulativeMetrics.averageFOIR.toFixed(2)}%</p>
          </div>
        </div>
      </div>

      {/* Cumulative Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-in">
        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Cumulative Monthly Obligation</h3>
          <p className="text-4xl font-bold text-purple-600">
            ₹{cumulativeMetrics.totalMonthlyObligation.toLocaleString('en-IN', {
              maximumFractionDigits: 2,
            })}
          </p>
          <p className="text-sm text-gray-600 mt-2">Across all {reports.length} reports</p>
        </div>

        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Cumulative FOIR</h3>
          <p className="text-4xl font-bold text-blue-600">{cumulativeFOIR.toFixed(2)}%</p>
          <p className={`text-sm font-semibold mt-2 ${
            cumulativeRisk.color === 'success' ? 'text-green-600' :
            cumulativeRisk.color === 'info' ? 'text-blue-600' :
            cumulativeRisk.color === 'warning' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {cumulativeRisk.level} - {cumulativeRisk.description}
          </p>
        </div>

        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Monthly Available</h3>
          <p className="text-4xl font-bold text-green-600">
            ₹{(monthlySalary - cumulativeMetrics.totalMonthlyObligation).toLocaleString('en-IN', {
              maximumFractionDigits: 2,
            })}
          </p>
          <p className="text-sm text-gray-600 mt-2">After all obligations</p>
        </div>
      </div>

      {/* Individual Reports */}
      <div className="animate-slide-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">📋 Individual Reports</h2>
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none smooth-transition"
            >
              <option value="name" style={{color: '#000'}}>Sort by Name</option>
              <option value="foir-high" style={{color: '#000'}}>FOIR: High to Low</option>
              <option value="foir-low" style={{color: '#000'}}>FOIR: Low to High</option>
              <option value="score-high" style={{color: '#000'}}>CIBIL: High to Low</option>
              <option value="score-low" style={{color: '#000'}}>CIBIL: Low to High</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {sortedMetrics.map((metric, idx) => (
            <div key={idx} className="glass-effect shadow-smooth rounded-2xl overflow-hidden smooth-transition hover:shadow-2xl">
              {/* Report Header - Collapsible */}
              <button
                onClick={() =>
                  setExpandedReport(expandedReport === idx ? null : idx)
                }
                className="w-full p-6 flex items-center justify-between hover:bg-white hover:bg-opacity-10 smooth-transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 text-left">{metric.name}</h3>
                    <p className="text-sm text-gray-600 text-left">
                      CIBIL: {metric.cibilScore}/900 • FOIR: {metric.foir.toFixed(2)}%
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-600">
                        {metric.foir.toFixed(2)}%
                      </p>
                      <p className={`text-xs font-semibold ${
                        metric.riskCategory.color === 'success' ? 'text-green-600' :
                        metric.riskCategory.color === 'info' ? 'text-blue-600' :
                        metric.riskCategory.color === 'warning' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {metric.riskCategory.level}
                      </p>
                    </div>
                    {expandedReport === idx ? (
                      <ChevronUp className="w-6 h-6 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-600" />
                    )}
                  </div>
                </div>
              </button>

              {/* Expanded Content */}
              {expandedReport === idx && (
                <div className="border-t border-white border-opacity-20 p-6 space-y-6 bg-white bg-opacity-5">
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white bg-opacity-50 rounded-lg">
                      <p className="text-gray-600 text-xs font-medium mb-1">CIBIL Score</p>
                      <p className="text-2xl font-bold text-gray-800">{metric.cibilScore}/900</p>
                    </div>
                    <div className="p-4 bg-white bg-opacity-50 rounded-lg">
                      <p className="text-gray-600 text-xs font-medium mb-1">Monthly Obligations</p>
                      <p className="text-2xl font-bold text-purple-600">
                        ₹{metric.totalMonthlyObligation.toLocaleString('en-IN', {
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                    <div className="p-4 bg-white bg-opacity-50 rounded-lg">
                      <p className="text-gray-600 text-xs font-medium mb-1">Available</p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹{(monthlySalary - metric.totalMonthlyObligation).toLocaleString('en-IN', {
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Obligations */}
                  {metric.activeObligations.length > 0 ? (
                    <div>
                      <h4 className="font-bold text-gray-800 mb-4">
                        Active Obligations ({metric.activeObligations.length})
                      </h4>
                      <div className="space-y-3">
                        {metric.activeObligations.map((ob, obIdx) => (
                          <div
                            key={obIdx}
                            className="p-4 bg-white bg-opacity-50 rounded-lg flex justify-between items-center hover:bg-opacity-75 smooth-transition"
                          >
                            <div>
                              <p className="font-semibold text-gray-800">{ob.type}</p>
                              <p className="text-sm text-gray-600">
                                Balance: ₹{ob.balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-purple-600">
                                ₹{(ob.emi || ob.monthlyObligation).toLocaleString('en-IN', {
                                  maximumFractionDigits: 2,
                                })}
                              </p>
                              <p className="text-xs text-gray-600">
                                {(((ob.emi || ob.monthlyObligation) / monthlySalary) * 100).toFixed(1)}% of salary
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <TrendingDown className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-600">No active obligations</p>
                    </div>
                  )}

                  {/* File Info */}
                  <div className="pt-4 border-t border-white border-opacity-20">
                    <p className="text-xs text-gray-600">
                      File: <span className="font-mono text-gray-800">{metric.fileName}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-in">
        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">📈 FOIR Distribution</h3>
          <div className="space-y-4">
            {['Excellent (<30%)', 'Good (30-40%)', 'Fair (40-50%)', 'Poor (>50%)'].map((category, idx) => {
              const ranges = [
                { min: 0, max: 30 },
                { min: 30, max: 40 },
                { min: 40, max: 50 },
                { min: 50, max: 100 },
              ]
              const range = ranges[idx]
              const count = reportMetrics.filter(
                (m) => m.foir >= range.min && m.foir <= range.max
              ).length
              const percentage = (count / reports.length) * 100

              return (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-800">{category}</span>
                    <span className="font-bold text-gray-700">{count}</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        idx === 0 ? 'bg-green-500' :
                        idx === 1 ? 'bg-blue-500' :
                        idx === 2 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">💡 Key Insights</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-blue-900 text-sm">
                <strong>Highest FOIR:</strong> {reportMetrics[0].name} ({Math.max(...reportMetrics.map(m => m.foir)).toFixed(2)}%)
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
              <p className="text-green-900 text-sm">
                <strong>Lowest FOIR:</strong> {reportMetrics[reportMetrics.length - 1].name} ({Math.min(...reportMetrics.map(m => m.foir)).toFixed(2)}%)
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-purple-900 text-sm">
                <strong>Total Obligations:</strong> ₹{cumulativeMetrics.totalMonthlyObligation.toLocaleString('en-IN', { maximumFractionDigits: 0 })}/month
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
