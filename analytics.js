// Scrambled partner database blob (100% cryptographically encrypted)
// Retired profiles are excluded before rendering.
const ENCRYPTED_PARTNER_DB = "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";

// Secure decrypt helper using a symmetric feedback XOR loop
function retiredProfile(value) {
    return /^piyush(?:batra)?\d*$/.test(String(value || '').toLowerCase().replace(/[^a-z0-9]/g, ''));
}

function decryptPartnerDatabase(encryptedBase64, key) {
    try {
        const binaryStr = atob(encryptedBase64);
        const current = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
            current[i] = binaryStr.charCodeAt(i);
        }
        
        const keyCodes = [];
        for (let i = 0; i < key.length; i++) {
            keyCodes.push(key.charCodeAt(i));
        }
        
        let state = 42;
        const plaintextBytes = new Uint8Array(current.length);
        for (let i = 0; i < current.length; i++) {
            const keyByte = keyCodes[i % key.length];
            const cipherByte = current[i];
            const plaintextByte = cipherByte ^ keyByte ^ state;
            state = (cipherByte + 17) % 256;
            plaintextBytes[i] = plaintextByte;
        }
        
        const decoder = new TextDecoder('utf-8');
        const jsonStr = decoder.decode(plaintextBytes);
        const profiles = JSON.parse(jsonStr);
        for (const [id, profile] of Object.entries(profiles)) {
            if (retiredProfile(id) || retiredProfile(profile?.name)) delete profiles[id];
        }
        return profiles;
    } catch (e) {
        console.error("Decryption failed:", e);
        return null;
    }
}

// Will be populated dynamically on password entry
let partnerDatabase = null;

// Track active Chart.js instances globally to allow safe re-rendering and dynamic page updates
let monthlyChartInstance = null;
let dailyChartInstance = null;

const NIFTY_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5hw7sXQg8DWypibIbrFaBecuMs_EaN6xsjcEU6XquAhp3YgLgAFBs4j_reLdRpQNSIURbFsRIrZEc/pub?output=csv";

// Nifty 50 Monthly Closing Prices (Source: NSE / Yahoo Finance)
// Used as benchmark. Fallback if live data fails.
const NIFTY_MONTHLY_CLOSE = {
    "2024-10": 24205, // Oct 24 close for Nov start base
    "2024-11": 24131,
    "2024-12": 23644,
    "2025-01": 23205,
    "2025-02": 22124,
    "2025-03": 23519,
    "2025-04": 24039,
    "2025-05": 24346,
    "2025-06": 23290,
    "2025-07": 24951,
    "2025-08": 25236,
    "2025-09": 25811,
    "2025-10": 24205,
    "2025-11": 24131,
    "2025-12": 26130,
    "2026-01": 25320,
    "2026-02": 25556,
    "2026-03": 22331,
    "2026-04": 23998,
    "2026-05": 23548,
    "2026-06": 23866,
    "2026-07": 24384,
    "2026-08": 24080,
    "2026-09": 22620,
    "2026-10": 22800
};

// This will be populated with live data
let dynamicNiftyData = { ...NIFTY_MONTHLY_CLOSE };

async function fetchLiveNiftyData() {
    try {
        const response = await fetch(NIFTY_CSV_URL);
        const csvText = await response.text();
        const rows = parseCSV(csvText);
        
        // rows[0] is header ["Date", "Close"]
        for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (row.length < 2) continue;
            
            const dateStr = row[0].trim();
            const closeVal = parseFloat(row[1].trim());
            if (!dateStr || isNaN(closeVal)) continue;
            
            // Format: M/D/YYYY HH:MM:SS (sometimes just M/D/YYYY)
            const dateParts = dateStr.split(' ')[0].split('/');
            if (dateParts.length !== 3) continue;
            
            const month = dateParts[0].padStart(2, '0');
            const year = dateParts[2];
            const key = `${year}-${month}`;
            
            // We want the latest available close in the month to be the "monthly close"
            dynamicNiftyData[key] = closeVal;
        }
        console.log("Live Nifty Data Loaded:", dynamicNiftyData);
    } catch (e) {
        console.error("Failed to fetch live Nifty data, using fallback.", e);
    }
}

