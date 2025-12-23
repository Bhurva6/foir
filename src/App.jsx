import React, { useState } from 'react'
import FileUpload from './components/FileUpload'
import SalaryInput from './components/SalaryInput'
import SingleReportView from './components/SingleReportView'
import BulkReportsView from './components/BulkReportsView'
import Header from './components/Header'
import { parseCIBILReport } from './utils/parser'

export default function App() {
  const [uploadMode, setUploadMode] = useState(null)
  const [reports, setReports] = useState([])
  const [monthlySalary, setMonthlySalary] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileUpload = async (files) => {
    setIsProcessing(true)
    const newReports = []

    try {
      for (const file of files) {
        const content = await file.text()
        const report = parseCIBILReport(content)
        report.fileName = file.name
        newReports.push(report)
      }
      setReports(newReports)
      if (newReports.length === 1) {
        setUploadMode('single')
      } else {
        setUploadMode('bulk')
      }
    } catch (error) {
      console.error('Error parsing report:', error)
      alert('Error parsing report. Please ensure it is a valid HTML CIBIL report.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReset = () => {
    setReports([])
    setUploadMode(null)
    setMonthlySalary('')
  }

  const handleSalaryUpdate = (salary) => {
    setMonthlySalary(salary)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {!uploadMode ? (
          <div className="space-y-8">
            <FileUpload onFileUpload={handleFileUpload} isProcessing={isProcessing} />
          </div>
        ) : (
          <div className="space-y-6">
            <SalaryInput 
              monthlySalary={monthlySalary} 
              onSalaryChange={handleSalaryUpdate} 
            />
            
            {uploadMode === 'single' && reports.length > 0 && (
              <SingleReportView report={reports[0]} monthlySalary={monthlySalary} />
            )}
            
            {uploadMode === 'bulk' && reports.length > 0 && (
              <BulkReportsView reports={reports} monthlySalary={monthlySalary} />
            )}
            
            <div className="flex justify-center">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg shadow-lg hover:shadow-xl smooth-transition hover:scale-105"
              >
                Upload New Reports
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
