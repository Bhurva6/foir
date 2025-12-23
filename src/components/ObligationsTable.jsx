import React from 'react'
import { TrendingDown } from 'lucide-react'

export default function ObligationsTable({ obligations }) {
  const totalObligation = obligations.reduce((sum, ob) => sum + (ob.emi || ob.monthlyObligation || 0), 0)

  if (obligations.length === 0) {
    return (
      <div className="text-center py-8">
        <TrendingDown className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No active obligations found</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-4 px-4 font-bold text-gray-700">Type</th>
            <th className="text-right py-4 px-4 font-bold text-gray-700">Balance</th>
            <th className="text-right py-4 px-4 font-bold text-gray-700">Monthly EMI</th>
            <th className="text-right py-4 px-4 font-bold text-gray-700">Status</th>
          </tr>
        </thead>
        <tbody>
          {obligations.map((ob, idx) => (
            <tr
              key={idx}
              className="border-b border-gray-100 hover:bg-white hover:bg-opacity-50 smooth-transition"
            >
              <td className="py-4 px-4">
                <p className="font-semibold text-gray-800">{ob.type}</p>
              </td>
              <td className="text-right py-4 px-4">
                <p className="text-gray-700">
                  ₹{ob.balance.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </p>
              </td>
              <td className="text-right py-4 px-4">
                <p className="font-bold text-purple-600">
                  ₹{(ob.emi || ob.monthlyObligation).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                </p>
              </td>
              <td className="text-right py-4 px-4">
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                  {ob.status || 'Active'}
                </span>
              </td>
            </tr>
          ))}
          <tr className="border-t-2 border-gray-300 bg-gray-50">
            <td className="py-4 px-4 font-bold text-gray-800">Total</td>
            <td className="text-right py-4 px-4 font-bold text-gray-700">-</td>
            <td className="text-right py-4 px-4 font-bold text-purple-600 text-lg">
              ₹{totalObligation.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