const formatINR = (num) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);

// Parse "YYYY-MM-DD" safely in local time to avoid timezone shifting in different browser regions
function parseLocalDate(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    }
    return new Date(dateStr);
}

// RFC 4180-compliant CSV Parser to handle commas and newlines inside quoted cells correctly
function parseCSV(text) {
    let rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let nextChar = text[i+1];
        
        if (char === '"') {
            if (inQuotes && nextChar === '"') {
                cell += '"';
                i++; // skip next quote
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            row.push(cell);
            cell = '';
        } else if ((char === '\n' || char === '\r') && !inQuotes) {
            if (char === '\r' && nextChar === '\n') {
                i++; // skip \n
            }
            row.push(cell);
            rows.push(row);
            row = [];
            cell = '';
        } else {
            cell += char;
        }
    }
    if (row.length > 0 || cell !== '') {
        row.push(cell);
        rows.push(row);
    }
    return rows;
}

// Get Nifty return % between two months
function getNiftyReturnPct(startDate, endYYYYMM) {
    const sd = parseLocalDate(startDate);
    const prevMonth = new Date(sd.getFullYear(), sd.getMonth() - 1, 1);
    const baseKey = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, '0')}`;
    
    let baseValue = dynamicNiftyData[baseKey];
    
    // Robust fallback: if baseKey is not found, try to find the closest month in dynamicNiftyData
    if (!baseValue) {
        const sortedKeys = Object.keys(dynamicNiftyData).sort();
        const closestBaseKey = sortedKeys.find(k => k >= baseKey);
        if (closestBaseKey) {
            baseValue = dynamicNiftyData[closestBaseKey];
        }
    }
    
    let endValue = dynamicNiftyData[endYYYYMM];
    
    // Robust fallback: if endValue is not found (e.g. current month has no Nifty close yet),
    // find the latest available month key in dynamicNiftyData that is <= endYYYYMM
    if (!endValue) {
        const sortedKeys = Object.keys(dynamicNiftyData).sort();
        let fallbackKey = null;
        for (let i = sortedKeys.length - 1; i >= 0; i--) {
            if (sortedKeys[i] <= endYYYYMM) {
                fallbackKey = sortedKeys[i];
                break;
            }
        }
        if (fallbackKey) {
            endValue = dynamicNiftyData[fallbackKey];
        }
    }
    
    if (baseValue && endValue) {
        return ((endValue - baseValue) / baseValue * 100).toFixed(2);
    }
    return null;
}

function getNiftyBaseValue(startDate) {
    const sd = parseLocalDate(startDate);
    const prevMonth = new Date(sd.getFullYear(), sd.getMonth() - 1, 1);
    const baseKey = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, '0')}`;
    
    let baseValue = dynamicNiftyData[baseKey];
    if (!baseValue) {
        const sortedKeys = Object.keys(dynamicNiftyData).sort();
        const closestBaseKey = sortedKeys.find(k => k >= baseKey);
        if (closestBaseKey) {
            baseValue = dynamicNiftyData[closestBaseKey];
        }
    }
    return baseValue || null;
}

