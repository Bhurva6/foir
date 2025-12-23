# FOIR Calculator - CIBIL Score Report Analyzer

A sophisticated, modern web application for calculating Fixed Obligations to Income Ratio (FOIR) from CIBIL credit score reports. Upload single or bulk HTML CIBIL reports (up to 50 at once) and get instant financial insights.

## 🎯 Features

### Single Report Analysis
- 📊 Extract CIBIL score (0-900)
- 💰 Identify all active obligations
- 📈 Calculate FOIR ratio with automatic formula application
- 👤 Extract person's name from report
- 📋 Detailed breakdown of all obligations
- 💡 Risk assessment and recommendations

### Bulk Report Analysis
- 📂 Upload up to 50 HTML reports simultaneously
- 📊 Individual analysis for each report
- 📈 Cumulative metrics across all reports
- 🔄 Sort and filter reports by FOIR, CIBIL score, or name
- 📉 Distribution analysis and key insights
- 💼 Comprehensive comparison statistics

### Key Capabilities
- ✅ Automatic extraction of:
  - CIBIL Score
  - Name/Customer ID
  - Credit obligations (loans, EMIs)
  - Account balances
  - Monthly payment obligations
- 🎨 Beautiful, modern UI with smooth animations
- ♿ Accessible design with clear visual hierarchy
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Real-time FOIR calculation
- 💾 Session-based analysis (no data storage)

## 📊 FOIR Formula

```
FOIR = (Total Monthly Obligations / Monthly Salary) × 100
```

### FOIR Benchmarks
- **< 30%**: Excellent - Low financial burden
- **30-40%**: Good - Moderate financial burden
- **40-50%**: Fair - Significant financial burden
- **> 50%**: Poor - High financial burden

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone/Navigate to the project**
   ```bash
   cd /Users/bhurvasharma/foir
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

The production build will be in the `dist/` folder.

## 📋 How to Use

### Single Report
1. Upload a single HTML CIBIL report
2. Enter your monthly salary
3. View:
   - CIBIL score and rating
   - FOIR score and risk level
   - Credit health indicator
   - Detailed obligations breakdown
   - Monthly availability after obligations
   - Personalized recommendations

### Bulk Reports
1. Upload multiple HTML reports (1-50 files)
2. Enter monthly salary
3. View:
   - Individual analysis for each report
   - Cumulative metrics across all reports
   - Sortable list of reports
   - FOIR distribution analysis
   - Key insights and comparisons
   - Expandable report details

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTML Parsing**: Native DOM Parser API

## 📁 Project Structure

```
foir/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # App header
│   │   ├── FileUpload.jsx          # File upload interface
│   │   ├── SalaryInput.jsx         # Salary input component
│   │   ├── SingleReportView.jsx    # Single report analysis
│   │   ├── BulkReportsView.jsx     # Bulk report analysis
│   │   ├── CIBILScoreCard.jsx      # CIBIL score display
│   │   ├── FOIRCard.jsx            # FOIR score display
│   │   ├── CreditHealthIndicator.jsx # Health score
│   │   └── ObligationsTable.jsx    # Obligations list
│   ├── utils/
│   │   └── parser.js               # HTML parsing & calculations
│   ├── App.jsx                     # Main app component
│   ├── index.css                   # Global styles
│   └── main.jsx                    # Entry point
├── index.html                      # HTML template
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
└── package.json                    # Dependencies

```

## 📊 Supported CIBIL Report Format

The app is designed to work with HTML CIBIL reports that include:
- CIBIL score (0-900)
- Customer name or identifier
- Credit accounts with:
  - Account type (credit card, personal loan, home loan, etc.)
  - Outstanding balance
  - Payment status (active/closed)
  - EMI or monthly obligation amount

The parser intelligently extracts data from various report formats and HTML structures.

## 🎨 UI/UX Features

- **Smooth Animations**: All transitions use cubic-bezier easing
- **Glass Morphism**: Modern frosted glass effect on cards
- **Gradient Background**: Beautiful purple-to-pink gradient
- **Color-Coded Risk Levels**:
  - Green: Excellent (< 30%)
  - Blue: Good (30-40%)
  - Yellow: Fair (40-50%)
  - Red: Poor (> 50%)
- **Progress Indicators**: Visual representation of FOIR and credit scores
- **Responsive Design**: Seamless experience on all devices
- **Clear Typography**: Easy-to-read fonts with proper hierarchy
- **Accessibility**: Proper contrast ratios and semantic HTML

## 💡 How It Works

### Data Parsing
1. HTML report is parsed using DOM Parser API
2. Regular expressions and pattern matching identify:
   - CIBIL score
   - Customer name
   - Loan/obligation accounts
   - Monthly payment amounts

### FOIR Calculation
1. Monthly obligations are summed from active accounts
2. Formula: `(Total Monthly Obligations / Monthly Salary) × 100`
3. Risk category is assigned based on FOIR percentage
4. Credit health score calculated inversely (higher is better)

### EMI Estimation
When monthly obligation/EMI is not explicitly provided:
- Estimated using standard loan EMI formula
- Assumes 60-month tenure and 12% annual interest rate
- Formula: `EMI = P × r × (1+r)^n / ((1+r)^n - 1)`

## 🔒 Privacy & Security

- ✅ All parsing happens locally in your browser
- ✅ No data is sent to any server
- ✅ No data is stored or persisted
- ✅ Session-based analysis only
- ✅ Each report refresh clears all data

## 📝 Example FOIR Scenarios

### Scenario 1: Healthy Profile
- Monthly Salary: ₹50,000
- Monthly Obligations: ₹10,000
- **FOIR: 20%** ✅ Excellent

### Scenario 2: Moderate Obligations
- Monthly Salary: ₹75,000
- Monthly Obligations: ₹27,500
- **FOIR: 36.67%** 👍 Good

### Scenario 3: High Obligations
- Monthly Salary: ₹60,000
- Monthly Obligations: ₹32,000
- **FOIR: 53.33%** ⚠️ Poor

## 🐛 Troubleshooting

### Issue: Reports not parsing correctly
- Ensure the HTML file is a valid CIBIL report
- Check that the report contains CIBIL score information
- Verify file format is HTML (.html or .htm)

### Issue: FOIR calculations seem incorrect
- Confirm monthly salary is entered correctly
- Check that all active obligations are identified
- Verify the salary amount includes all income sources

### Issue: App not loading
- Clear browser cache and refresh
- Check Node.js version (should be v16+)
- Try `npm install` again to ensure dependencies are installed

## 📞 Support & Feedback

For issues, suggestions, or improvements, please provide feedback through:
- Check the parsed data for accuracy
- Verify CIBIL score and obligations
- Review recommendations for financial health

## 📄 License

This project is open source and available for personal and educational use.

## 🎓 Financial Literacy

### Understanding FOIR
FOIR is a crucial metric used by lenders to:
- Assess loan eligibility
- Determine maximum loan amount
- Evaluate financial health
- Mitigate lending risk

### Tips for Better FOIR
1. **Pay down existing debt** - Reduces monthly obligations
2. **Increase income** - Higher salary improves ratio
3. **Avoid new loans** - Keeps obligations stable
4. **Maintain payment discipline** - Prevents defaults
5. **Use credit wisely** - Balance debt portfolio

---

**Made with ❤️ for financial wellness**

Last Updated: December 23, 2025
