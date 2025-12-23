# Parser API Documentation

## Overview

The parser module (`src/utils/parser.js`) provides functions to extract financial data from HTML CIBIL score reports and calculate FOIR metrics.

## Functions

### `parseCIBILReport(htmlContent)`

Parses HTML content from a CIBIL report and extracts relevant financial information.

**Parameters:**
- `htmlContent` (string): HTML content of the CIBIL report

**Returns:**
```javascript
{
  cibilScore: number,      // CIBIL score (0-900)
  name: string,           // Customer name
  obligations: Array,     // Array of obligation objects
  reportDate: string,     // ISO date string of report date
  fileName?: string       // File name (added by App component)
}
```

**Example:**
```javascript
const report = parseCIBILReport(htmlContent);
console.log(report.cibilScore);      // 742
console.log(report.name);            // "Rajesh Kumar"
console.log(report.obligations);     // [...]
```

**Supported Report Formats:**
- Standard CIBIL HTML reports
- Custom HTML with table structure
- Reports with embedded CSS/JavaScript

**CIBIL Score Detection Patterns:**
1. `/Score\s*[:=]?\s*(\d{3})/i` - "Score: 742"
2. `/CIBIL Score\s*[:=]?\s*(\d{3})/i` - "CIBIL Score = 742"
3. `/(\d{3})\s*(?:out of|\/)\s*900/i` - "742 out of 900"
4. `/(?:Your\s+)?Score\s*[:=]?\s*(\d{3})/i` - "Your Score: 742"

**Name Detection Patterns:**
1. `/Name\s*[:=]?\s*([^\n<]+)/i` - "Name: Rajesh Kumar"
2. `/Dear\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/` - "Dear Rajesh Kumar"

---

### `calculateFOIR(totalMonthlyObligation, monthlySalary)`

Calculates the Fixed Obligations to Income Ratio.

**Parameters:**
- `totalMonthlyObligation` (number): Total monthly obligations in rupees
- `monthlySalary` (number): Monthly salary in rupees

**Returns:**
- `number`: FOIR percentage (0-100+)

**Formula:**
```
FOIR = (totalMonthlyObligation / monthlySalary) × 100
```

**Example:**
```javascript
const foir = calculateFOIR(34200, 75000);
console.log(foir);  // 45.6
```

**Edge Cases:**
- Returns 0 if salary ≤ 0
- Can exceed 100% if obligations > salary
- Handles floating-point precision

---

### `categorizeFOIRRisk(foir)`

Categorizes FOIR value into risk levels with recommendations.

**Parameters:**
- `foir` (number): FOIR percentage value

**Returns:**
```javascript
{
  level: string,           // 'Excellent', 'Good', 'Fair', 'Poor'
  color: string,          // CSS class name or color identifier
  description: string     // Human-readable description
}
```

**FOIR Ranges:**
| FOIR | Level | Color | Description |
|-----|-------|-------|-------------|
| < 30% | Excellent | success | Low financial burden |
| 30-40% | Good | info | Moderate financial burden |
| 40-50% | Fair | warning | Significant financial burden |
| > 50% | Poor | danger | High financial burden |

**Example:**
```javascript
const risk = categorizeFOIRRisk(45.6);
console.log(risk);
// {
//   level: 'Fair',
//   color: 'warning',
//   description: 'Significant financial burden'
// }
```

---

### Internal Functions (Advanced)

#### `extractObligations(doc, htmlContent)`

Extracts all active financial obligations from parsed HTML.

**Returns:**
```javascript
[
  {
    type: string,                    // 'Credit Card', 'Personal Loan', etc.
    status: string,                  // 'Active' or 'Active (Default)'
    balance: number,                 // Outstanding balance
    monthlyObligation: number,       // Estimated monthly payment
    emi: number                      // Equated Monthly Installment
  },
  // ... more obligations
]
```

**Obligation Types Detected:**
- Credit Card
- Personal Loan
- Home Loan
- Auto Loan / Car Loan / Vehicle Loan
- Business Loan

**Status Filtering:**
- Only returns "Active" or "Active (Default)" accounts
- Excludes "Closed" or "Paid" accounts
- Maximum 50 obligations per report

---

#### `parseObligationRow(rowText)`

Parses a single table row to extract obligation information.

**Parameters:**
- `rowText` (string): Text content of a table row

**Returns:**
```javascript
{
  type: string,
  status: string,
  balance: number,
  monthlyObligation: number,
  emi: number
} | null
```

**Returns null if:**
- Row is a header row
- No amount found
- Account is not active

---

#### `parseAmount(str)`

Extracts numeric amount from string with currency symbols and separators.

**Parameters:**
- `str` (string): String containing amount (e.g., "₹45,000.50")

**Returns:**
- `number`: Parsed amount

**Supported Formats:**
- `₹45,000` → 45000
- `$45,000.50` → 45000.50
- `45000` → 45000
- `45,000.50` → 45000.50

---

#### `estimateMonthlyObligation(balance)`

Estimates monthly EMI based on outstanding balance.

**Parameters:**
- `balance` (number): Outstanding balance in rupees

**Returns:**
- `number`: Estimated monthly EMI

**Assumptions:**
- Tenure: 60 months
- Annual Interest Rate: 12%
- Uses standard EMI formula

**Formula:**
```
r = 12% / 12 = 0.01 (monthly rate)
n = 60 (months)
EMI = P × r × (1+r)^n / ((1+r)^n - 1)
```

