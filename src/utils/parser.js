// Parse HTML CIBIL report and extract relevant data
export const parseCIBILReport = (htmlContent) => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(htmlContent, 'text/html')

  // Extract CIBIL Score
  const cibilScoreText = doc.body.innerText || htmlContent
  
  // Try multiple patterns to find CIBIL score
  let cibilScore = null
  const scorePatterns = [
    /Score\s*[:=]?\s*(\d{3})/i,
    /CIBIL Score\s*[:=]?\s*(\d{3})/i,
    /(\d{3})\s*(?:out of|\/)\s*900/i,
    /(?:Your\s+)?Score\s*[:=]?\s*(\d{3})/i,
  ]

  for (const pattern of scorePatterns) {
    const match = cibilScoreText.match(pattern)
    if (match) {
      cibilScore = parseInt(match[1])
      break
    }
  }

  // Extract obligations
  const obligations = extractObligations(doc, htmlContent)

  // Try to extract name
  let name = 'Unknown'
  const namePatterns = [
    /Name\s*[:=]?\s*([^\n<]+)/i,
    /Dear\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/,
  ]

  for (const pattern of namePatterns) {
    const match = cibilScoreText.match(pattern)
    if (match) {
      name = match[1].trim()
      break
    }
  }

  return {
    cibilScore: cibilScore || 0,
    name: name,
    obligations: obligations,
    reportDate: new Date().toISOString(),
  }
}

const extractObligations = (doc, htmlContent) => {
  const obligations = []
  const text = doc.body.innerText || htmlContent

  // Patterns to match different obligation types and amounts
  const obligationPatterns = [
    {
      type: 'Credit Card',
      pattern: /credit\s+card[^]*?(?:balance|outstanding|amount)\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
      status: 'Active',
    },
    {
      type: 'Personal Loan',
      pattern: /personal\s+loan[^]*?(?:balance|outstanding|amount)\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
      status: 'Active',
    },
    {
      type: 'Home Loan',
      pattern: /home\s+loan[^]*?(?:balance|outstanding|amount)\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
      status: 'Active',
    },
    {
      type: 'Auto Loan',
      pattern: /(?:auto|car|vehicle)\s+loan[^]*?(?:balance|outstanding|amount)\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
      status: 'Active',
    },
    {
      type: 'Business Loan',
      pattern: /business\s+loan[^]*?(?:balance|outstanding|amount)\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
      status: 'Active',
    },
  ]

  // Look for EMI/Monthly obligations
  const emiPatterns = [
    /EMI[^]*?₹?\s*([\d,]+(?:\.\d{2})?)/gi,
    /monthly\s+installment[^]*?₹?\s*([\d,]+(?:\.\d{2})?)/gi,
    /payment\s*[:=]?\s*₹?\s*([\d,]+(?:\.\d{2})?)/gi,
  ]

  // Extract from table rows if present
  const rows = doc.querySelectorAll('tr')
  rows.forEach((row) => {
    const cells = row.querySelectorAll('td, th')
    if (cells.length >= 2) {
      const rowText = row.innerText
      let obligation = parseObligationRow(rowText)
      if (obligation) {
        obligations.push(obligation)
      }
    }
  })

  // If no obligations found from tables, try pattern matching
  if (obligations.length === 0) {
    for (const pattern of obligationPatterns) {
      let match
      while ((match = pattern.pattern.exec(text)) !== null) {
        const amount = parseAmount(match[1])
        if (amount > 0) {
          obligations.push({
            type: pattern.type,
            status: 'Active',
            balance: amount,
            monthlyObligation: estimateMonthlyObligation(amount),
            emi: estimateMonthlyObligation(amount),
          })
        }
      }
    }
  }

  // Filter only active obligations
  return obligations.filter((o) => o.status === 'Active' || o.status === 'Active (Default)').slice(0, 50)
}

const parseObligationRow = (rowText) => {
  // Skip header rows and non-relevant rows
  if (
    rowText.toLowerCase().includes('account') ||
    rowText.toLowerCase().includes('type') ||
    rowText.toLowerCase().includes('status') ||
    rowText.split('\t').length < 2
  ) {
    return null
  }

  const cols = rowText.split('\t').map((s) => s.trim())

  // Try to identify obligation type and amounts
  const type = cols[0] || 'Unknown'
  const status = cols[2] || 'Active'

  // Skip if not active or closed
  if (!status.toLowerCase().includes('active') && !status.toLowerCase().includes('default')) {
    return null
  }

  // Try to find balance amount
  let balance = 0
  let emi = 0

  for (const col of cols) {
    const amount = parseAmount(col)
    if (amount > balance) {
      balance = amount
    }
  }

  emi = estimateMonthlyObligation(balance)

  if (balance > 0) {
    return {
      type: cleanTypeName(type),
      status: cleanStatus(status),
      balance: balance,
      monthlyObligation: emi,
      emi: emi,
    }
  }

  return null
}

const parseAmount = (str) => {
  if (!str) return 0
  // Remove currency symbol and commas
  const cleaned = str.replace(/[₹$,\s]/g, '')
  const amount = parseFloat(cleaned)
  return isNaN(amount) ? 0 : amount
}

const estimateMonthlyObligation = (balance) => {
  // Estimate EMI based on balance (assuming 60-month tenure and 12% annual rate)
  if (balance <= 0) return 0
  // Using standard EMI formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = 0.12 / 12
  const tenure = 60
  const emi = (balance * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1)
  return Math.round(emi * 100) / 100
}

const cleanTypeName = (name) => {
  const cleaned = name
    .replace(/\d+/g, '')
    .replace(/[^\w\s]/g, '')
    .trim()
  return cleaned || 'Loan'
}

const cleanStatus = (status) => {
  if (!status) return 'Active'
  status = status.toLowerCase()
  if (status.includes('active') && status.includes('default')) return 'Active (Default)'
  if (status.includes('active')) return 'Active'
  return 'Closed'
}

// Calculate FOIR
export const calculateFOIR = (totalMonthlyObligation, monthlySalary) => {
  if (monthlySalary <= 0) return 0
  return (totalMonthlyObligation / monthlySalary) * 100
}

// Categorize FOIR risk
export const categorizeFOIRRisk = (foir) => {
  if (foir < 30) return { level: 'Excellent', color: 'success', description: 'Low financial burden' }
  if (foir < 40) return { level: 'Good', color: 'info', description: 'Moderate financial burden' }
  if (foir < 50) return { level: 'Fair', color: 'warning', description: 'Significant financial burden' }
  return { level: 'Poor', color: 'danger', description: 'High financial burden' }
}
