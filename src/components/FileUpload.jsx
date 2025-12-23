import React, { useRef } from 'react'
import { Upload, FileText, Files } from 'lucide-react'

export default function FileUpload({ onFileUpload, isProcessing }) {
  const fileInputRef = useRef(null)

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      if (files.length > 50) {
        alert('Maximum 50 files can be uploaded at once')
        return
      }
      onFileUpload(files)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 50) {
      alert('Maximum 50 files can be uploaded at once')
      return
    }
    onFileUpload(files)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="glass-effect shadow-smooth rounded-2xl p-8 md:p-12 border-2 border-dashed border-purple-300 hover:border-purple-400 smooth-transition cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".html,.htm"
          onChange={handleFileChange}
          disabled={isProcessing}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl shadow-lg">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg">
              <Files className="w-8 h-8 text-white" />
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Upload CIBIL Reports
            </h2>
            <p className="text-gray-600 mb-4">
              Upload single or multiple HTML CIBIL score reports (up to 50 files)
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg text-purple-700 font-medium">
              <FileText className="w-5 h-5" />
              {isProcessing ? 'Processing...' : 'Click or Drag Files Here'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-6">
            <div className="text-center p-4 bg-white bg-opacity-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">1-50</div>
              <p className="text-gray-600 text-sm">Files Supported</p>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">HTML</div>
              <p className="text-gray-600 text-sm">File Format</p>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">FOIR</div>
              <p className="text-gray-600 text-sm">Auto Calculated</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-effect shadow-smooth rounded-xl p-6">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
            What is FOIR?
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Fixed Obligations to Income Ratio (FOIR) measures the percentage of your monthly income
            that goes towards fixed financial obligations like EMIs and credit card payments.
          </p>
        </div>

        <div className="glass-effect shadow-smooth rounded-xl p-6">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
            FOIR Benchmarks
          </h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>
              <span className="font-semibold">&lt; 30%:</span> <span className="text-green-600">Excellent</span>
            </li>
            <li>
              <span className="font-semibold">30-40%:</span> <span className="text-blue-600">Good</span>
            </li>
            <li>
              <span className="font-semibold">40-50%:</span> <span className="text-yellow-600">Fair</span>
            </li>
            <li>
              <span className="font-semibold">&gt; 50%:</span> <span className="text-red-600">Poor</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
