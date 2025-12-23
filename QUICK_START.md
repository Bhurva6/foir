# FOIR Calculator - Quick Start Guide

## 🚀 Installation & Setup

### Step 1: Install Dependencies
```bash
cd /Users/bhurvasharma/foir
npm install
```

This will install all required packages:
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)

### Step 2: Start Development Server
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### Step 3: Build for Production
```bash
npm run build
```

The production-ready files will be generated in the `dist/` folder.

## 📖 Application Overview

### Main Components

1. **Header** - App branding and navigation
2. **File Upload** - Drag-and-drop or click to upload HTML CIBIL reports
3. **Salary Input** - Enter monthly income
4. **Single Report View** - Detailed analysis for one report
5. **Bulk Reports View** - Analysis for multiple reports with comparisons

### Key Features

#### Upload & Parse
- Single or multiple HTML CIBIL reports
- Up to 50 files at once
- Intelligent HTML parsing
- Automatic data extraction

#### Analysis
- CIBIL Score (0-900)
- FOIR Calculation (Fixed Obligations to Income Ratio)
- Credit Health Score
- Obligation Breakdown
- Risk Assessment

#### Visualization
- Circular progress indicators
- Risk level indicators
- Distribution charts
- Detailed tables
- Color-coded metrics

## 💻 Usage Examples

### Example 1: Single Report Analysis
1. Click the upload area
2. Select your CIBIL report HTML file
3. Enter your monthly salary (e.g., ₹50,000)
4. View your FOIR score and recommendations

### Example 2: Bulk Report Analysis
1. Select multiple reports (up to 50)
2. Enter your monthly salary
3. View individual and cumulative metrics
4. Sort reports by different criteria
5. Expand any report for details

## 🎯 FOIR Interpretation

| FOIR Range | Level | Meaning |
|-----------|-------|---------|
| < 30% | Excellent | Healthy financial position |
| 30-40% | Good | Moderate debt load |
| 40-50% | Fair | Significant obligations |
| > 50% | Poor | High financial strain |

## 🛠️ Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    },
  },
}
```

### Modify FOIR Categories
Edit `src/utils/parser.js` in the `categorizeFOIRRisk()` function

### Add New Card Components
Create new file in `src/components/YourComponent.jsx` and import in `SingleReportView.jsx`

## 📱 Responsive Design

The app works seamlessly on:
- 📱 Mobile (320px - 640px)
- 📱 Tablet (641px - 1024px)
- 💻 Desktop (1025px+)

## ⚡ Performance

- Lightweight (~50KB gzipped)
- Fast parsing with native APIs
- No external API calls
- Local browser processing
- Smooth 60fps animations

## 🔍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📊 Data Privacy

✅ All data processed locally  
✅ No cloud uploads  
✅ No data persistence  
✅ Session-based only  

## 🎨 UI Customization Ideas

### Add Dark Mode
- Create `src/contexts/ThemeContext.jsx`
- Add theme toggle in Header
- Modify CSS variables

### Add Export Feature
- Export reports as PDF
- Generate Excel sheets
- Create printable summaries

### Add More Report Types
- EXPERIAN reports
- EQUIFAX reports
- CRIF reports
- Multi-bureau reports

## 🐛 Common Issues & Solutions

### Issue: npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install
```

### Issue: Vite port already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Issue: Tailwind styles not loading
```bash
# Rebuild CSS
npm run build
npm run dev
```

## 📚 File Structure Explained

```
src/
├── components/          # React components
│   ├── Header.jsx      # Top navigation
│   ├── FileUpload.jsx  # Upload interface
│   ├── SalaryInput.jsx # Income input
│   ├── *View.jsx       # Analysis views
│   └── *Card.jsx       # Data display cards
├── utils/
│   └── parser.js       # HTML parsing & math
├── App.jsx             # Main component
├── index.css           # Global styles
└── main.jsx            # App entry point
```

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag 'dist' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📞 Need Help?

1. Check the README.md for detailed documentation
2. Review the component files for code comments
3. Check browser console for error messages
4. Verify CIBIL report format is correct

## 🎓 Learning Resources

- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com
- Lucide Icons: https://lucide.dev

---

**Happy analyzing! 📊**
