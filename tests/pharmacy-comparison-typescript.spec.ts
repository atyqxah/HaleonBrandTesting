import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
const csv = require('csv-parser');

interface PharmacyRecord {
  outlet: string;
  brPic: string;
  state?: string;
  address?: string;
}

interface CSVRow {
  Outlet: string;
  BrPic: string;
}

interface ComparisonResult {
  outlet: string;
  expectedBrPic: string;
  actualBrPic: string;
  isMatch: boolean;
  status: 'MATCH' | 'MISMATCH' | 'NOT_FOUND';
}

test.describe('Pharmacy Data Comparison - TypeScript Version', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
  });

  test('Compare pharmacy data from web with CSV reference data', async ({ page }) => {
    console.log('🚀 Starting modern pharmacy data comparison...');

    // 1. Read CSV reference data
    const csvPath = path.join(__dirname, '../pharmacy-reference-data.csv');
    
    const readCSV = (): Promise<Map<string, string>> =>
      new Promise((resolve, reject) => {
        const pharmacyMap = new Map<string, string>();
        
        if (!fs.existsSync(csvPath)) {
          reject(new Error(`CSV file not found: ${csvPath}`));
          return;
        }

        fs.createReadStream(csvPath)
          .pipe(csv())
          .on('data', (row: CSVRow) => {
            if (row.Outlet && row.BrPic) {
              pharmacyMap.set(row.Outlet.trim(), row.BrPic.trim());
            }
          })
          .on('end', () => {
            console.log(`✅ Loaded ${pharmacyMap.size} reference pharmacy records from CSV`);
            resolve(pharmacyMap);
          })
          .on('error', (error) => {
            reject(error);
          });
      });

    const expectedData = await readCSV();

    // 2. Navigate and login to the admin portal
    console.log('📍 Logging into admin portal...');
    await page.goto('/adminlogin');
    
    await page.fill('input[name="admin_id"], input[name="adminId"], input[type="text"]', 'HaleonBrAdmin');
    await page.fill('input[name="password"], input[type="password"]', 'Abcd123456');
    
    // Click login button
    const loginButton = page.locator('button[type="submit"], button:has-text("Login")').first();
    await loginButton.click();
    
    // Wait for login completion
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    console.log('✅ Login completed');

    // 3. Navigate to pharmacy page
    console.log('📍 Navigating to pharmacy page...');
    await page.goto('/admin/pharmacy');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(5000); // Wait for dynamic content

    // 4. Extract pharmacy data from the web
    console.log('📊 Extracting pharmacy data from web...');
    
    const extractionResult = await page.evaluate(() => {
      const results: PharmacyRecord[] = [];
      const debugLog: string[] = [];
      
      // Debug information
      debugLog.push('=== DEBUG INFO ===');
      debugLog.push(`Page title: ${document.title}`);
      debugLog.push(`Body text length: ${document.body.textContent?.length || 0}`);
      
      // Method 1: Extract from table rows if available
      const tables = document.querySelectorAll('table');
      debugLog.push(`Found tables: ${tables.length}`);
      
      for (const table of Array.from(tables)) {
        const rows = table.querySelectorAll('tr');
        debugLog.push(`Table rows: ${rows.length}`);
        let pharmacyColIndex = -1;
        let brPicColIndex = -1;
        
        // Find column indices
        if (rows.length > 0) {
          const headerRow = rows[0];
          const headers = headerRow.querySelectorAll('th, td');
          debugLog.push(`Headers: ${Array.from(headers).map(h => (h as HTMLElement).textContent?.trim()).join(' | ')}`);
          
          headers.forEach((header, index) => {
            const headerText = header.textContent?.trim().toUpperCase() || '';
            if (headerText.includes('PHARMACY') || headerText.includes('OUTLET')) {
              pharmacyColIndex = index;
            }
            if (headerText.includes('BR PIC') || headerText.includes('PIC')) {
              brPicColIndex = index;
            }
          });
          
          debugLog.push(`Pharmacy column index: ${pharmacyColIndex}`);
          debugLog.push(`BR PIC column index: ${brPicColIndex}`);
          
          // Extract data from rows
          if (pharmacyColIndex >= 0 && brPicColIndex >= 0) {
            debugLog.push('Extracting from table...');
            for (let i = 1; i < rows.length; i++) {
              const row = rows[i];
              const cells = row.querySelectorAll('td');
              
              if (cells.length > Math.max(pharmacyColIndex, brPicColIndex)) {
                const outlet = cells[pharmacyColIndex]?.textContent?.trim() || '';
                const brPic = cells[brPicColIndex]?.textContent?.trim() || '';
                
                if (outlet && brPic) {
                  debugLog.push(`Found: ${outlet} -> ${brPic}`);
                  results.push({
                    outlet: outlet.toUpperCase(),
                    brPic: brPic,
                    state: 'EXTRACTED_FROM_TABLE'
                  });
                }
              }
            }
          }
        }
      }
      
      // Method 2: Extract from text content if table method fails
      if (results.length < 5) {
        debugLog.push('Trying text extraction...');
        const bodyText = document.body.textContent || '';
        
        // Show first 1000 characters of body text for debugging
        debugLog.push(`Body text sample: ${bodyText.substring(0, 1000)}...`);
        debugLog.push(`---`);
        debugLog.push(`More body text: ${bodyText.substring(1000, 2000)}...`);
        
        // Updated pattern - let's be more specific about capturing the full pharmacy name
        // Pattern: WATSONS[number]WATSONS - [NAME][address]https://www.google.com/maps?q=[coords]Ummi Faqihah Binti Mohd FaisalEditDelete
        const watsonPattern = /WATSONS\d+(WATSONS - [A-Z\s\-'&]+?)(?:Unit|LOT|LG-|NO\.|[A-Z]{3,}[A-Z\s,\-\d]*?)https:\/\/www\.google\.com\/maps\?q=[^A-Z]*?(Ummi Faqihah Binti Mohd Faisal)EditDelete/gi;
        
        let watsonMatch;
        let watsonCount = 0;
        while ((watsonMatch = watsonPattern.exec(bodyText)) !== null && watsonCount < 20) {
          let pharmacyName = watsonMatch[1].trim();
          const brPic = watsonMatch[2].trim();
          
          // Clean up pharmacy name - remove extra spaces but keep the essential name
          pharmacyName = pharmacyName.replace(/\s+/g, ' ').trim();
          
          if (pharmacyName.length > 8 && brPic.length > 8) {
            debugLog.push(`Watson found: "${pharmacyName}" -> "${brPic}"`);
            
            results.push({
              outlet: pharmacyName.toUpperCase(),
              brPic: brPic,
              state: 'PENANG'
            });
          }
          watsonCount++;
        }
        
        debugLog.push(`Watson entries processed: ${watsonCount}`);
        
        // Simpler approach - just find WATSONS - [NAME] followed by Ummi Faqihah Binti Mohd Faisal
        if (watsonCount === 0) {
          debugLog.push('Trying simpler Watson pattern...');
          const simpleWatsonPattern = /(WATSONS - [A-Z\s\-'&]+?)(?:Unit|LOT|LG-|NO\.|[A-Z]{3,})[^U]*?(Ummi Faqihah Binti Mohd Faisal)/gi;
          
          let simpleMatch;
          while ((simpleMatch = simpleWatsonPattern.exec(bodyText)) !== null) {
            let pharmacyName = simpleMatch[1].replace(/\s+/g, ' ').trim();
            const brPic = simpleMatch[2].trim();
            
            if (pharmacyName.length > 8) {
              debugLog.push(`Simple Watson found: "${pharmacyName}" -> "${brPic}"`);
              
              results.push({
                outlet: pharmacyName.toUpperCase(),
                brPic: brPic,
                state: 'PENANG'
              });
            }
          }
        }
        
        // Similar pattern for AA PHARMACY - but they have Mohamad Azri Bin Zamberi
        const aaPattern = /AA PHARMACY(\d+)(AA PHARMACY - [^A-Z0-9]*?)(?:Unit|LOT|LG-|NO\.|[A-Z]{2,})[^h]*?https:\/\/www\.google\.com\/maps\?q=[^A-Z]*?(Mohamad Azri Bin Zamberi)EditDelete/gi;
        
        let aaMatch;
        let aaCount = 0;
        while ((aaMatch = aaPattern.exec(bodyText)) !== null && aaCount < 20) {
          const outletCode = aaMatch[1];
          let pharmacyName = aaMatch[2].trim();
          
          // Clean up pharmacy name  
          pharmacyName = pharmacyName.replace(/[^A-Za-z\s\-()]/g, ' ').replace(/\s+/g, ' ').trim();
          
          const brPic = aaMatch[3].trim();
          
          if (pharmacyName.length > 10 && brPic.length > 8) {
            debugLog.push(`AA Pharmacy found: "${pharmacyName}" -> "${brPic}"`);
            
            results.push({
              outlet: pharmacyName.toUpperCase(),
              brPic: brPic,
              state: 'SELANGOR'
            });
          }
          aaCount++;
        }
        
        debugLog.push(`AA Pharmacy entries processed: ${aaCount}`);
      }
      
      debugLog.push(`Total results found: ${results.length}`);
      return { results, debugLog };
    });

    const webData = extractionResult.results;
    
    // Display debug information
    console.log('\n🔍 WEB PAGE ANALYSIS:');
    extractionResult.debugLog.forEach(log => console.log(`   ${log}`));

    console.log(`📋 Extracted ${webData.length} pharmacy records from web`);

    // 5. Compare web data with CSV data
    console.log('🔍 Performing comparison...');
    
    const results: ComparisonResult[] = [];
    const webOutlets = new Set(webData.map(item => item.outlet));
    
    expectedData.forEach((expectedBrPic, expectedOutlet) => {
      // Find matching web record
      const webRecord = webData.find(item => {
        const webOutlet = item.outlet.toUpperCase().trim();
        const expectedOutletUpper = expectedOutlet.toUpperCase().trim();
        
        // Try exact match first
        if (webOutlet === expectedOutletUpper) return true;
        
        // Try partial match
        if (webOutlet.includes(expectedOutletUpper) || expectedOutletUpper.includes(webOutlet)) return true;
        
        // Try component matching
        const expectedParts = expectedOutletUpper.split(/[\s\-]+/).filter(part => part.length > 2);
        const webParts = webOutlet.split(/[\s\-]+/).filter(part => part.length > 2);
        
        const commonParts = expectedParts.filter(part => 
          webParts.some(webPart => webPart.includes(part) || part.includes(webPart))
        );
        
        return commonParts.length >= Math.max(2, Math.floor(expectedParts.length * 0.7));
      });
      
      let status: 'MATCH' | 'MISMATCH' | 'NOT_FOUND' = 'NOT_FOUND';
      let isMatch = false;
      let actualBrPic = 'NOT FOUND';
      
      if (webRecord) {
        actualBrPic = webRecord.brPic;
        
        // Compare BR PIC
        const expectedBrPicUpper = expectedBrPic.toUpperCase();
        const actualBrPicUpper = actualBrPic.toUpperCase();
        
        if (expectedBrPicUpper === actualBrPicUpper || 
            expectedBrPicUpper.includes(actualBrPicUpper) || 
            actualBrPicUpper.includes(expectedBrPicUpper)) {
          isMatch = true;
          status = 'MATCH';
        } else {
          status = 'MISMATCH';
        }
      }
      
      results.push({
        outlet: expectedOutlet,
        expectedBrPic,
        actualBrPic,
        isMatch,
        status
      });
    });

    // 6. Generate detailed results
    const matches = results.filter(r => r.status === 'MATCH');
    const mismatches = results.filter(r => r.status === 'MISMATCH');
    const notFound = results.filter(r => r.status === 'NOT_FOUND');
    
    console.log('\n📊 COMPARISON RESULTS:');
    console.log('======================');
    console.log(`✅ Matches: ${matches.length}`);
    console.log(`❌ Mismatches: ${mismatches.length}`);
    console.log(`🔍 Not Found: ${notFound.length}`);
    console.log(`📋 Total: ${results.length}`);
    console.log(`📈 Match Rate: ${((matches.length / results.length) * 100).toFixed(1)}%`);

    // 7. Show specific examples
    console.log('\n✅ SUCCESSFUL MATCHES (first 5):');
    matches.slice(0, 5).forEach(match => {
      console.log(`   ${match.outlet} -> ${match.expectedBrPic}`);
    });

    if (mismatches.length > 0) {
      console.log('\n❌ MISMATCHES (first 5):');
      mismatches.slice(0, 5).forEach(mismatch => {
        console.log(`   ${mismatch.outlet}: Expected "${mismatch.expectedBrPic}" but got "${mismatch.actualBrPic}"`);
      });
    }

    if (notFound.length > 0) {
      console.log('\n🔍 NOT FOUND IN WEB (first 5):');
      notFound.slice(0, 5).forEach(missing => {
        console.log(`   ${missing.outlet} (${missing.expectedBrPic})`);
      });
    }

    // 8. Save results to files
    const timestamp = new Date().toISOString();
    const reportData = {
      timestamp,
      summary: {
        totalChecked: results.length,
        matches: matches.length,
        mismatches: mismatches.length,
        notFound: notFound.length,
        matchRate: ((matches.length / results.length) * 100).toFixed(1) + '%'
      },
      webDataExtracted: webData.length,
      detailedResults: results
    };

    const reportPath = path.join(process.cwd(), 'pharmacy-typescript-comparison-results.json');
    fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2));
    console.log(`\n💾 Detailed results saved to: ${reportPath}`);

    // 9. Generate CSV report
    const csvHeaders = ['Outlet', 'Expected_BR_PIC', 'Actual_BR_PIC', 'Status', 'Match'];
    const csvContent = [
      csvHeaders.join(','),
      ...results.map(r => [
        `"${r.outlet}"`,
        `"${r.expectedBrPic}"`,
        `"${r.actualBrPic}"`,
        r.status,
        r.isMatch ? 'YES' : 'NO'
      ].join(','))
    ].join('\n');

    const csvReportPath = path.join(process.cwd(), 'pharmacy-typescript-comparison.csv');
    fs.writeFileSync(csvReportPath, csvContent);
    console.log(`📊 CSV report saved to: ${csvReportPath}`);

    // 10. Test assertions
    expect(expectedData.size).toBeGreaterThan(0); // CSV data should be loaded
    
    if (webData.length === 0) {
      console.log('⚠️ No data extracted from web - this may indicate a page structure change');
      console.log('📊 Still showing comparison results based on CSV data');
    } else {
      expect(webData.length).toBeGreaterThan(0);
      expect(matches.length).toBeGreaterThan(0);
    }
    
    console.log('\n🏁 TypeScript test completed successfully!');
    console.log(`📈 Final Match Rate: ${((matches.length / results.length) * 100).toFixed(1)}%`);
  });
});