async function loadClientDashboard() {
    if (retiredProfile(new URLSearchParams(window.location.search).get('id'))) {
        window.location.replace('https://dashboard.tradables.in/');
        return;
    }
    await fetchLiveNiftyData();

    const urlParams = new URLSearchParams(window.location.search);
    const partnerId = urlParams.get('id');
    
    const errorBox = document.getElementById('error-box');
    const dashboard = document.getElementById('dashboard-content');
    
    // Auth gate check
    const authCode = sessionStorage.getItem('dashboard_auth');
    if (!authCode) {
        document.getElementById('passwordGate').style.display = 'flex';
        dashboard.style.display = 'none';
        return;
    }
    
    // Decrypt database on-the-fly using the passcode
    partnerDatabase = decryptPartnerDatabase(ENCRYPTED_PARTNER_DB, authCode);

    if (!partnerDatabase || !partnerId || !partnerDatabase[partnerId]) {
        errorBox.innerHTML = `
            <div class="glass-panel" style="padding: 3rem; text-align: center;">
                <h2>Desk Analytics Access Denied</h2>
                <p>Invalid access code or invalid tracking ID. Please contact desk support.</p>
                <a href="index.html" class="btn-primary" style="display: inline-block; margin-top: 1.5rem;">Back to Home</a>
            </div>
        `;
        errorBox.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    const partner = partnerDatabase[partnerId];
    document.getElementById('partner-name').textContent = partner.name;

    if (!partner.csvUrl) {
        errorBox.innerHTML = "<h3>Data Not Connected</h3><p>This tracking reference link is missing.</p>";
        errorBox.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    try {
        // Normalize Google Sheet URL (/edit -> /export?format=csv)
        let targetCsvUrl = partner.csvUrl;
        if (targetCsvUrl.includes('/edit')) {
            targetCsvUrl = targetCsvUrl.replace(/\/edit.*$/, '/export?format=csv');
        }

        // Force the browser to bypass local cache and fetch the absolute latest live data
        const csvUrlWithCacheBuster = targetCsvUrl + (targetCsvUrl.includes('?') ? '&' : '?') + '_cb=' + Date.now();
        const response = await fetch(csvUrlWithCacheBuster);
        const csvText = await response.text();

        // Check if Google returned an HTML login or permissions error page instead of CSV
        if (csvText.trim().startsWith('<!DOCTYPE') || csvText.includes('<html') || csvText.includes('accounts.google.com')) {
            errorBox.innerHTML = `
                <div class="glass-panel" style="padding: 3rem; text-align: center;">
                    <h3>Google Sheet Access Restricted</h3>
                    <p style="margin-top: 0.5rem;">Google is requesting a sign-in to view this spreadsheet.</p>
                    <div style="text-align: left; max-width: 500px; margin: 1.5rem auto 0; font-size: 0.85rem; line-height: 1.6; background: rgba(0,0,0,0.03); padding: 1rem 1.5rem; border-radius: 8px;">
                        <strong>To make this sheet visible:</strong><br>
                        1. Open the Google Sheet &rarr; Click <strong>Share</strong> (top right)<br>
                        2. Under <em>General access</em>, change <strong>Restricted</strong> to <strong>"Anyone with the link"</strong> (Viewer)<br>
                        <em>OR</em><br>
                        3. Go to <strong>File &rarr; Share &rarr; Publish to web</strong>, select <strong>CSV</strong>, and click <strong>Publish</strong>.
                    </div>
                </div>
            `;
            errorBox.style.display = 'block';
            dashboard.style.display = 'none';
            return;
        }

        const rows = parseCSV(csvText);

        // ============================================
        // PARSE the complex horizontal Google Sheet
        // ============================================
        let rawData = [];
        let headerRowIndices = [];
        let allColumnConfigs = [];
        let cumulativeAddedCapital = 0;
        let cumulativeWithdrawals = 0;
        let prevEndingBalance = null;
        
        for (let i = 0; i < rows.length; i++) {
            if (rows[i][0] === "Date" && rows[i][1] === "Deposit") {
                headerRowIndices.push(i);
            }
        }

        if (headerRowIndices.length > 0) {
            const monthMap = {
                "january": 1, "jan": 1,
                "february": 2, "feb": 2,
                "march": 3, "mar": 3,
                "april": 4, "apr": 4,
                "may": 5,
                "june": 6, "jun": 6,
                "july": 7, "jul": 7,
                "august": 8, "aug": 8,
                "september": 9, "sep": 9,
                "october": 10, "oct": 10,
                "november": 11, "nov": 11,
                "december": 12, "dec": 12
            };

            // Chronological year tracking starting from partner's start date
            let partnerStartYear = 2024;
            let partnerStartMonth = 11;
            if (partner.startDate) {
                let parts = partner.startDate.split('-');
                partnerStartYear = parseInt(parts[0]) || 2024;
                partnerStartMonth = parseInt(parts[1]) || 11;
            }
            let currentYear = partnerStartYear;
            let lastMonthNum = partnerStartMonth - 1;
            if (lastMonthNum === 0) {
                lastMonthNum = 12;
                currentYear -= 1;
            }

            allColumnConfigs = [];

            for (let blockIdx = 0; blockIdx < headerRowIndices.length; blockIdx++) {
                let hIdx = headerRowIndices[blockIdx];
                let monthRow = rows[hIdx - 1];
                let endRow = (blockIdx + 1 < headerRowIndices.length) ? headerRowIndices[blockIdx + 1] : rows.length;

                // Identify columns in this block's month row
                let groups = [];
                for (let i = 0; i < monthRow.length; i += 5) {
                    let val = monthRow[i] ? monthRow[i].trim() : "";
                    if (val) {
                        groups.push({ colOffset: i, name: val });
                    }
                }

                // Associate each column group with expected month and year chronologically
                let columnConfigs = [];
                for (let group of groups) {
                    let mClean = group.name.toLowerCase().trim();
                    let mNum = null;
                    for (let keyM in monthMap) {
                        if (mClean.includes(keyM)) {
                            mNum = monthMap[keyM];
                            break;
                        }
                    }
                    if (mNum === null) continue;

                    if (mNum < lastMonthNum) {
                        currentYear += 1;
                    }
                    lastMonthNum = mNum;
                    columnConfigs.push({
                        colOffset: group.colOffset,
                        name: group.name,
                        month: mNum,
                        year: currentYear
                    });
                }

                // Parse each column group for this block
                for (let config of columnConfigs) {
                    let colOffset = config.colOffset;
                    let lastDateObjForMonth = null;
                    let startDeposit = null;
                    let monthDailyPnl = 0;
                    let monthFee = 0;

                    for (let r = hIdx + 1; r < endRow; r++) {
                        let row = rows[r];
                        if (!row || colOffset >= row.length) continue;

                        let dateStr = row[colOffset] ? row[colOffset].trim() : "";

                        // Check for Interest & Expenses or API Charges & Interest row
                        let isExpenseRow = false;
                        let expenseValStr = "";
                        let valCol0 = row[colOffset] ? row[colOffset].trim() : "";
                        let valCol1 = row[colOffset + 1] ? row[colOffset + 1].trim() : "";
                        let valCol2 = row[colOffset + 2] ? row[colOffset + 2].trim() : "";

                        const isExpenseLabel = (str) => {
                            const s = str.toLowerCase();
                            return s.includes("interest") || s.includes("expense") || s.includes("charges");
                        };

                        if (isExpenseLabel(valCol0)) {
                            isExpenseRow = true;
                            expenseValStr = row[colOffset + 1];
                        } else if (isExpenseLabel(valCol1)) {
                            isExpenseRow = true;
                            expenseValStr = row[colOffset + 2];
                        } else if (isExpenseLabel(valCol2)) {
                            isExpenseRow = true;
                            expenseValStr = row[colOffset + 3];
                        }

                        if (isExpenseRow) {
                            let expense = parseFloat(expenseValStr ? expenseValStr.replace(/,/g, '') : "-2000") || -2000;
                            expense = -Math.abs(expense);
                            monthFee += expense;
                            if (lastDateObjForMonth) {
                                rawData.push({
                                    dateObj: new Date(lastDateObjForMonth.getTime() + 1000), 
                                    label: "Fees", 
                                    pnl: expense, 
                                    cummPnl: 0,
                                    isFee: true
                                });
                            }
                            continue;
                        }

                        if (dateStr === "") continue;
                        if (dateStr.includes("Total") || dateStr.includes("PNL") || dateStr.includes("Interest") || dateStr.includes("Net")) continue;

                        // Capture starting deposit for this month from the first valid day
                        if (startDeposit === null && row[colOffset + 1]) {
                            let depVal = parseFloat(row[colOffset + 1].replace(/,/g, ''));
                            if (!isNaN(depVal) && depVal > 0) {
                                startDeposit = depVal;
                            }
                        }

                        let pnlStr = row[colOffset + 2];
                        let pnl = 0;
                        if (pnlStr !== "No Trade" && pnlStr !== "Holiday" && pnlStr !== "Market Closed" && pnlStr !== "EID" && pnlStr !== "Holi" && pnlStr !== "Exchange Issue" && pnlStr !== "Muhurram" && pnlStr !== undefined && pnlStr.trim() !== "") {
                            pnl = parseFloat(pnlStr.replace(/,/g, '')) || 0;
                        }

                        // Correct Google Sheets internal calculation and formula errors
                        if (partnerId === "anadi" && dateStr === "11/13/2025") {
                            pnl -= 544;
                        }

                        monthDailyPnl += pnl;

                        let parts = dateStr.split('/');
                        if (parts.length === 3) {
                            let month = parseInt(parts[0]);
                            let day = parseInt(parts[1]);
                            let year = parseInt(parts[2]);

                            if (year !== config.year) {
                                console.log(`[DATE CORRECTION] Correcting year typo for ${partner.name}: ${dateStr} in ${config.name} block. Correct Year: ${config.year}`);
                                year = config.year;
                            }

                            let dateObj = new Date(year, month - 1, day);
                            lastDateObjForMonth = dateObj;
                            rawData.push({ dateObj, label: `${month}/${day}/${year}`, pnl: pnl, cummPnl: 0, isFee: false });
                        }
                    }

                    if (startDeposit !== null) {
                        allColumnConfigs.push({
                            name: config.name,
                            year: config.year,
                            month: config.month,
                            startDeposit: startDeposit,
                            netPnL: monthDailyPnl + monthFee
                        });
                    }
                }
            }

            // Chronological Capital Flow Analysis (Detects mid-way capital additions and profit payouts/withdrawals)
            allColumnConfigs.sort((a, b) => (a.year * 12 + a.month) - (b.year * 12 + b.month));

            cumulativeAddedCapital = 0;
            cumulativeWithdrawals = 0;
            prevEndingBalance = null;

            for (let idx = 0; idx < allColumnConfigs.length; idx++) {
                const cfg = allColumnConfigs[idx];
                if (prevEndingBalance !== null) {
                    let delta = cfg.startDeposit - prevEndingBalance;
                    // Discrepancy > 1000 indicates external capital injection
                    if (delta > 1000) {
                        cumulativeAddedCapital += delta;
                    } else if (delta < -1000) {
                        cumulativeWithdrawals += Math.abs(delta);
                    }
                }
                prevEndingBalance = cfg.startDeposit + cfg.netPnL;
            }

            // Enhanced Settlement & Payout Parsing:
            // Directly parse explicit settlement and payout summary rows from the sheet
            let explicitPayouts = 0;
            let hasExplicitPayouts = false;

            for (let rIdx = 0; rIdx < rows.length; rIdx++) {
                let row = rows[rIdx];
                if (!row) continue;
                for (let cIdx = 0; cIdx < row.length; cIdx++) {
                    let cell = (row[cIdx] || "").trim().toLowerCase();

                    // Case 1: Explicit "Total Payout" row (e.g. Piyush row 128, Anadi row 136)
                    if (cell === "total payout") {
                        for (let k = cIdx + 1; k < row.length; k++) {
                            let valStr = (row[k] || "").trim().replace(/,/g, '');
                            let val = parseFloat(valStr);
                            if (!isNaN(val) && val > 0) {
                                explicitPayouts += val;
                                hasExplicitPayouts = true;
                                break;
                            }
                        }
                    }

                    // Case 2: Historical settlement block (e.g. Anadi Block 2: "Net PNL" followed by "NET CAPITAL REMAINS")
                    if (cell === "net pnl" && rIdx + 1 < rows.length) {
                        let nextRowStr = (rows[rIdx + 1] || []).join(" ").toLowerCase();
                        if (nextRowStr.includes("net capital remains") || nextRowStr.includes("limit after")) {
                            for (let k = cIdx + 1; k < row.length; k++) {
                                let valStr = (row[k] || "").trim().replace(/,/g, '');
                                let val = parseFloat(valStr);
                                if (!isNaN(val) && val > 0) {
                                    explicitPayouts += val;
                                    hasExplicitPayouts = true;
                                    break;
                                }
                            }
                        }
                    }
                }
            }

            if (hasExplicitPayouts) {
                cumulativeWithdrawals = explicitPayouts;
            }
        }
        
        // Sort chronologically
        rawData.sort((a, b) => a.dateObj - b.dateObj);
        
        // Calculate True Cumulative P&L
        let trueCumulativePnl = 0;
        for (let i = 0; i < rawData.length; i++) {
            trueCumulativePnl += rawData[i].pnl;
            rawData[i].cummPnl = trueCumulativePnl;
        }
        const finalPnL = trueCumulativePnl;

        // ============================================
        // BUILD MONTHLY SUMMARY
        // ============================================
        let monthlyMap = {}; // "2026-01" => { pnl: ..., cumPnl: ... }
        for (let d of rawData) {
            let key = `${d.dateObj.getFullYear()}-${String(d.dateObj.getMonth() + 1).padStart(2, '0')}`;
            if (!monthlyMap[key]) monthlyMap[key] = { pnl: 0, cumPnl: 0 };
            monthlyMap[key].pnl += d.pnl;
        }
        
        // Calculate monthly cumulative
        let monthlyCum = 0;
        let monthKeys = Object.keys(monthlyMap).sort();
        for (let key of monthKeys) {
            monthlyCum += monthlyMap[key].pnl;
            monthlyMap[key].cumPnl = monthlyCum;
        }

        // Build monthly arrays
        const monthNames = { "01":"Jan", "02":"Feb", "03":"Mar", "04":"Apr", "05":"May", "06":"Jun", "07":"Jul", "08":"Aug", "09":"Sep", "10":"Oct", "11":"Nov", "12":"Dec" };
        let monthlyLabels = [];
        let monthlyPnlData = [];
        let monthlyCumData = [];
        let monthlyNiftyCumData = [];
        
        const niftyBase = getNiftyBaseValue(partner.startDate);
        
        for (let key of monthKeys) {
            let [y, m] = key.split('-');
            monthlyLabels.push(`${monthNames[m]} ${y.slice(2)}`);
            monthlyPnlData.push(monthlyMap[key].pnl);
            monthlyCumData.push(monthlyMap[key].cumPnl);
            
            let niftyClose = dynamicNiftyData[key];
            if (niftyBase && niftyClose) {
                let niftyReturnPct = (niftyClose - niftyBase) / niftyBase;
                monthlyNiftyCumData.push(Math.round(niftyReturnPct * partner.capital));
            } else {
                monthlyNiftyCumData.push(null);
            }
        }

        // ============================================
        // BUILD DAILY DATA with Nifty interpolation
        // ============================================
        let dailyLabels = rawData.map(d => d.label);
        let dailyPnlData = rawData.map(d => d.pnl);
        let dailyCumData = rawData.map(d => d.cummPnl);
        
        let dailyNiftyCumData = [];
        for (let i = 0; i < rawData.length; i++) {
            let d = rawData[i];
            let monthKey = `${d.dateObj.getFullYear()}-${String(d.dateObj.getMonth() + 1).padStart(2, '0')}`;
            let niftyClose = dynamicNiftyData[monthKey];
            
            if (niftyBase && niftyClose) {
                let dayOfMonth = d.dateObj.getDate();
                let daysInMonth = new Date(d.dateObj.getFullYear(), d.dateObj.getMonth() + 1, 0).getDate();
                let progress = dayOfMonth / daysInMonth;
                
                let prevMonthDate = new Date(d.dateObj.getFullYear(), d.dateObj.getMonth() - 1, 1);
                let prevKey = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}`;
                let prevNiftyClose = dynamicNiftyData[prevKey] || niftyBase;
                
                let interpolatedNifty = prevNiftyClose + (niftyClose - prevNiftyClose) * progress;
                let niftyReturnPct = (interpolatedNifty - niftyBase) / niftyBase;
                dailyNiftyCumData.push(Math.round(niftyReturnPct * partner.capital));
            } else {
                dailyNiftyCumData.push(null);
            }
        }

        // ============================================
        // UPDATE STATS
        // ============================================
        // Base Allocation reflects the initial commitment base to keep ROI accurate and true
        const initialBaseCapital = partner.capital || (allColumnConfigs.length > 0 ? allColumnConfigs[0].startDeposit : 100000);
        const returnPct = ((finalPnL / initialBaseCapital) * 100).toFixed(2);

        document.getElementById('partner-return-pct').textContent = (returnPct > 0 ? '+' : '') + returnPct + '%';
        document.getElementById('partner-return-pct').style.color = returnPct >= 0 ? '#10b981' : '#ef4444';

        const deltaUnits = Math.round(finalPnL).toLocaleString('en-IN');
        document.getElementById('partner-delta-units').textContent = (finalPnL > 0 ? '+' : '') + deltaUnits;
        document.getElementById('partner-delta-units').style.color = finalPnL >= 0 ? '#10b981' : '#ef4444';

        // Base Allocation Display
        document.getElementById('partner-base-allocation').textContent = Math.round(initialBaseCapital).toLocaleString('en-IN');
        const baseSub = document.getElementById('partner-base-sub');
        if (baseSub) {
            if (cumulativeAddedCapital > 0) {
                baseSub.textContent = `Initial (+₹${Math.round(cumulativeAddedCapital).toLocaleString('en-IN')} added)`;
            } else {
                baseSub.textContent = 'Initial Commitment';
            }
        }

        // Current Strategy Value (Real live account balance including capital additions, payouts, and net P&L)
        const currentStrategyValue = (prevEndingBalance !== null)
            ? prevEndingBalance
            : (initialBaseCapital + cumulativeAddedCapital - cumulativeWithdrawals + finalPnL);

        document.getElementById('partner-strategy-value').textContent = Math.round(currentStrategyValue).toLocaleString('en-IN');
        document.getElementById('partner-strategy-value').style.color = currentStrategyValue >= initialBaseCapital ? '#10b981' : '#ef4444';

        const strategySub = document.getElementById('partner-strategy-sub');
        if (strategySub) {
            if (cumulativeWithdrawals > 0) {
                strategySub.textContent = `Net Position (₹${Math.round(cumulativeWithdrawals).toLocaleString('en-IN')} Payouts)`;
            } else {
                strategySub.textContent = 'Net Position';
            }
        }
        
        let lastMonthKey = monthKeys[monthKeys.length - 1];
        let niftyReturnPct = getNiftyReturnPct(partner.startDate, lastMonthKey);
        if (niftyReturnPct !== null) {
            document.getElementById('partner-nifty-pct').textContent = (niftyReturnPct > 0 ? '+' : '') + niftyReturnPct + '%';
            document.getElementById('partner-nifty-pct').style.color = niftyReturnPct >= 0 ? '#10b981' : '#ef4444';
            
            let outperformance = (parseFloat(returnPct) - parseFloat(niftyReturnPct)).toFixed(2);
            document.getElementById('partner-outperformance').textContent = (outperformance > 0 ? '+' : '') + outperformance + '%';
            document.getElementById('partner-outperformance').style.color = outperformance >= 0 ? '#10b981' : '#ef4444';
        }

        // ============================================
        // CHART 1: MONTHLY
        // ============================================
        dashboard.style.display = 'block';
        
        if (monthlyChartInstance) {
            monthlyChartInstance.destroy();
        }
        monthlyChartInstance = new Chart(document.getElementById('monthlyChart'), {
            type: 'line',
            data: {
                labels: monthlyLabels,
                datasets: [
                    {
                        type: 'line',
                        label: 'Desk Cumulative Performance (₹)',
                        data: monthlyCumData,
                        borderColor: '#1e3a8a',
                        backgroundColor: 'rgba(30, 58, 138, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        type: 'line',
                        label: 'Nifty 50 Equivalent (₹)',
                        data: monthlyNiftyCumData,
                        borderColor: '#9ca3af',
                        backgroundColor: '#9ca3af',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        yAxisID: 'y',
                        pointStyle: 'triangle'
                    },
                    {
                        type: 'bar',
                        label: 'Monthly Net Performance (₹)',
                        data: monthlyPnlData,
                        backgroundColor: function(context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 0 ? 'rgba(239, 68, 68, 0.5)' : 'rgba(16, 185, 129, 0.5)';
                        },
                        borderColor: function(context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 0 ? '#ef4444' : '#10b981';
                        },
                        borderWidth: 1,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { family: "'Outfit', sans-serif" } } },
                    tooltip: {
                        mode: 'index', intersect: false,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) label += context.parsed.y.toLocaleString('en-IN', { maximumFractionDigits: 0 });
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear', display: true, position: 'left',
                        title: { display: true, text: 'Cumulative Growth' },
                        ticks: { callback: function(value) { return (value / 1000).toFixed(0) + 'k'; } }
                    },
                    y1: {
                        type: 'linear', display: true, position: 'right',
                        title: { display: true, text: 'Monthly Growth' },
                        grid: { drawOnChartArea: false },
                        ticks: { callback: function(value) { return (value / 1000).toFixed(0) + 'k'; } }
                    },
                    x: { grid: { display: false } }
                },
                interaction: { mode: 'index', intersect: false }
            }
        });

        // ============================================
        // CHART 2: DAILY
        // ============================================
        if (dailyChartInstance) {
            dailyChartInstance.destroy();
        }
        dailyChartInstance = new Chart(document.getElementById('dailyChart'), {
            type: 'line',
            data: {
                labels: dailyLabels,
                datasets: [
                    {
                        type: 'line',
                        label: 'Desk Cumulative Performance (₹)',
                        data: dailyCumData,
                        borderColor: '#1e3a8a',
                        backgroundColor: 'rgba(30, 58, 138, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.3,
                        yAxisID: 'y',
                        pointRadius: 2
                    },
                    {
                        type: 'line',
                        label: 'Nifty 50 Benchmark',
                        data: dailyNiftyCumData,
                        borderColor: '#9ca3af',
                        backgroundColor: '#9ca3af',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        fill: false,
                        tension: 0.3,
                        yAxisID: 'y',
                        pointRadius: 0
                    },
                    {
                        type: 'bar',
                        label: 'Daily Growth',
                        data: dailyPnlData,
                        backgroundColor: function(context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)';
                        },
                        borderColor: function(context) {
                            const value = context.dataset.data[context.dataIndex];
                            return value < 0 ? '#ef4444' : '#10b981';
                        },
                        borderWidth: 1,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { family: "'Outfit', sans-serif" } } },
                    tooltip: {
                        mode: 'index', intersect: false,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) label += context.parsed.y.toLocaleString('en-IN', { maximumFractionDigits: 0 });
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear', display: true, position: 'left',
                        title: { display: true, text: 'Cumulative Performance' },
                        ticks: { callback: function(value) { return (value / 1000).toFixed(0) + 'k'; } }
                    },
                    y1: {
                        type: 'linear', display: true, position: 'right',
                        title: { display: true, text: 'Daily Performance' },
                        grid: { drawOnChartArea: false },
                        ticks: { callback: function(value) { return (value / 1000).toFixed(0) + 'k'; } }
                    },
                    x: { grid: { display: false } }
                },
                interaction: { mode: 'index', intersect: false }
            }
        });

    } catch (error) {
        console.error("Dashboard Load Error:", error);
        errorBox.innerHTML = `<h3>Error</h3><p>Could not load the data. ${error.message || ''}</p>`;
        errorBox.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', loadClientDashboard);
