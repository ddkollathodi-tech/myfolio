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
  const fyStartYear = curMonth >= 4 ? curYear : curYear - 1;
  const prevFyStartYear = fyStartYear - 1;

  const curFyStr = `FY ${fyStartYear}-${String(fyStartYear + 1).slice(-2)}`;
  const prevFyStr = `FY ${prevFyStartYear}-${String(prevFyStartYear + 1).slice(-2)}`;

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

  const sampleTransactions = [
    // Initial & Recurring Capital Deposits (Net Invested = ₹7,80,000, under ₹10,00,000)
    { id: 'DEMO_TX_01', date: `${prevFyStartYear}-04-05`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 340000, remarks: 'Initial Capital Allocation', debtToAsset: 'NA' },
    { id: 'DEMO_TX_02', date: `${prevFyStartYear}-04-12`, account: 'Wife', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 180000, remarks: 'Family Equity Corpus', debtToAsset: 'NA' },
    { id: 'DEMO_TX_03', date: `${prevFyStartYear}-05-10`, account: 'Mom', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 110000, remarks: 'Long-Term Savings Pool', debtToAsset: 'NA' },
    { id: 'DEMO_TX_04', date: `${prevFyStartYear}-06-15`, account: 'Brother', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 150000, remarks: 'Growth Portfolio Seed', debtToAsset: 'NA' },

    // Previous FY Buys & Sells (Generates LTCG, STCG, Closed Trades & Purification)
    { id: 'DEMO_TX_05', date: `${prevFyStartYear}-04-18`, account: 'Me', type: 'BUY', stock: 'RELIANCE', qty: 120, price: 2450, amount: 294000, remarks: 'Core Energy Position', debtToAsset: 'NA' },
    { id: 'DEMO_TX_06', date: `${prevFyStartYear}-04-22`, account: 'Me', type: 'BUY', stock: 'TCS', qty: 80, price: 3420, amount: 273600, remarks: 'IT Compounder Entry', debtToAsset: 'NA' },
    { id: 'DEMO_TX_07', date: `${prevFyStartYear}-05-14`, account: 'Wife', type: 'BUY', stock: 'INFY', qty: 150, price: 1410, amount: 211500, remarks: 'Accumulation Zone', debtToAsset: 'NA' },
    { id: 'DEMO_TX_08', date: `${prevFyStartYear}-06-08`, account: 'Mom', type: 'BUY', stock: 'SUNPHARMA', qty: 140, price: 1180, amount: 165200, remarks: 'Pharma Defensive', debtToAsset: 'NA' },
    { id: 'DEMO_TX_09', date: `${prevFyStartYear}-07-19`, account: 'Brother', type: 'BUY', stock: 'TATAMOTORS', qty: 220, price: 640, amount: 140800, remarks: 'EV Cycle Play', debtToAsset: 'NA' },
    { id: 'DEMO_TX_10', date: `${prevFyStartYear}-11-20`, account: 'Brother', type: 'SELL', stock: 'TATAMOTORS', qty: 220, price: 890, amount: 195800, remarks: 'Booked STCG Rally', debtToAsset: 18.40 },
    { id: 'DEMO_TX_11', date: `${prevFyStartYear + 1}-02-12`, account: 'Wife', type: 'SELL', stock: 'INFY', qty: 60, price: 1680, amount: 100800, remarks: 'Partial Profit Booking', debtToAsset: 8.20 },

    // Current FY Additions, Corporate Action & Realized Gains
    { id: 'DEMO_TX_12', date: `${fyStartYear}-04-10`, account: 'Me', type: 'DEPOSIT', stock: '', qty: 0, price: 0, amount: 350000, remarks: 'FY Top-Up Capital', debtToAsset: 'NA' },
    { id: 'DEMO_TX_13', date: `${fyStartYear}-04-25`, account: 'Me', type: 'BUY', stock: 'LT', qty: 75, price: 3380, amount: 253500, remarks: 'Infra Capex Theme', debtToAsset: 'NA' },
    { id: 'DEMO_TX_14', date: `${fyStartYear}-05-16`, account: 'Wife', type: 'BUY', stock: 'TITAN', qty: 65, price: 3250, amount: 211250, remarks: 'Consumer Discretionary', debtToAsset: 'NA' },
    { id: 'DEMO_TX_15', date: `${fyStartYear}-06-11`, account: 'Mom', type: 'BUY', stock: 'HDFCBANK', qty: 110, price: 1540, amount: 169400, remarks: 'Banking Core', debtToAsset: 'NA' },
    { id: 'DEMO_TX_16', date: `${fyStartYear}-07-08`, account: 'Me', type: 'SELL', stock: 'TCS', qty: 35, price: 4120, amount: 144200, remarks: 'LTCG Harvest & Rebalance', debtToAsset: 5.50 },
    { id: 'DEMO_TX_17', date: `${fyStartYear}-08-14`, account: 'Mom', type: 'SELL', stock: 'SUNPHARMA', qty: 50, price: 1740, amount: 87000, remarks: 'LTCG Partial Exit', debtToAsset: 11.20 },
    { id: 'DEMO_TX_18', date: `${fyStartYear}-09-05`, account: 'Me', type: 'FEES', stock: '', qty: 0, price: 0, amount: 1250, remarks: 'Annual DP & Demat Charges', debtToAsset: 'NA' },
    { id: 'DEMO_TX_19', date: `${fyStartYear}-10-03`, account: 'Brother', type: 'BUY', stock: 'RELIANCE', qty: 45, price: 2890, amount: 130050, remarks: 'Swing Accumulation', debtToAsset: 'NA' }
  ];

  const nowStamp = typeof formatShortTimestamp === 'function' ? formatShortTimestamp(new Date()) : '01-11, 10:00';
  const samplePrices = {
    RELIANCE: { ltp: 3045.00, lastUpdated: nowStamp },
    TCS: { ltp: 4185.00, lastUpdated: nowStamp },
    INFY: { ltp: 1840.00, lastUpdated: nowStamp },
    SUNPHARMA: { ltp: 1810.00, lastUpdated: nowStamp },
    LT: { ltp: 3690.00, lastUpdated: nowStamp },
    TITAN: { ltp: 3490.00, lastUpdated: nowStamp },
    HDFCBANK: { ltp: 1715.00, lastUpdated: nowStamp }
  };

  const sampleChartHistory = [
    { date: `30-Apr-${prevFyStartYear}`, netCapital: 1300000, cash: 732400, stocks: 592000, portfolioValue: 1324400, profit: 24400 },
    { date: `30-Jun-${prevFyStartYear}`, netCapital: 1850000, cash: 764900, stocks: 1148000, portfolioValue: 1912900, profit: 62900 },
    { date: `30-Sep-${prevFyStartYear}`, netCapital: 1850000, cash: 764900, stocks: 1235000, portfolioValue: 1999900, profit: 149900 },
    { date: `31-Dec-${prevFyStartYear}`, netCapital: 1850000, cash: 960700, stocks: 1120000, portfolioValue: 2080700, profit: 230700 },
    { date: `31-Mar-${prevFyStartYear + 1}`, netCapital: 1850000, cash: 1061500, stocks: 1095000, portfolioValue: 2156500, profit: 306500 },
    { date: `30-Jun-${fyStartYear}`, netCapital: 2200000, cash: 777350, stocks: 1645000, portfolioValue: 2422350, profit: 222350 },
    { date: `30-Sep-${fyStartYear}`, netCapital: 2200000, cash: 1007300, stocks: 1580000, portfolioValue: 2587300, profit: 387300 }
  ];

  const sampleDonations = [
    { id: 'DEMO_ZOB_1', date: `${prevFyStartYear}-04-01`, account: 'Combined', category: 'Zakath Obligation', amount: 42000, remarks: `${prevFyStr} Annual Combined Zakath Assessment` },
    { id: 'DEMO_DON_1', date: `${prevFyStartYear}-12-15`, account: 'Combined', category: 'Zakath', amount: 42000, remarks: 'Annual Zakath Disbursed (Settled)' },
    { id: 'DEMO_DON_2', date: `${prevFyStartYear + 1}-03-10`, account: 'Brother', category: 'Purification', amount: 10200, remarks: 'Dividend & Capital Gain Purification' },
    { id: 'DEMO_ZOB_2', date: `${fyStartYear}-04-01`, account: 'Combined', category: 'Zakath Obligation', amount: 55000, remarks: `${curFyStr} Annual Combined Zakath Assessment` },
    { id: 'DEMO_DON_3', date: `${fyStartYear}-08-20`, account: 'Combined', category: 'Zakath', amount: 30000, remarks: 'First Installment Zakath Payment' },
    { id: 'DEMO_DON_4', date: `${fyStartYear}-09-12`, account: 'Me', category: 'Purification', amount: 1500, remarks: 'Purification Charity Transfer' }
  ];

  const sampleTaxChallans = [
    { id: 'DEMO_TCH_1', date: `${prevFyStartYear}-12-12`, fy: prevFyStr, account: 'Brother', quarter: 'Q3', bsr: '0510002', amount: 11400 },
    { id: 'DEMO_TCH_2', date: `${fyStartYear}-09-14`, fy: curFyStr, account: 'Me', quarter: 'Q2', bsr: '0510348', amount: 3200 }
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
      netWorth: 3500000,
      netInvested: 2500000,
      lifetimePnL: 800000,
      currentFyPnL: 250000,
      xirr: 24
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

  // Unlock session for showcase without altering real PIN hash
  sessionStorage.setItem('MYFOLIOAI_UNLOCKED', 'true');
  if (typeof checkGatekeeperState === 'function') checkGatekeeperState();

  updateDemoModeUI();
  if (typeof updateStockAutocompleteOptions === 'function') updateStockAutocompleteOptions();
  if (typeof updateSectorAutocompleteOptions === 'function') updateSectorAutocompleteOptions();
  if (typeof recalculateAndRender === 'function') recalculateAndRender(true);
  if (typeof refreshIcons === 'function') refreshIcons();
}

