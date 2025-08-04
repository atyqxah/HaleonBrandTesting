// Pharmacy Data Extraction Script for Large Dataset (644+ reference outlets, 1000+ admin records)
// Run this in the browser console when you're on the admin/pharmacy page

console.log("🔍 Starting pharmacy data extraction for comprehensive dataset...");

// Priority outlets for verification
const priorityOutlets = [
    "AA PHARMACY - BANDAR KINRARA",
    "AA PHARMACY - BANDAR PUTERI PUCHONG", 
    "GUARDIAN ENCORP STRAND MALL",
    "WATSONS - SUNWAY GIZA"
];

// Sample outlets from different detailers for random verification
const sampleOutlets = [
    "BIG PHARMACY - SUNWAY PYRAMID",
    "CARING PHARMACY - SETIA ALAM",
    "HEALTHLANE - KOTA DAMANSARA", 
    "WATSONS - CITY SQUARE JB",
    "GUARDIAN SEREMBAN GATEWAY",
    "ALPRO PHARMACY - BANDAR SERI PUTRA",
    "BIG PHARMACY - FARLIM",
    "CARING PHARMACY - PAVILION KL",
    "SUNWAY MULTICARE - JOHOR JAYA",
    "AA PHARMACY - AMPANG POINT"
];

// Expected BR PIC mappings for verification
const expectedBrPic = {
    "AA PHARMACY - BANDAR KINRARA": "AZRI",
    "AA PHARMACY - BANDAR PUTERI PUCHONG": "AZRI",
    "GUARDIAN ENCORP STRAND MALL": "HILMI ZIKRI",
    "WATSONS - SUNWAY GIZA": "HILMI ZIKRI",
    "BIG PHARMACY - SUNWAY PYRAMID": "AZRI",
    "CARING PHARMACY - SETIA ALAM": "FAZ",
    "HEALTHLANE - KOTA DAMANSARA": "HILMI ZIKRI",
    "WATSONS - CITY SQUARE JB": "IZATI",
    "GUARDIAN SEREMBAN GATEWAY": "SHAKIRAH ASHAARI",
    "ALPRO PHARMACY - BANDAR SERI PUTRA": "THILAKA",
    "BIG PHARMACY - FARLIM": "UMMI",
    "CARING PHARMACY - PAVILION KL": "KHAIRUL",
    "SUNWAY MULTICARE - JOHOR JAYA": "RAIHAN SYAHIRAH",
    "AA PHARMACY - AMPANG POINT": "VACANT 5"
};

// Main execution function
function runComprehensiveCheck() {
    console.log("🎯 COMPREHENSIVE DATASET EXTRACTION READY");
    console.log("==========================================");
    console.log("Dataset: 644 reference outlets with BR PIC assignments");
    console.log("Admin Portal: 1000+ records to verify against");
    console.log("");
    console.log("🚀 Starting priority check...");
    
    const results = extractCurrentResults();
    displayResults(results);
}

// Function to extract pharmacy data from current visible results
function extractCurrentResults(searchTerm = null) {
    const results = [];
    const allTargets = [...priorityOutlets, ...sampleOutlets];
    
    console.log(`📋 Extracting data${searchTerm ? ` for search: ${searchTerm}` : ''}...`);
    
    // Try to find pharmacy data in tables
    const tables = document.querySelectorAll('table');
    tables.forEach((table, index) => {
        const rows = table.querySelectorAll('tr');
        
        rows.forEach((row, rowIndex) => {
            const cells = row.querySelectorAll('td, th');
            const rowText = row.innerText || row.textContent;
            
            // Check if this row contains any of our target outlets
            const matchedOutlet = allTargets.find(outlet => 
                rowText.toLowerCase().includes(outlet.toLowerCase())
            );
            
            if (matchedOutlet) {
                console.log(`✅ Found: ${matchedOutlet}`);
                const cellTexts = Array.from(cells).map(cell => cell.innerText.trim());
                
                // Try to find BR PIC data
                const brPicData = extractBrPicFromRow(cellTexts, rowText);
                const expected = expectedBrPic[matchedOutlet];
                const isMatch = brPicData.toLowerCase().includes(expected.toLowerCase());
                
                results.push({
                    outlet: matchedOutlet,
                    expected: expected,
                    found: brPicData,
                    isMatch: isMatch,
                    rowData: cellTexts,
                    fullRowText: rowText
                });
            }
        });
    });
    
    return results;
}

