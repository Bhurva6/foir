# 📊 FOIR Calculator - Complete Documentation

Welcome to the FOIR (Fixed Obligations to Income Ratio) Calculator application! This comprehensive guide covers everything you need to know.

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Features](#features)
4. [How to Use](#how-to-use)
5. [Understanding FOIR](#understanding-foir)
6. [Technical Details](#technical-details)
7. [Troubleshooting](#troubleshooting)
8. [FAQ](#faq)

---

## Overview

The FOIR Calculator is a modern web application designed to help individuals and financial professionals analyze credit health by calculating the Fixed Obligations to Income Ratio from CIBIL score reports.

### What Makes It Special

✨ **Instant Analysis** - Upload and get results in seconds  
✨ **Bulk Processing** - Handle up to 50 reports at once  
✨ **Beautiful UI** - Modern, smooth, and accessible interface  
✨ **Privacy First** - All processing happens locally, no uploads  
✨ **Comprehensive** - Visual indicators, breakdowns, and recommendations  

### Key Benefits

- 📈 Understand your financial position
- 💡 Get actionable recommendations
- 🔄 Compare multiple profiles
- 📊 Track financial health metrics
- 🎯 Plan better financial decisions

---

## Getting Started

### Installation

```bash
# Navigate to project directory
cd /Users/bhurvasharma/foir

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will automatically open at `http://localhost:3000`

### First Time Setup

1. **Prepare a CIBIL Report**
   - HTML format (.html or .htm)
   - Should contain CIBIL score and credit accounts
   - See sample at `public/sample-report.html`

2. **Launch the App**
   - Open `http://localhost:3000` in your browser
   - Should see upload interface

3. **Upload Your Report**
   - Drag and drop or click to upload
   - Enter your monthly salary
   - View your FOIR analysis

---

## Features

### 🎯 Core Features

#### 1. Single Report Analysis
- Extracts CIBIL score
- Identifies active obligations
- Calculates FOIR ratio
- Shows credit health
- Provides recommendations

**View includes:**
- CIBIL Score Card (0-900)
- FOIR Score Card
- Credit Health Indicator
- Monthly Income/Obligations/Available
- Detailed Obligations Table
- Breakdown by Type
- Risk Assessment
- Personalized Recommendations

#### 2. Bulk Report Analysis
- Upload up to 50 reports simultaneously
- Individual analysis for each person
- Cumulative metrics across all reports
- Sortable list (by name, FOIR, CIBIL)
- Expandable report details
- Distribution analysis
- Comparative insights

**Analytics include:**
- Average CIBIL score
- Total obligations count
- FOIR distribution
- Highest/Lowest FOIR identification
- Trend analysis
- Risk distribution

#### 3. CIBIL Score Visualization
- Circular progress indicator
- Color-coded rating (Excellent/Good/Fair/Poor)
- Score range display
- Category label

#### 4. FOIR Score Display
- Large percentage display
- Risk level indicator
- Description text
- Formula display

#### 5. Credit Health Indicator
- Health score (0-100%)
- Progress bar visualization
- Risk level indicator
- Optimal target display

#### 6. Obligations Breakdown
- Obligation type
- Outstanding balance
- Monthly EMI
- Status badge
- Total calculation
- Percentage of income

#### 7. Salary Input & Validation
- Numeric validation
- Range checking
- Error messages
- Real-time calculation update
- Currency formatting

#### 8. Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop enhancement
- Touch-friendly
- Flexible layouts

#### 9. Accessibility
- WCAG AA compliant
- Color not sole indicator
- Semantic HTML
- Keyboard navigation
- Clear labels
- Error descriptions

#### 10. Visual Design
- Modern glass morphism
- Gradient backgrounds
- Smooth animations
- Color-coded metrics
- Clear typography
- Consistent spacing

---

## How to Use

### Single Report Analysis

**Step-by-step:**

1. **Open the App**
   - Navigate to `http://localhost:3000`

2. **Upload Report**
   - Click upload area or drag file
   - Select your CIBIL report HTML file
   - Wait for parsing (usually instant)

3. **Enter Salary**
   - Enter your monthly income
   - Must be greater than 0
   - Currency: Indian Rupees (₹)

4. **Review Analysis**
   - Check CIBIL score and rating
   - Review FOIR percentage
   - See credit health score
   - Review individual obligations
   - Read recommendations

5. **Take Action**
   - Note the FOIR category
   - Understand obligations breakdown
   - Follow recommendations
   - Plan debt management

6. **Upload Another Report**
   - Click "Upload New Reports" button
   - Start fresh analysis

### Bulk Report Analysis

**For Multiple Reports:**

1. **Prepare Files**
   - Gather up to 50 HTML CIBIL reports
   - Ensure all are valid HTML files

2. **Bulk Upload**
   - Click upload area
   - Select multiple files or drag folder
   - System processes all files

3. **Enter Salary**
   - Enter monthly income
   - Same salary used for all reports
   - Can upload different salary groups separately

4. **Review Summary**
   - See total reports count
   - Check average metrics
   - Review cumulative FOIR
   - See distribution charts

5. **Analyze Individual Reports**
   - Click to expand each report
   - View individual metrics
   - See obligations breakdown
   - Review file information

6. **Sort & Filter**
   - Sort by name (alphabetical)
   - Sort by FOIR (high to low)
   - Sort by CIBIL score
   - Compare profiles easily

7. **Export Insights**
   - Screenshots for records
   - Note key findings
   - Share comparisons

---

## Understanding FOIR

### What is FOIR?

**Fixed Obligations to Income Ratio** (FOIR) is a financial metric that measures what percentage of your monthly income is committed to fixed financial obligations.

### Formula

```
FOIR = (Total Monthly Obligations / Monthly Salary) × 100
```

### Example Calculation

**Scenario:**
- Monthly Salary: ₹75,000
- Credit Card EMI: ₹1,500
- Personal Loan EMI: ₹8,500
- Home Loan EMI: ₹15,000
- Auto Loan EMI: ₹9,200
- **Total: ₹34,200**

**FOIR Calculation:**
```
FOIR = (34,200 / 75,000) × 100 = 45.6%
```

### FOIR Benchmarks

| FOIR Range | Category | What It Means | Lender Perspective |
|-----------|----------|---------------|--------------------|
| < 30% | 🟢 Excellent | Healthy financial position | Very good credit profile |
| 30-40% | 🔵 Good | Moderate debt load | Good profile, eligible for credit |
| 40-50% | 🟡 Fair | Significant obligations | Borderline, may require conditions |
| > 50% | 🔴 Poor | High financial strain | High risk, limited credit access |

### Why FOIR Matters

**For Personal Finance:**
- Shows financial capacity
- Indicates debt management
- Reflects financial health
- Guides spending decisions

**For Lenders:**
- Assesses loan eligibility
- Determines loan amount
- Sets interest rates
- Measures default risk

**For Banks:**
- Evaluates creditworthiness
- Calculates debt capacity
- Determines approval
- Manages portfolio risk

### Impact on Loan Applications

| FOIR | Loan Approval | Interest Rate | Max Loan Amount |
|-----|--------------|---------------|-----------------|
| < 30% | Very Likely | Lowest | Highest |
| 30-40% | Likely | Low | High |
| 40-50% | Possible | Medium | Medium |
| > 50% | Unlikely | High | Low/Declined |

### Improving Your FOIR

#### Strategy 1: Reduce Obligations
- Pay down existing loans
- Clear credit card balances
- Avoid taking new debt
- Refinance at lower rates

#### Strategy 2: Increase Income
- Seek salary increase
- Additional income sources
- Bonus optimization
- Side income

#### Strategy 3: Strategic Combinations
- Pay down while increasing income
- Prioritize high-rate debt
- Negotiate better terms
- Balance both approaches

### Real-World Examples

**Example 1: Healthy Profile**
```
Name: Priya Sharma
Salary: ₹60,000/month
Obligations: ₹15,000/month
FOIR: 25% ✅ Excellent
Status: Strong credit position, easily eligible for more credit
```

**Example 2: Average Profile**
```
Name: Amit Verma
Salary: ₹80,000/month
Obligations: ₹28,000/month
FOIR: 35% 👍 Good
Status: Decent position, can take moderate additional credit
```

**Example 3: Stressed Profile**
```
Name: Neha Singh
Salary: ₹50,000/month
Obligations: ₹28,000/month
FOIR: 56% ⚠️ Poor
Status: High burden, should focus on debt reduction before new credit
```

---

## Technical Details

### Technology Stack

**Frontend:**
- React 18 - UI framework
- Vite - Build tool
- Tailwind CSS - Styling
- Lucide React - Icons

**Parsing:**
- DOM Parser API - HTML parsing
- RegExp - Data extraction
- JavaScript - Calculations

**Performance:**
- Client-side processing
- Local storage optional
- No external APIs
- Fast calculations

### Project Structure

```
src/
├── components/           # React components
│   ├── Header.jsx       # App header
│   ├── FileUpload.jsx   # Upload interface
│   ├── SalaryInput.jsx  # Salary input
│   ├── SingleReportView.jsx # Single analysis
│   ├── BulkReportsView.jsx  # Bulk analysis
│   ├── CIBILScoreCard.jsx   # Score display
│   ├── FOIRCard.jsx         # FOIR display
│   ├── CreditHealthIndicator.jsx # Health
│   └── ObligationsTable.jsx      # Table
├── utils/
│   └── parser.js        # Parsing & calculations
├── App.jsx              # Main app
├── index.css            # Global styles
└── main.jsx             # Entry point
```

### How Data Flows

```
HTML Report Upload
    ↓
File Read as Text
    ↓
parseCIBILReport()
    ├→ Extract CIBIL Score (RegExp)
    ├→ Extract Name (RegExp)
    └→ Extract Obligations (Table/RegExp)
    ↓
Report Object
    ↓
User Enters Salary
    ↓
calculateFOIR()
    ↓
categorizeFOIRRisk()
    ↓
Display Results
    ├→ CIBIL Score Card
    ├→ FOIR Card
    ├→ Health Indicator
    └→ Obligations Table
```

### Data Processing

**Parsing Steps:**
1. Read HTML file as text
2. Create DOM from HTML string
3. Search for CIBIL score patterns
4. Extract customer name
5. Parse tables for obligations
6. Apply RegExp for amounts
7. Filter active accounts only
8. Estimate EMI if needed
9. Return structured report

**Calculation Steps:**
1. Sum all monthly EMIs
2. Divide by salary
3. Multiply by 100
4. Categorize result
5. Calculate health score

### Browser APIs Used

- `FileReader.readAsText()` - Read files
- `DOMParser` - Parse HTML
- `RegExp.exec()` - Pattern matching
- `Array.reduce()` - Data aggregation
- `JSON` - Data serialization

---

## Troubleshooting

### Common Issues & Solutions

#### Issue: Report Not Parsing

**Symptoms:**
- CIBIL score shows 0
- No obligations extracted
- Name shows "Unknown"

**Solutions:**
1. Verify it's a valid HTML file
2. Check file contains CIBIL score text
3. Ensure file is readable
4. Try sample report first
5. Check console for errors

```bash
# Validate HTML structure
file your-report.html
cat your-report.html | head -20
```

#### Issue: Incorrect FOIR Calculation

**Symptoms:**
- FOIR seems too high/low
- Available amount is negative
- Numbers don't match manually

**Solutions:**
1. Verify salary entered correctly
2. Check all obligations extracted
3. Confirm obligation amounts
4. Recalculate manually
5. Try with sample data

**Manual Verification:**
```
Expected: (34,200 / 75,000) × 100 = 45.6%
If different: Check salary input
```

#### Issue: Mobile Display Issues

**Symptoms:**
- Text overlaps on phone
- Buttons not clickable
- Layout breaks

**Solutions:**
1. Refresh browser (Ctrl+Shift+R)
2. Close and reopen browser
3. Try different browser
4. Check zoom level (100%)
5. Update browser to latest

#### Issue: Slow Performance

**Symptoms:**
- Uploading large files is slow
- FOIR calculation takes time
- Animations are stuttering

**Solutions:**
1. Check internet connection
2. Close other browser tabs
3. Restart browser
4. Clear browser cache
5. Check system resources

```bash
# Clear cache (Chrome)
# Settings → Privacy → Clear browsing data
```

#### Issue: Animations Not Smooth

**Symptoms:**
- Stuttering transitions
- Janky animations
- Low frame rate

**Solutions:**
1. Disable browser extensions
2. Check GPU acceleration
3. Update graphics drivers
4. Close resource-heavy apps
5. Restart browser

#### Issue: File Upload Not Working

**Symptoms:**
- Upload area not responding
- Files not accepted
- Browser shows error

**Solutions:**
1. Ensure browser supports drag-drop
2. Check file size < 10MB
3. Verify .html/.htm extension
4. Try click instead of drag
5. Check browser permissions

### Debug Mode

**Enable Debug Logging:**

In `src/utils/parser.js`, add:
```javascript
const DEBUG = true;

if (DEBUG) {
  console.log('Report:', report);
  console.log('Obligations:', obligations);
  console.log('FOIR:', foir);
}
```

**Check Console:**
```
F12 → Console Tab → Look for messages
```

**Common Console Errors:**
- `DOMParser is not defined` → Browser issue
- `Cannot read property 'text'` → File reading error
- `RegExp error` → HTML format issue

---

## FAQ

### General Questions

**Q: Is my data safe?**
A: Yes! All processing happens locally in your browser. No data is sent to any server or stored anywhere.

**Q: Can I upload PDF reports?**
A: Currently only HTML files are supported. You can convert PDFs to HTML using online tools.

**Q: How many reports can I upload at once?**
A: Maximum 50 reports per upload. You can upload multiple batches.

**Q: Is the app mobile-friendly?**
A: Yes! The app works on mobile, tablet, and desktop with responsive design.

**Q: Do I need an account?**
A: No account needed. Use it directly without registration.

**Q: Can I save my reports?**
A: Currently session-based. Take screenshots or note values before refreshing.

### FOIR & Finance Questions

**Q: What's a good FOIR?**
A: Below 40% is generally considered good. Lenders prefer below 50%.

**Q: Can FOIR exceed 100%?**
A: Yes, if monthly obligations exceed monthly salary. This is high risk.

**Q: How do I improve my FOIR?**
A: Pay down debt or increase income. Both reduce FOIR.

**Q: Does FOIR affect my credit score?**
A: FOIR itself doesn't affect CIBIL score, but the underlying obligations do.

**Q: Can I take a new loan with FOIR > 50%?**
A: Unlikely. Most lenders require FOIR < 50% for loan approval.

**Q: How often should I check my FOIR?**
A: Check after major debt repayment or income changes.

### Technical Questions

**Q: What browser do I use?**
A: Chrome, Firefox, Safari, or Edge (latest versions).

**Q: Can I use this offline?**
A: Not in current version, but could be enabled.

**Q: How accurate is the EMI estimation?**
A: Accurate within 5-10% based on standard assumptions.

**Q: Can I customize the calculations?**
A: Yes, edit `src/utils/parser.js` for custom logic.

**Q: Is there an API?**
A: The app uses internal APIs. Check `PARSER_API.md` for details.

### Support Questions

**Q: Who do I contact for help?**
A: Check README.md or review component comments.

**Q: Can I contribute improvements?**
A: Yes, fork and submit improvements.

**Q: Where are bugs reported?**
A: Check browser console (F12) for error messages.

**Q: Can I integrate with my system?**
A: The parser functions can be imported in other projects.

### Privacy & Security

**Q: Where is my data stored?**
A: Nowhere. Everything is processed locally and cleared on refresh.

**Q: Can anyone access my reports?**
A: No. Reports never leave your computer.

**Q: Is the app encrypted?**
A: Uses HTTPS when deployed. Local processing is always private.

**Q: What about cookies/tracking?**
A: No cookies, no tracking, no analytics.

---

## Tips & Tricks

### ✨ Pro Tips

1. **Bulk Analysis**
   - Upload all family members' reports
   - Compare financial health
   - Identify highest/lowest FOIR

2. **FOIR Tracking**
   - Screenshot your reports
   - Track monthly FOIR changes
   - Monitor debt paydown progress

3. **Loan Planning**
   - Calculate ideal FOIR before applying
   - Use to assess loan affordability
   - Plan debt repayment timeline

4. **Multiple Scenarios**
   - Test different salary amounts
   - Simulate loan impact on FOIR
   - Plan income goals

### 🎯 Best Practices

1. **Accurate Data**
   - Ensure all obligations are active
   - Include all income sources
   - Check report is recent

2. **Regular Review**
   - Monthly FOIR check
   - After loan payoff
   - Upon salary change
   - Before new credit

3. **Action Plan**
   - Note down recommendations
   - Set debt reduction goals
   - Track progress monthly
   - Celebrate improvements

4. **Financial Health**
   - Keep FOIR below 40%
   - Diversify income
   - Emergency fund maintenance
   - Regular financial review

---

## Resources

### Internal Documentation
- `README.md` - Project overview
- `QUICK_START.md` - Setup guide
- `TESTING_GUIDE.md` - Test scenarios
- `PARSER_API.md` - API documentation

### External Resources
- CIBIL Official: https://www.cibil.com
- Financial Education: https://www.rbi.org.in
- Loan Calculators: https://www.sbi.co.in

### Tools & Utilities
- HTML to PDF: https://html2pdf.com
- JSON Viewer: https://jsoncrack.com
- Color Palette: https://www.tailwindcss.com

---

## Conclusion

The FOIR Calculator is your personal financial analysis tool. Use it to:
- Understand your financial position
- Make informed credit decisions
- Track financial progress
- Plan better financial future

### Next Steps

1. ✅ Install and run the app
2. ✅ Upload your CIBIL report
3. ✅ Review your FOIR
4. ✅ Follow recommendations
5. ✅ Monitor regularly

### Happy Analyzing! 📊

---

**Last Updated: December 23, 2025**  
**Version: 1.0.0**  
**Made with ❤️ for financial wellness**