/* === DEMO MODE START: PIN-Protected Exit & Sub-10L Sample Corpus === */
function completeDemoExitRestore() {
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
    appSettings = __realPortfolioSnapshot.appSettings;
    __realPortfolioSnapshot = null;
  }

  updateDemoModeUI();
  if (typeof updateStockAutocompleteOptions === 'function') updateStockAutocompleteOptions();
  if (typeof updateSectorAutocompleteOptions === 'function') updateSectorAutocompleteOptions();
  if (typeof recalculateAndRender === 'function') recalculateAndRender(true);
  if (typeof refreshIcons === 'function') refreshIcons();
}

function exitDemoMode() {
  if (!isDemoMode) return;

  const realPinHash = (__realPortfolioSnapshot && __realPortfolioSnapshot.appSettings)
    ? __realPortfolioSnapshot.appSettings.pinHash
    : (appSettings && appSettings.pinHash);

  if (realPinHash && typeof requestPinAuthorization === 'function') {
    const prevSettings = appSettings;
    appSettings = Object.assign({}, appSettings, { pinHash: realPinHash });
    requestPinAuthorization(
      'Exit Demo Mode',
      'Enter your 4-digit Master PIN to return to your live portfolio',
      () => {
        completeDemoExitRestore();
      }
    );
    appSettings = prevSettings;
    return;
  }

  completeDemoExitRestore();
}
/* === DEMO MODE END === */

/* === DEMO MODE END === */