// Helper function to extract BR PIC from table row
function extractBrPicFromRow(cellTexts, fullText) {
    // Look for cells that might contain BR PIC data
    const brPicPatterns = [
        /azri/i, /faz/i, /hilmi.zikri/i, /izati/i, /shakirah.ashaari/i,
        /thilaka/i, /ummi/i, /khairul/i, /raihan.syahirah/i, /vacant.5/i
    ];
    
    // Check each cell for BR PIC patterns
    for (const cell of cellTexts) {
        for (const pattern of brPicPatterns) {
            if (pattern.test(cell)) {
                return cell;
            }
        }
    }
    
    return 'Not found - check manually';
}

// Function to format and display results with match analysis
function displayResults(data) {
    console.log("\n📊 EXTRACTION RESULTS:");
    console.log("========================");
    
    if (data.length === 0) {
        console.log("❌ No matching pharmacy data found.");
        console.log("💡 Use search function to find specific outlets");
        return;
    }
    
    let matches = 0;
    let mismatches = 0;
    
    data.forEach((item, index) => {
        const status = item.isMatch ? "✅ MATCH" : "❌ MISMATCH";
        console.log(`\n${index + 1}. ${item.outlet}`);
        console.log(`   Expected: ${item.expected}`);
        console.log(`   Found: ${item.found}`);
        console.log(`   Status: ${status}`);
        
        if (item.isMatch) matches++;
        else mismatches++;
    });
    
    console.log("\n� SUMMARY:");
    console.log(`✅ Matches: ${matches}`);
    console.log(`❌ Mismatches: ${mismatches}`);
    
    console.log("\n📝 COPY TO COMPARISON FILE:");
    console.log("============================");
    data.forEach(item => {
        const status = item.isMatch ? 'Match' : 'Mismatch';
        console.log(`| ${item.outlet} | ${item.found} | [x] ${status} | Expected: ${item.expected} |`);
    });
}

// Run the comprehensive check
runComprehensiveCheck();

// Function to extract pharmacy data from current visible results
function extractCurrentResults(searchTerm = null) {
    const results = [];
    const targetOutlets = [
        "AA PHARMACY - BANDAR KINRARA",
        "AA PHARMACY - BANDAR PUTERI PUCHONG"
    ];
    
    console.log(`📋 Extracting data${searchTerm ? ` for search: ${searchTerm}` : ''}...`);
    
    // Try to find pharmacy data in tables
    const tables = document.querySelectorAll('table');
    tables.forEach((table, index) => {
        const rows = table.querySelectorAll('tr');
        
        rows.forEach((row, rowIndex) => {
            const cells = row.querySelectorAll('td, th');
            const rowText = row.innerText || row.textContent;
            
            // Check if this row contains one of our target outlets
            const matchedOutlet = targetOutlets.find(outlet => 
                rowText.toLowerCase().includes(outlet.toLowerCase())
            );
            
            if (matchedOutlet) {
                console.log(`✅ Found: ${matchedOutlet}`);
                const cellTexts = Array.from(cells).map(cell => cell.innerText.trim());
                
                // Look for BR PIC/Detailer columns
                const brPicIndex = cellTexts.findIndex(cell => 
                    cell.toLowerCase().includes('br pic') || 
                    cell.toLowerCase().includes('detailer') ||
                    cell.toLowerCase().includes('azri')
                );
                
                results.push({
                    outlet: matchedOutlet,
                    rowData: cellTexts,
                    fullRowText: rowText,
                    brPicData: brPicIndex >= 0 ? cellTexts[brPicIndex] : 'Not found',
                    table: index,
                    row: rowIndex
                });
            }
        });
    });
    
    // Also try card/list layouts
    if (results.length === 0) {
        console.log("🔍 No table data found, trying card/list layouts...");
        
        const cardSelectors = [
            '.card', '.item', '.row', '.entry', 
            '[class*="pharmacy"]', '[class*="outlet"]'
        ];
        
        cardSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                const text = element.innerText || element.textContent;
                const matchedOutlet = targetOutlets.find(outlet => 
                    text.toLowerCase().includes(outlet.toLowerCase())
                );
                
                if (matchedOutlet) {
                    console.log(`✅ Found in card: ${matchedOutlet}`);
                    results.push({
                        outlet: matchedOutlet,
                        element: element,
                        text: text,
                        brPicData: extractBrPicFromText(text)
                    });
                }
            });
        });
    }
    
    return results;
}

