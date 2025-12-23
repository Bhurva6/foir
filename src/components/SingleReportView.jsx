import React from 'react'
import { calculateFOIR, categorizeFOIRRisk } from '../utils/parser'
import CIBILScoreCard from './CIBILScoreCard'
import ObligationsTable from './ObligationsTable'
import FOIRCard from './FOIRCard'
import CreditHealthIndicator from './CreditHealthIndicator'
import { AlertCircle, CheckCircle } from 'lucide-react'

export default function SingleReportView({ report, monthlySalary }) {
  if (!monthlySalary) {
    return (
      <div className="glass-effect shadow-smooth rounded-2xl p-8 text-center">
        <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <p className="text-gray-700 text-lg font-medium">Please enter your monthly salary to see FOIR calculation</p>
      </div>
    )
  }

  const activeObligations = report.obligations || []
  const totalMonthlyObligation = activeObligations.reduce((sum, ob) => sum + (ob.emi || ob.monthlyObligation || 0), 0)
  const foir = calculateFOIR(totalMonthlyObligation, monthlySalary)
  const riskCategory = categorizeFOIRRisk(foir)

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Report Header */}
      <div className="glass-effect shadow-smooth rounded-2xl p-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{report.name}</h2>
          <p className="text-gray-600 text-sm mt-1">
            Report Date: {new Date(report.reportDate).toLocaleDateString()}
          </p>
        </div>
        <span className="text-sm text-gray-500 px-4 py-2 bg-gray-100 rounded-lg">{report.fileName}</span>
      </div>

      {/* Score and Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CIBILScoreCard score={report.cibilScore} />
        <CreditHealthIndicator foir={foir} riskCategory={riskCategory} />
        <FOIRCard foir={foir} riskCategory={riskCategory} />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-effect shadow-smooth rounded-xl p-6">
          <p className="text-gray-600 text-sm font-medium mb-2">Monthly Income</p>
          <p className="text-3xl font-bold text-purple-600">
            ₹{parseFloat(monthlySalary).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="glass-effect shadow-smooth rounded-xl p-6">
          <p className="text-gray-600 text-sm font-medium mb-2">Total Monthly Obligations</p>
          <p className="text-3xl font-bold text-blue-600">
            ₹{totalMonthlyObligation.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="glass-effect shadow-smooth rounded-xl p-6">
          <p className="text-gray-600 text-sm font-medium mb-2">Available After Obligations</p>
          <p className="text-3xl font-bold text-green-600">
            ₹{(monthlySalary - totalMonthlyObligation).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Obligations */}
      {activeObligations.length > 0 ? (
        <div className="glass-effect shadow-smooth rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-600" />
            Active Obligations ({activeObligations.length})
          </h3>
          <ObligationsTable obligations={activeObligations} />
        </div>
      ) : (
        <div className="glass-effect shadow-smooth rounded-2xl p-8 text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <p className="text-gray-700 text-lg font-medium">No active obligations found</p>
          <p className="text-gray-600 text-sm mt-2">Great! Your credit report shows no active fixed obligations.</p>
        </div>
      )}

      {/* Breakdown Summary */}
      <div className="glass-effect shadow-smooth rounded-2xl p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Breakdown Summary</h3>
        <div className="space-y-4">
          {activeObligations.map((ob, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white bg-opacity-50 rounded-lg hover:bg-opacity-75 smooth-transition">
              <div>
                <p className="font-semibold text-gray-800">{ob.type}</p>
                <p className="text-sm text-gray-600">Balance: ₹{ob.balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">₹{(ob.emi || ob.monthlyObligation).toLocaleString('en-IN', { maximumFractionDigits: 2 })}/mo</p>
                <p className="text-xs text-gray-600 mt-1">
                  {(((ob.emi || ob.monthlyObligation) / monthlySalary) * 100).toFixed(2)}% of income
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-effect shadow-smooth rounded-2xl p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">💡 Recommendations</h3>
        <div className="space-y-4">
          {foir > 50 && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-red-800 font-semibold mb-2">High FOIR Detected</p>
              <p className="text-red-700 text-sm">
                Consider paying down existing obligations or increase your income to improve your FOIR ratio.
              </p>
            </div>
          )}
          {foir > 40 && foir <= 50 && (
            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
              <p className="text-yellow-800 font-semibold mb-2">Moderate FOIR</p>
              <p className="text-yellow-700 text-sm">
                Your financial obligations are significant. Consider planning debt repayment to improve your position.
              </p>
            </div>
          )}
          {foir <= 40 && (
            <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <p className="text-green-800 font-semibold mb-2">Healthy FOIR</p>
              <p className="text-green-700 text-sm">
                Good job managing your obligations! Continue to maintain this healthy ratio.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
