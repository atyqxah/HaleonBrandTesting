# Haleon Pharmacy Data Comparison Tool

This repository contains automated tools to compare pharmacy data between the Haleon admin portal and reference data to verify BR PIC (detailer) assignments.

## 🎯 Objective

Compare pharmacy names and BR PIC assignments between:
- **Admin Portal:** https://br.haleonrewards.com/admin/pharmacy
- **Reference Data:** Expected BR PIC assignments for specific outlets

## 🔑 Credentials

- **Login URL:** https://br.haleonrewards.com/adminlogin
- **Admin ID:** `HaleonBrAdmin`
- **Password:** `Abcd123456`

## 📋 Reference Data (Priority Outlets)

| Outlet Name | Expected BR PIC |
|-------------|----------------|
| AA PHARMACY - BANDAR KINRARA | AZRI |
| AA PHARMACY - BANDAR PUTERI PUCHONG | AZRI |
| AA PHARMACY - BANDAR SUNWAY | AZRI |
| AA PHARMACY - BUKIT JALIL | AZRI |
| AA PHARMACY - KELANA JAYA | AZRI |
| AA PHARMACY - MERANTI JAYA | AZRI |
| AA PHARMACY - PJ OLD TOWN | AZRI |

## 🚀 Quick Start - Browser Tool (Recommended)

The easiest way to run the comparison:

1. **Open the tool:** Open `pharmacy-comparison-tool.html` in your browser
2. **Follow the guide:** The HTML tool provides step-by-step instructions
3. **Run the script:** Copy the provided script and run it in the admin portal console
4. **Get results:** View detailed comparison results instantly

## 🤖 Automated Testing (Playwright)

For automated testing with Playwright:

### Prerequisites

```bash
npm install
npx playwright install chromium
```

### Run Tests

```bash
# Run the comparison test
npm test

# Run with UI (interactive mode)
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed

# View test results
npm run report
```

### Test Files

- `tests/pharmacy-comparison.spec.js` - Main comparison test
- `playwright.config.js` - Playwright configuration
- `extract-pharmacy-data.js` - Manual extraction script

## 📊 Output Files

The tools generate several output files:

- `pharmacy-comparison-results.json` - Raw comparison data
- `pharmacy-comparison-automated-results.md` - Markdown report
- `pharmacy-comparison.md` - Manual comparison template

## 🔍 How It Works

### Data Extraction Process

1. **Login:** Authenticate with the admin portal
2. **Navigate:** Go to the pharmacy administration page
3. **Extract:** Parse tables and cards to find pharmacy data
4. **Identify:** Match outlet names with BR PIC assignments
5. **Compare:** Check against reference data
6. **Report:** Generate detailed comparison results

### Matching Logic

The tool uses multiple matching strategies:
- **Exact match:** Direct string comparison
- **Partial match:** Substring matching for formatting differences
- **Component match:** Match key words (pharmacy name, location)

### Data Sources Checked

- HTML tables with pharmacy data
- Card/list layouts
- Various element types and selectors
- Multiple page structures

## 📝 Manual Process

If you prefer manual verification:

1. Login to the admin portal
2. Navigate to pharmacy section
3. Search for specific outlets (use "AA PHARMACY" filter)
4. Compare BR PIC assignments with reference data
5. Document matches/mismatches

## 🔧 Troubleshooting

### Common Issues

**No data found:**
- Ensure you're on the correct pharmacy admin page
- Check if the page is fully loaded
- Try using search filters

**Partial results:**
- Use search function to filter to specific chains
- Break down large datasets into smaller searches
- Check pagination controls

**Browser automation issues:**
- Clear browser cache and cookies
- Disable browser extensions
- Try incognito/private mode

### Large Dataset Handling

The admin portal may contain 1000+ records:

1. **Use Search:** Filter by pharmacy chain ("AA PHARMACY", "GUARDIAN")
2. **Pagination:** Process multiple pages if available
3. **Region Filters:** Use location-based filters if available
4. **Batch Processing:** Run multiple searches for different criteria

## 📈 Expected Results

### Success Criteria

- All AA PHARMACY outlets should be assigned to **AZRI**
- Other outlets should match their designated BR PIC
- No missing assignments for active outlets

### Sample Output

```
📊 COMPARISON RESULTS SUMMARY:
================================
✅ Matches: 5
❌ Mismatches: 1  
🔍 Not Found: 1
📋 Total Checked: 7
```

## 🔄 Continuous Monitoring

### Regular Checks

- Run comparison weekly to catch assignment changes
- Monitor for new outlet additions
- Verify after system updates

### Automation Integration

- Integrate with CI/CD pipelines
- Set up scheduled runs
- Alert on mismatches

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review the HTML tool instructions
3. Examine console output for errors
4. Contact the system administrator

## 🔒 Security Notes

- Credentials are for testing purposes only
- Do not commit credentials to public repositories
- Use environment variables for sensitive data
- Follow company security policies

## 📚 File Structure

```
├── pharmacy-comparison-tool.html          # Browser-based tool (recommended)
├── tests/pharmacy-comparison.spec.js      # Playwright automated test
├── extract-pharmacy-data.js               # Manual extraction script
├── pharmacy-comparison.md                 # Manual comparison template
├── playwright.config.js                  # Test configuration
├── package.json                           # Dependencies and scripts
└── README.md                             # This file
```

## 🚀 Getting Started

1. **Clone the repository**
2. **Open `pharmacy-comparison-tool.html`** in your browser
3. **Follow the step-by-step instructions**
4. **Run the comparison and review results**

The browser tool is the fastest way to get started and requires no additional setup!