// Helper function to extract BR PIC from text
function extractBrPicFromText(text) {
    const lines = text.split('\n').map(line => line.trim());
    
    // Look for AZRI or similar patterns
    const brPicLine = lines.find(line => 
        line.toLowerCase().includes('azri') ||
        line.toLowerCase().includes('br pic') ||
        line.toLowerCase().includes('detailer')
    );
    
    return brPicLine || 'Check manually';
}

// Function to format and display results
function displayResults(data) {
    console.log("\n📊 EXTRACTION RESULTS:");
    console.log("========================");
    
    if (data.length === 0) {
        console.log("❌ No matching pharmacy data found.");
        console.log("💡 Tips for large datasets:");
        console.log("   - Use the search function to filter to specific pharmacies");
        console.log("   - Try searching for 'AA PHARMACY' to narrow results");
        console.log("   - Look for pagination controls");
        console.log("   - Check if there are filters for region/area");
        return;
    }
    
    data.forEach((item, index) => {
        console.log(`\n${index + 1}. ${item.outlet}`);
        console.log(`   BR PIC/Detailer: ${item.brPicData}`);
        if (item.rowData) {
            console.log("   Full row data:", item.rowData);
        }
        if (item.text) {
            console.log("   Full text:", item.text);
        }
    });
    
    console.log("\n📝 COPY THIS TO YOUR COMPARISON FILE:");
    console.log("=====================================");
    data.forEach(item => {
        const status = item.brPicData.toLowerCase().includes('azri') ? 'Match' : 'Mismatch';
        console.log(`| ${item.outlet} | ${item.brPicData} | [x] ${status} | |`);
    });
}

// Main execution functions
function runQuickSearch() {
    console.log("🚀 Running quick search for visible data...");
    const results = extractCurrentResults();
    displayResults(results);
    
    if (results.length === 0) {
        console.log("\n� RECOMMENDATION FOR 1000+ RECORDS:");
        console.log("=====================================");
        console.log("1. Use the search box to find specific pharmacies");
        console.log("2. Search for: 'AA PHARMACY'");
        console.log("3. Then run: extractCurrentResults()");
        console.log("4. Or try: tryAutomatedSearch()");
    }
}

function runAutomatedSearch() {
    tryAutomatedSearch();
}

// Helper function for manual search
function searchAndExtract(searchTerm) {
    console.log(`🔍 Manual search helper for: ${searchTerm}`);
    console.log("1. Use the website's search function to search for:", searchTerm);
    console.log("2. Wait for results to load");
    console.log("3. Then run: extractCurrentResults('" + searchTerm + "')");
}

// Initialize the extraction
console.log("\n🎯 LARGE DATASET EXTRACTION READY");
console.log("==================================");
console.log("Choose your approach:");
console.log("1. runQuickSearch() - Check currently visible data");
console.log("2. runAutomatedSearch() - Try to use search automatically");
console.log("3. searchAndExtract('AA PHARMACY') - Manual search helper");
console.log("");
console.log("For 1000+ records, automated search is recommended!");

// Auto-run quick search first
setTimeout(() => {
    runQuickSearch();
}, 1000);
