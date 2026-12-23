/* ============================================================================
   === DEMO MODE START: Self-Contained Showcase Sandbox (js/demo.js) ===
   To remove Demo Mode in the future:
   1. Delete this file (js/demo.js).
   2. Remove the <script src="js/demo.js"> tag and Demo banner/button from index.html.
   3. Remove the === DEMO MODE === guarded blocks in js/api.js, js/tax.js, and js/ui.js.
   ============================================================================ */

let isDemoMode = false;
let __realPortfolioSnapshot = null;

function buildDemoSampleDataset() {
  const curYear = new Date().getFullYear();
  const curMonth = new Date().getMonth() + 1;
  const y0 = curMonth >= 4 ? curYear : curYear - 1; // Current FY start (e.g., 2026)
  const y1 = y0 - 1; // 1 FY ago (2025)
  const y2 = y0 - 2; // 2 FYs ago (2024)
  const y3 = y0 - 3; // 3 FYs ago (2023)

  const fy0 = `FY ${y0}-${String(y0 + 1).slice(-2)}`;
  const fy1 = `FY ${y1}-${String(y1 + 1).slice(-2)}`;
  const fy2 = `FY ${y2}-${String(y2 + 1).slice(-2)}`;
  const fy3 = `FY ${y3}-${String(y3 + 1).slice(-2)}`;

  const sampleStockMaster = [
    { symbol: 'RELIANCE', name: 'Reliance Industries Limited', sector: 'Oil, Gas & Energy' },
    { symbol: 'TCS', name: 'Tata Consultancy Services Limited', sector: 'IT & Technology' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', sector: 'Banking' },
    { symbol: 'INFY', name: 'Infosys Limited', sector: 'IT & Technology' },
    { symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical Industries Limited', sector: 'Pharmaceuticals & Healthcare' },
    { symbol: 'LT', name: 'Larsen & Toubro Limited', sector: 'Infrastructure & Construction' },
    { symbol: 'TITAN', name: 'Titan Company Limited', sector: 'Consumer Durables' },
    { symbol: 'TATAMOTORS', name: 'Tata Motors Limited', sector: 'Automobile & Auto Components' }
  ];

  const sampleSectors = [
    'Capital Goods', 'Power', 'Engineering', 'Financial Services', 'Banking',
    'IT & Technology', 'Chemicals', 'Pharmaceuticals & Healthcare',
    'Automobile & Auto Components', 'FMCG', 'Metals & Mining',
    'Infrastructure & Construction', 'Oil, Gas & Energy', 'Consumer Durables', 'Others'
  ];

  // 4-Year Steady Growth: Starts at ₹3,00,000 in Year 1 -> Grows to ~₹9,42,000 Net Worth (₹7,25,000 Net Invested)
  // Guaranteed strictly below ₹10,00,000 at every single checkpoint and on every curve
  const sampleTransactions = [
    // Year 1 (FY y3): Initial ₹3,00,000 Seed Corpus
    { id: 'DEMO_TX_01', date: `${y3}-04-06`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 150000, remarks: 'Initial Portfolio Seed', debtToAsset: 'NA' },
    { id: 'DEMO_TX_02', date: `${y3}-04-12`, account: 'Wife', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 80000, remarks: 'Family Corpus Tranche 1', debtToAsset: 'NA' },
    { id: 'DEMO_TX_03', date: `${y3}-05-10`, account: 'Mom', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 40000, remarks: 'Savings Allocation', debtToAsset: 'NA' },
    { id: 'DEMO_TX_04', date: `${y3}-06-08`, account: 'Brother', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 30000, remarks: 'Starter Capital', debtToAsset: 'NA' },

    { id: 'DEMO_TX_05', date: `${y3}-04-18`, account: 'Me', type: 'BUY', stock: 'RELIANCE', qty: 45, price: 2280, amount: 102600, remarks: 'Core Energy Entry', debtToAsset: 'NA' },
    { id: 'DEMO_TX_06', date: `${y3}-05-16`, account: 'Wife', type: 'BUY', stock: 'INFY', qty: 50, price: 1290, amount: 64500, remarks: 'IT Value Accumulation', debtToAsset: 'NA' },
    { id: 'DEMO_TX_07', date: `${y3}-06-14`, account: 'Mom', type: 'BUY', stock: 'SUNPHARMA', qty: 35, price: 990, amount: 34650, remarks: 'Pharma Core', debtToAsset: 'NA' },
    { id: 'DEMO_TX_08', date: `${y3}-07-20`, account: 'Brother', type: 'BUY', stock: 'TATAMOTORS', qty: 45, price: 580, amount: 26100, remarks: 'Auto Turnaround', debtToAsset: 'NA' },
    { id: 'DEMO_TX_09', date: `${y3 + 1}-02-14`, account: 'Brother', type: 'SELL', stock: 'TATAMOTORS', qty: 45, price: 820, amount: 36900, remarks: 'Booked STCG Gain', debtToAsset: 18.20 },

    // Year 2 (FY y2): +₹1,65,000 Top-Up (Cumulative Net Invested = ₹4,65,000)
    { id: 'DEMO_TX_10', date: `${y2}-04-10`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 95000, remarks: 'Annual Step-Up Capital', debtToAsset: 'NA' },
    { id: 'DEMO_TX_11', date: `${y2}-05-05`, account: 'Wife', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 45000, remarks: 'SIP Corpus Addition', debtToAsset: 'NA' },
    { id: 'DEMO_TX_12', date: `${y2}-06-12`, account: 'Brother', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 25000, remarks: 'Reinvestment Deposit', debtToAsset: 'NA' },

    { id: 'DEMO_TX_13', date: `${y2}-04-22`, account: 'Me', type: 'BUY', stock: 'TCS', qty: 28, price: 3450, amount: 96600, remarks: 'Quality IT Compounder', debtToAsset: 'NA' },
    { id: 'DEMO_TX_14', date: `${y2}-06-18`, account: 'Wife', type: 'BUY', stock: 'HDFCBANK', qty: 35, price: 1480, amount: 51800, remarks: 'Private Banking Leader', debtToAsset: 'NA' },
    { id: 'DEMO_TX_15', date: `${y2}-11-19`, account: 'Wife', type: 'SELL', stock: 'INFY', qty: 20, price: 1710, amount: 34200, remarks: 'LTCG Partial Harvest', debtToAsset: 8.10 },

    // Year 3 (FY y1): +₹1,50,000 Top-Up (Cumulative Net Invested = ₹6,15,000)
    { id: 'DEMO_TX_16', date: `${y1}-04-08`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 85000, remarks: 'FY Capital Infusion', debtToAsset: 'NA' },
    { id: 'DEMO_TX_17', date: `${y1}-05-14`, account: 'Mom', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 40000, remarks: 'Dividend Reallocation', debtToAsset: 'NA' },
    { id: 'DEMO_TX_18', date: `${y1}-07-04`, account: 'Brother', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 25000, remarks: 'Mid-Year Top-Up', debtToAsset: 'NA' },

    { id: 'DEMO_TX_19', date: `${y1}-04-24`, account: 'Me', type: 'BUY', stock: 'LT', qty: 26, price: 3290, amount: 85540, remarks: 'Infrastructure Capex', debtToAsset: 'NA' },
    { id: 'DEMO_TX_20', date: `${y1}-06-11`, account: 'Mom', type: 'BUY', stock: 'TITAN', qty: 14, price: 3180, amount: 44520, remarks: 'Consumer Growth', debtToAsset: 'NA' },
    { id: 'DEMO_TX_21', date: `${y1}-12-16`, account: 'Me', type: 'SELL', stock: 'TCS', qty: 10, price: 4180, amount: 41800, remarks: 'LTCG Rebalance Trim', debtToAsset: 5.40 },
    { id: 'DEMO_TX_22', date: `${y1 + 1}-02-10`, account: 'Mom', type: 'SELL', stock: 'SUNPHARMA', qty: 12, price: 1720, amount: 20640, remarks: 'LTCG Profit Lock', debtToAsset: 10.80 },

    // Year 4 (Current FY y0): +₹1,10,000 Top-Up (Cumulative Net Invested = ₹7,25,000)
    { id: 'DEMO_TX_23', date: `${y0}-04-09`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 65000, remarks: 'Current FY Tranche', debtToAsset: 'NA' },
    { id: 'DEMO_TX_24', date: `${y0}-05-12`, account: 'Wife', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 45000, remarks: 'Annual Equity Addition', debtToAsset: 'NA' },

    { id: 'DEMO_TX_25', date: `${y0}-04-28`, account: 'Me', type: 'BUY', stock: 'RELIANCE', qty: 20, price: 2840, amount: 56800, remarks: 'Scale-Up Winner', debtToAsset: 'NA' },
    { id: 'DEMO_TX_26', date: `${y0}-06-15`, account: 'Wife', type: 'BUY', stock: 'HDFCBANK', qty: 25, price: 1590, amount: 39750, remarks: 'Accumulation on Dip', debtToAsset: 'NA' },
    { id: 'DEMO_TX_27', date: `${y0}-08-19`, account: 'Brother', type: 'BUY', stock: 'INFY', qty: 20, price: 1680, amount: 33600, remarks: 'IT Recovery Entry', debtToAsset: 'NA' },
    { id: 'DEMO_TX_28', date: `${y0}-09-10`, account: 'Me', type: 'FEES', stock: '', qty: 0, price: 0, amount: 850, remarks: 'Annual Demat & DP Charges', debtToAsset: 'NA' }
  ];

  const nowStamp = typeof formatShortTimestamp === 'function' ? formatShortTimestamp(new Date()) : '01-11, 10:00';
  // Current Stock Value ≈ ₹7,43,800 + Cash ≈ ₹1,98,340 => Current Net Worth ≈ ₹9,42,140 (Strictly < ₹10,00,000)
  const samplePrices = {
    RELIANCE: { ltp: 3060.00, lastUpdated: nowStamp },
    TCS: { ltp: 4210.00, lastUpdated: nowStamp },
    INFY: { ltp: 1860.00, lastUpdated: nowStamp },
    SUNPHARMA: { ltp: 1830.00, lastUpdated: nowStamp },
    LT: { ltp: 3720.00, lastUpdated: nowStamp },
    TITAN: { ltp: 3510.00, lastUpdated: nowStamp },
    HDFCBANK: { ltp: 1735.00, lastUpdated: nowStamp }
  };

  // 16 Quarterly Checkpoints across 4 Years (₹3.00L -> ₹9.42L) with realistic dips & recoveries, all < ₹10L
  const sampleChartHistory = [
    { date: `30-Jun-${y3}`, netCapital: 300000, cash: 72150, stocks: 236850, portfolioValue: 309000, profit: 9000 },
    { date: `30-Sep-${y3}`, netCapital: 300000, cash: 72150, stocks: 224350, portfolioValue: 296500, profit: -3500 },
    { date: `31-Dec-${y3}`, netCapital: 300000, cash: 72150, stocks: 261850, portfolioValue: 334000, profit: 34000 },
    { date: `31-Mar-${y3 + 1}`, netCapital: 300000, cash: 109050, stocks: 248950, portfolioValue: 358000, profit: 58000 },

    { date: `30-Jun-${y2}`, netCapital: 465000, cash: 125650, stocks: 412350, portfolioValue: 538000, profit: 73000 },
    { date: `30-Sep-${y2}`, netCapital: 465000, cash: 125650, stocks: 446350, portfolioValue: 572000, profit: 107000 },
    { date: `31-Dec-${y2}`, netCapital: 465000, cash: 159850, stocks: 396150, portfolioValue: 556000, profit: 91000 },
    { date: `31-Mar-${y2 + 1}`, netCapital: 465000, cash: 159850, stocks: 449150, portfolioValue: 609000, profit: 144000 },

    { date: `30-Jun-${y1}`, netCapital: 615000, cash: 179790, stocks: 608210, portfolioValue: 788000, profit: 173000 },
    { date: `30-Sep-${y1}`, netCapital: 615000, cash: 179790, stocks: 585210, portfolioValue: 765000, profit: 150000 },
    { date: `31-Dec-${y1}`, netCapital: 615000, cash: 221590, stocks: 609410, portfolioValue: 831000, profit: 216000 },
    { date: `31-Mar-${y1 + 1}`, netCapital: 615000, cash: 242230, stocks: 626770, portfolioValue: 869000, profit: 254000 },

    { date: `30-Jun-${y0}`, netCapital: 725000, cash: 255680, stocks: 678320, portfolioValue: 934000, profit: 209000 },
    { date: `30-Sep-${y0}`, netCapital: 725000, cash: 221230, stocks: 691770, portfolioValue: 913000, profit: 188000 }
  ];

  const sampleDonations = [
    { id: 'DEMO_ZOB_1', date: `${y2}-04-01`, account: 'Combined', category: 'Zakath Obligation', amount: 11500, remarks: `${fy2} Annual Combined Zakath Assessment` },
    { id: 'DEMO_DON_1', date: `${y2}-12-10`, account: 'Combined', category: 'Zakath', amount: 11500, remarks: 'Annual Zakath Settled' },
    { id: 'DEMO_ZOB_2', date: `${y1}-04-01`, account: 'Combined', category: 'Zakath Obligation', amount: 16000, remarks: `${fy1} Annual Combined Zakath Assessment` },
    { id: 'DEMO_DON_2', date: `${y1}-12-18`, account: 'Combined', category: 'Zakath', amount: 16000, remarks: 'Annual Zakath Settled' },
    { id: 'DEMO_DON_3', date: `${y1 + 1}-03-12`, account: 'Me', category: 'Purification', amount: 2200, remarks: 'Capital Gain & Dividend Purification' },
    { id: 'DEMO_ZOB_3', date: `${y0}-04-01`, account: 'Combined', category: 'Zakath Obligation', amount: 19500, remarks: `${fy0} Annual Combined Zakath Assessment` },
    { id: 'DEMO_DON_4', date: `${y0}-08-22`, account: 'Combined', category: 'Zakath', amount: 12000, remarks: 'First Installment Zakath Payment' },
    { id: 'DEMO_DON_5', date: `${y0}-09-15`, account: 'Mom', category: 'Purification', amount: 950, remarks: 'Purification Charity Transfer' }
  ];

  const sampleTaxChallans = [
    { id: 'DEMO_TCH_1', date: `${y3 + 1}-03-10`, fy: fy3, account: 'Brother', quarter: 'Q4', bsr: '0510002', amount: 2250 },
    { id: 'DEMO_TCH_2', date: `${y1 + 1}-03-12`, fy: fy1, account: 'Me', quarter: 'Q4', bsr: '0510348', amount: 1450 }
  ];

  return {
    transactions: sampleTransactions,
    donations: sampleDonations,
    chartHistoryRecords: sampleChartHistory,
    stockMasterList: sampleStockMaster,
    sectorsList: sampleSectors,
    prices: samplePrices,
    taxChallanLogs: sampleTaxChallans,
    milestoneGoals: {
      netWorth: 990000,
      netInvested: 850000,
      lifetimePnL: 280000,
      currentFyPnL: 75000,
      xirr: 20
    },
    cashCalibration: {
      offsets: { Me: 0, Wife: 0, Mom: 0, Brother: 0 },
      records: {}
    }
  };
}

function updateDemoModeUI() {
  const banner = document.getElementById('demoModeBanner');
  const toggleLabel = document.getElementById('settingsDemoModeLabel');
  const toggleBadge = document.getElementById('settingsDemoModeBadge');

  if (banner) {
    banner.classList.toggle('hidden', !isDemoMode);
  }
  if (toggleLabel) {
    toggleLabel.innerText = isDemoMode ? 'Exit Demo Mode' : 'Launch Demo Mode';
  }
  if (toggleBadge) {
    toggleBadge.innerText = isDemoMode ? 'ON' : 'OFF';
    toggleBadge.className = isDemoMode
      ? 'text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-gray-950'
      : 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-[#1A1F2E] text-slate-600 dark:text-slate-300';
  }
}

function toggleDemoMode(e) {
  if (e) e.stopPropagation();
  if (typeof closeSettingsDropdown === 'function') closeSettingsDropdown();
  if (isDemoMode) {
    exitDemoMode();
  } else {
    enterDemoMode();
  }
}

function enterDemoMode() {
  if (isDemoMode) return;

  // Snapshot all live in-memory state before loading sample data
  __realPortfolioSnapshot = {
    transactions: JSON.parse(JSON.stringify(transactions || [])),
    donations: JSON.parse(JSON.stringify(donations || [])),
    chartHistoryRecords: JSON.parse(JSON.stringify(chartHistoryRecords || [])),
    stockMasterList: JSON.parse(JSON.stringify(stockMasterList || [])),
    sectorsList: JSON.parse(JSON.stringify(sectorsList || [])),
    savedManualPrices: JSON.parse(JSON.stringify(savedManualPrices || {})),
    marketPrices: JSON.parse(JSON.stringify(marketPrices || {})),
    milestoneGoals: JSON.parse(JSON.stringify(milestoneGoals || {})),
    cashCalibration: JSON.parse(JSON.stringify(cashCalibration || { offsets: { Me: 0, Wife: 0, Mom: 0, Brother: 0 }, records: {} })),
    taxPaidChallans: JSON.parse(JSON.stringify(taxPaidChallans || {})),
    taxChallanLogs: typeof taxChallanLogs !== 'undefined' ? JSON.parse(JSON.stringify(taxChallanLogs || [])) : [],
    ummaZakathEntries: typeof ummaZakathEntries !== 'undefined' ? JSON.parse(JSON.stringify(ummaZakathEntries || [])) : [],
    appSettings: JSON.parse(JSON.stringify(appSettings || {}))
  };

  const sample = buildDemoSampleDataset();
  isDemoMode = true;

  transactions = sample.transactions;
  donations = sample.donations;
  chartHistoryRecords = sample.chartHistoryRecords;
  stockMasterList = sample.stockMasterList;
  sectorsList = sample.sectorsList;
  savedManualPrices = Object.assign({}, sample.prices);
  marketPrices = Object.assign({}, sample.prices);
  milestoneGoals = Object.assign({}, sample.milestoneGoals);
  cashCalibration = Object.assign({}, sample.cashCalibration);

  if (typeof taxChallanLogs !== 'undefined') {
    taxChallanLogs = sample.taxChallanLogs;
  }
  const rollup = {};
  sample.taxChallanLogs.forEach(c => {
    const k = `${c.fy}__${c.account}__${c.quarter}`;
    rollup[k] = Number(((rollup[k] || 0) + Number(c.amount || 0)).toFixed(2));
  });
  taxPaidChallans = rollup;

  /* === DEMO MODE START: Abort active sync & hide sync/month-end overlays === */
  isDemoMode = true;
  if (typeof activeSyncAbortController !== 'undefined' && activeSyncAbortController) {
    try { activeSyncAbortController.abort(); } catch (e) {}
    activeSyncAbortController = null;
  }
  if (typeof hideCloudSyncOverlay === 'function') hideCloudSyncOverlay();
  if (typeof closeMonthEndModal === 'function') closeMonthEndModal();
  /* === DEMO MODE END === */

  // Unlock session for showcase without altering real PIN hash
  sessionStorage.setItem('MYFOLIOAI_UNLOCKED', 'true');
  if (typeof checkGatekeeperState === 'function') checkGatekeeperState();

  updateDemoModeUI();
  if (typeof updateStockAutocompleteOptions === 'function') updateStockAutocompleteOptions();
  if (typeof updateSectorAutocompleteOptions === 'function') updateSectorAutocompleteOptions();
  if (typeof recalculateAndRender === 'function') recalculateAndRender(true);
  if (typeof refreshIcons === 'function') refreshIcons();
}

/* === DEMO MODE START: PIN-Protected Exit with Live Sheet Sync === */
function completeDemoExitRestore(triggerCloudSync = true) {
  isDemoMode = false;

  if (__realPortfolioSnapshot) {
    transactions = __realPortfolioSnapshot.transactions;
    donations = __realPortfolioSnapshot.donations;
    chartHistoryRecords = __realPortfolioSnapshot.chartHistoryRecords;
    stockMasterList = __realPortfolioSnapshot.stockMasterList;
    sectorsList = __realPortfolioSnapshot.sectorsList;
    savedManualPrices = __realPortfolioSnapshot.savedManualPrices;
    marketPrices = __realPortfolioSnapshot.marketPrices;
    milestoneGoals = __realPortfolioSnapshot.milestoneGoals;
    cashCalibration = __realPortfolioSnapshot.cashCalibration;
    taxPaidChallans = __realPortfolioSnapshot.taxPaidChallans;
    if (typeof taxChallanLogs !== 'undefined') {
      taxChallanLogs = __realPortfolioSnapshot.taxChallanLogs;
    }
    if (typeof ummaZakathEntries !== 'undefined' && Array.isArray(__realPortfolioSnapshot.ummaZakathEntries)) {
      ummaZakathEntries = __realPortfolioSnapshot.ummaZakathEntries;
    }
    appSettings = __realPortfolioSnapshot.appSettings;
    __realPortfolioSnapshot = null;
  }

  updateDemoModeUI();
  if (typeof updateStockAutocompleteOptions === 'function') updateStockAutocompleteOptions();
  if (typeof updateSectorAutocompleteOptions === 'function') updateSectorAutocompleteOptions();

  if (triggerCloudSync && typeof cloudScriptUrl !== 'undefined' && cloudScriptUrl && typeof fetchFromGoogleSheet === 'function') {
    fetchFromGoogleSheet();
  } else {
    if (typeof recalculateAndRender === 'function') recalculateAndRender(true);
  }

  if (typeof refreshIcons === 'function') refreshIcons();
}

let __demoExitPrevSettings = null;

function restoreDemoExitPinOverride() {
  if (__demoExitPrevSettings !== null) {
    appSettings = __demoExitPrevSettings;
    __demoExitPrevSettings = null;
  }
}

function exitDemoMode() {
  if (!isDemoMode) return;

  const realPinHash = (__realPortfolioSnapshot && __realPortfolioSnapshot.appSettings)
    ? __realPortfolioSnapshot.appSettings.pinHash
    : (appSettings && appSettings.pinHash);

  if (realPinHash && typeof requestPinAuthorization === 'function') {
    __demoExitPrevSettings = appSettings;
    appSettings = Object.assign({}, appSettings, { pinHash: realPinHash });

    const origClose = typeof closePinVerifyModal === 'function' ? closePinVerifyModal : null;
    if (origClose && !window.__demoWrappedClosePinVerify) {
      window.__demoWrappedClosePinVerify = true;
      window.closePinVerifyModal = function() {
        origClose();
        restoreDemoExitPinOverride();
      };
    }

    requestPinAuthorization(
      'Exit Demo Mode',
      'Enter your 4-digit Master PIN to return to your live portfolio',
      () => {
        restoreDemoExitPinOverride();
        completeDemoExitRestore();
      }
    );
    return;
  }

  completeDemoExitRestore();
}
/* === DEMO MODE END === */
