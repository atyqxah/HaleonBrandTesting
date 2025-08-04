# Pharmacy and BR PIC Comparison

## Comparison Date: August 4, 2025

### Reference Data (Source Data) - Complete Dataset
**Total Outlets:** 644 pharmacies across multiple detailers

#### Summary by Detailer:
- **AZRI:** 120 outlets
- **FAZ:** 96 outlets  
- **HILMI ZIKRI:** 115 outlets
- **IZATI:** 140 outlets
- **SHAKIRAH ASHAARI:** 75 outlets
- **THILAKA:** 54 outlets
- **UMMI:** 44 outlets
- **KHAIRUL:** 50 outlets
- **RAIHAN SYAHIRAH:** 72 outlets
- **VACANT 5:** 78 outlets (unassigned)

#### Key Outlets for Initial Verification:
| Outlet Name | Detailer In Charge |
|-------------|-------------------|
| AA PHARMACY - BANDAR KINRARA | AZRI |
| AA PHARMACY - BANDAR PUTERI PUCHONG | AZRI |
| GUARDIAN ENCORP STRAND MALL | HILMI ZIKRI |
| WATSONS - SUNWAY GIZA | HILMI ZIKRI |

### Admin Portal Data (https://br.haleonrewards.com/admin/pharmacy)
*Dataset contains 1000+ pharmacy records - use search functionality to locate specific outlets*

#### Priority Verification Table:
| Outlet Name | Expected BR PIC | Admin Portal BR PIC | Status | Notes |
|-------------|----------------|-------------------|---------|-------|
| AA PHARMACY - BANDAR KINRARA | AZRI | [ ] | [ ] Match / [ ] Mismatch | |
| AA PHARMACY - BANDAR PUTERI PUCHONG | AZRI | [ ] | [ ] Match / [ ] Mismatch | |
| GUARDIAN ENCORP STRAND MALL | HILMI ZIKRI | [ ] | [ ] Match / [ ] Mismatch | |
| WATSONS - SUNWAY GIZA | HILMI ZIKRI | [ ] | [ ] Match / [ ] Mismatch | |

#### Sample Random Verification (Select 10-15 outlets from different detailers):
| Outlet Name | Expected BR PIC | Admin Portal BR PIC | Status | Notes |
|-------------|----------------|-------------------|---------|-------|
| BIG PHARMACY - SUNWAY PYRAMID | AZRI | [ ] | [ ] Match / [ ] Mismatch | |
| CARING PHARMACY - SETIA ALAM | FAZ | [ ] | [ ] Match / [ ] Mismatch | |
| HEALTHLANE - KOTA DAMANSARA | HILMI ZIKRI | [ ] | [ ] Match / [ ] Mismatch | |
| WATSONS - CITY SQUARE JB | IZATI | [ ] | [ ] Match / [ ] Mismatch | |
| GUARDIAN SEREMBAN GATEWAY | SHAKIRAH ASHAARI | [ ] | [ ] Match / [ ] Mismatch | |
| ALPRO PHARMACY - BANDAR SERI PUTRA | THILAKA | [ ] | [ ] Match / [ ] Mismatch | |
| BIG PHARMACY - FARLIM | UMMI | [ ] | [ ] Match / [ ] Mismatch | |
| CARING PHARMACY - PAVILION KL | KHAIRUL | [ ] | [ ] Match / [ ] Mismatch | |
| SUNWAY MULTICARE - JOHOR JAYA | RAIHAN SYAHIRAH | [ ] | [ ] Match / [ ] Mismatch | |
| AA PHARMACY - AMPANG POINT | VACANT 5 | [ ] | [ ] Assigned / [ ] Still Vacant | Check if assigned |

### Discrepancies Found
*List any mismatches between the reference data and admin portal data*

- [ ] No discrepancies found
- [ ] Discrepancies found (list below):

### Confirmed Credentials
- **Admin ID:** `HaleonBrAdmin`
- **Password:** `Abcd123456`
- **Login URL:** https://br.haleonrewards.com/adminlogin

### Action Items
- [x] Verify login credentials - ✅ Confirmed
- [ ] Access admin portal at https://br.haleonrewards.com/admin/pharmacy
- [ ] Extract BR PIC data for the specified pharmacies
- [ ] Document any discrepancies
- [ ] Report findings to relevant stakeholders

### Manual Verification Steps (Large Dataset - 644 reference outlets vs 1000+ admin records)
1. Open https://br.haleonrewards.com/adminlogin
2. Enter credentials:
   - Admin ID: `HaleonBrAdmin`
   - Password: `Abcd123456`
3. Navigate to the pharmacy section
4. **IMPORTANT:** Use the search function to filter the large dataset:
   - Start with priority outlets: "AA PHARMACY - BANDAR KINRARA"
   - Then try sample outlets from different detailers
5. Open browser Developer Tools (F12) → Console tab
6. Copy and paste the extraction script from `extract-pharmacy-data.js`
7. The script will automatically check priority outlets and provide match analysis
8. Update this document with the extracted BR PIC data

### Large Dataset Strategy
- **Total Reference Data:** 644 outlets across 10 detailers
- **Focus on Priority Outlets:** Start with 4 key outlets for initial verification
- **Sample Testing:** Check 10 outlets from different detailers for broader validation
- **Automated Analysis:** Script compares expected vs found BR PIC and flags mismatches
- **Search Efficiently:** Use pharmacy chain names (GUARDIAN, WATSONS, CARING, etc.) to narrow results

### Detailer Distribution Analysis
- **IZATI (140 outlets)** - Largest assignment, mainly Johor region
- **AZRI (120 outlets)** - Second largest, mainly Selangor region  
- **HILMI ZIKRI (115 outlets)** - Third largest, mixed regions
- **FAZ (96 outlets)** - Fourth largest
- **VACANT 5 (78 outlets)** - Unassigned outlets that need attention
- **Others:** RAIHAN SYAHIRAH (72), SHAKIRAH ASHAARI (75), THILAKA (54), KHAIRUL (50), UMMI (44)
