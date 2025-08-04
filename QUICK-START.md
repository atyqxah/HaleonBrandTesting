# 🚀 Quick Start Guide - Pharmacy Data Comparison

## ✅ Solution Ready!

The comprehensive pharmacy data comparison solution is now implemented and ready to use.

## 🎯 Your Mission
Compare pharmacy data between the admin portal and reference data to verify that:
- **AA PHARMACY - BANDAR KINRARA** → should be assigned to **AZRI**
- **AA PHARMACY - BANDAR PUTERI PUCHONG** → should be assigned to **AZRI**
- And 5 other AA PHARMACY outlets → should all be assigned to **AZRI**

## 🚀 Fastest Way to Get Results (2 minutes)

### Step 1: Open the Tool
Open `pharmacy-comparison-tool.html` in your browser (double-click the file)

### Step 2: Follow the Visual Guide
The HTML tool provides:
- 📋 Step-by-step instructions
- 🔑 Login credentials (HaleonBrAdmin / Abcd123456)
- 📊 Ready-to-use extraction script
- 👁️ Sample results preview

### Step 3: Execute
1. Login to https://br.haleonrewards.com/adminlogin
2. Navigate to https://br.haleonrewards.com/admin/pharmacy
3. Open browser console (F12)
4. Copy-paste the script from the tool
5. Get instant results!

## 🤖 Alternative: Fully Automated (5 minutes)

If you prefer full automation:

```bash
# Install browsers (one-time setup)
npx playwright install chromium

# Run automated comparison
npm test
```

This will:
- ✅ Login automatically
- 📊 Extract all pharmacy data
- 🔍 Compare with reference data
- 📝 Generate detailed reports

## 📊 What You'll Get

The solution provides:

### Console Output
```
📊 COMPARISON RESULTS SUMMARY:
================================
✅ Matches: 5
❌ Mismatches: 1  
🔍 Not Found: 1
📋 Total Checked: 7

🎯 AA PHARMACY OUTLETS:
✅ AA PHARMACY - BANDAR KINRARA → Expected: AZRI | Found: AZRI
❌ AA PHARMACY - BANDAR PUTERI PUCHONG → Expected: AZRI | Found: FAZ
```

### Copy-Paste Report
```
| AA PHARMACY - BANDAR KINRARA | AZRI | AZRI | ✅ Match |
| AA PHARMACY - BANDAR PUTERI PUCHONG | AZRI | FAZ | ❌ Mismatch |
```

### Files Generated
- `pharmacy-comparison-results.json` - Raw data
- `pharmacy-comparison-automated-results.md` - Detailed report

## 🛠️ Files in This Solution

| File | Purpose | Usage |
|------|---------|-------|
| `pharmacy-comparison-tool.html` | **Main tool** - Browser-based guide | Open in browser, follow instructions |
| `tests/pharmacy-comparison.spec.js` | Automated Playwright test | `npm test` |
| `extract-pharmacy-data.js` | Manual console script | Copy-paste in browser console |
| `README.md` | Complete documentation | Reference guide |

## 🎯 Success Criteria

✅ **PASS:** All AA PHARMACY outlets are assigned to AZRI  
❌ **FAIL:** Any AA PHARMACY outlet has a different BR PIC assignment

## 🔧 If You Have Issues

1. **No data found?** → Use search function in admin portal ("AA PHARMACY")
2. **Script errors?** → Refresh page and try again
3. **Login issues?** → Check credentials are correct
4. **Large dataset?** → Filter by pharmacy chain first

## 📞 Quick Help

The `pharmacy-comparison-tool.html` file contains:
- 📋 Complete step-by-step instructions
- 🔧 Troubleshooting tips
- 👁️ Sample results preview
- 📊 Visual guidance

**Just open it in your browser and follow along!**

---

**🏁 Ready to start?** Open `pharmacy-comparison-tool.html` now!