**Example:**
```javascript
const emi = estimateMonthlyObligation(250000);
console.log(emi);  // ~5,572.04
```

---

#### `cleanTypeName(name)`

Cleans and standardizes obligation type names.

**Parameters:**
- `name` (string): Raw obligation type name

**Returns:**
- `string`: Cleaned type name

**Processing:**
- Removes numbers
- Removes special characters
- Trims whitespace
- Returns "Loan" if empty

**Example:**
```javascript
cleanTypeName("Credit Card 2 [Active]");
// "Credit Card"
```

---

#### `cleanStatus(status)`

Standardizes account status values.

**Parameters:**
- `status` (string): Raw status text

**Returns:**
- `string`: 'Active', 'Active (Default)', or 'Closed'

**Mapping:**
- Contains "active" + "default" → 'Active (Default)'
- Contains "active" → 'Active'
- Anything else → 'Closed'

---

## Data Flow

```
HTML CIBIL Report
       ↓
parseCIBILReport()
       ↓
├─→ extractCIBILScore()
├─→ extractName()
└─→ extractObligations()
       ↓
├─→ parseObligationRow()
├─→ parseAmount()
└─→ estimateMonthlyObligation()
       ↓
Report Object {
  cibilScore,
  name,
  obligations,
  reportDate
}
       ↓
calculateFOIR()
       ↓
categorizeFOIRRisk()
       ↓
Risk Category
```

---

## Error Handling

### Parser Resilience

The parser is designed to handle various edge cases:

1. **Missing CIBIL Score**
   - Returns 0
   - Continues processing obligations

2. **Missing Name**
   - Returns "Unknown"
   - Continues processing

3. **Invalid HTML**
   - Gracefully handled by DOMParser
   - Returns empty obligations array

4. **Malformed Numbers**
   - Returns 0 from parseAmount()
   - Skips invalid obligations

5. **No Active Obligations**
   - Returns empty array
   - FOIR calculates as 0

### Usage Example

```javascript
try {
  const report = parseCIBILReport(htmlContent);
  
  if (!report.cibilScore) {
    console.warn('Could not extract CIBIL score');
  }
  
  if (report.obligations.length === 0) {
    console.warn('No active obligations found');
  }
  
  const foir = calculateFOIR(
    report.obligations.reduce((sum, o) => sum + o.emi, 0),
    monthlySalary
  );
} catch (error) {
  console.error('Parsing error:', error);
}
```

---

## Performance Considerations

### Parsing Speed
- Single report: ~50-100ms
- 50 reports: ~2.5-5s total
- Optimized with early filtering

### Memory Usage
- Per report: ~10-20KB
- 50 reports: ~500KB-1MB
- Obligations limited to 50 max

### Optimization Techniques
1. Early filtering of inactive accounts
2. Limited obligation count (max 50)
3. String pooling for obligation types
4. RegExp reuse in loops

---

## Testing

### Unit Test Examples

```javascript
// Test FOIR Calculation
test('calculateFOIR', () => {
  expect(calculateFOIR(30000, 100000)).toBe(30);
  expect(calculateFOIR(50000, 100000)).toBe(50);
  expect(calculateFOIR(0, 100000)).toBe(0);
});

// Test Risk Categorization
test('categorizeFOIRRisk', () => {
  expect(categorizeFOIRRisk(20).level).toBe('Excellent');
  expect(categorizeFOIRRisk(35).level).toBe('Good');
  expect(categorizeFOIRRisk(45).level).toBe('Fair');
  expect(categorizeFOIRRisk(60).level).toBe('Poor');
});

// Test Amount Parsing
test('parseAmount', () => {
  expect(parseAmount('₹45,000')).toBe(45000);
  expect(parseAmount('45000.50')).toBe(45000.50);
  expect(parseAmount('invalid')).toBe(0);
});
```

---

## Integration Example

```javascript
import { parseCIBILReport, calculateFOIR, categorizeFOIRRisk } from './utils/parser'

// In React component
const [report, setReport] = useState(null)

const handleFileUpload = async (file) => {
  const html = await file.text()
  const parsedReport = parseCIBILReport(html)
  setReport(parsedReport)
}

const calculateMetrics = (monthlySalary) => {
  if (!report) return null
  
  const totalObligation = report.obligations.reduce(
    (sum, ob) => sum + ob.emi,
    0
  )
  
  const foir = calculateFOIR(totalObligation, monthlySalary)
  const risk = categorizeFOIRRisk(foir)
  
  return { totalObligation, foir, risk }
}
```

---

## Limitations

1. **HTML Parsing Only**
   - PDF/Image reports not supported
   - Requires valid HTML format

2. **Accuracy**
   - Depends on report structure
   - EMI estimated if not provided
   - May miss non-standard formats

3. **Obligation Types**
   - Limited to common types
   - Custom loan types may not extract

4. **Amount Extraction**
   - Only detects standard formats
   - May miss non-numeric text

---

## Future Enhancements

- [ ] PDF report support
- [ ] OCR for scanned reports
- [ ] Multi-currency support
- [ ] Custom obligation types
- [ ] Machine learning for format detection
- [ ] Historical data tracking
- [ ] Trend analysis
- [ ] API integration with credit bureaus

---

## Support & Issues

For parser issues or improvements:
1. Check the HTML report format
2. Verify CIBIL score is present
3. Review console logs for errors
4. Test with sample report
5. Check for unsupported formats

---

**Last Updated: December 23, 2025**
