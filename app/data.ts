export interface DataSource {
  name: string;
  description: string;
  url: string;
  provider: string;
  frequency: string;
  format: string;
  notes?: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  description: string;
  sources: DataSource[];
}

export const dataCategories: Category[] = [
  {
    id: "policy",
    title: "POLICY",
    icon: "🏛️",
    description: "Central bank sentiment, rate expectations, intervention",
    sources: [
      {
        name: "Federal Reserve Statements & Minutes",
        description: "FOMC meeting statements, minutes, and press conference transcripts",
        url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
        provider: "Federal Reserve",
        frequency: "8x per year (FOMC meetings)",
        format: "HTML, PDF",
        notes: "Parse for sentiment analysis; search for dovish/hawkish language"
      },
      {
        name: "Fed Speeches",
        description: "Public speeches by Federal Reserve officials",
        url: "https://www.federalreserve.gov/newsevents/speeches.htm",
        provider: "Federal Reserve",
        frequency: "Daily/Weekly",
        format: "HTML, PDF"
      },
      {
        name: "CME FedWatch Tool",
        description: "Market-implied Federal Funds rate probabilities from Fed Funds futures",
        url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html",
        provider: "CME Group",
        frequency: "Real-time",
        format: "Interactive chart, data exportable"
      },
      {
        name: "SOFR Futures",
        description: "Interest rate futures based on Secured Overnight Financing Rate",
        url: "https://www.cmegroup.com/markets/interest-rates/stirs/sofr.html",
        provider: "CME Group",
        frequency: "Real-time",
        format: "Market data"
      },
      {
        name: "US Treasury FX Intervention",
        description: "Official foreign exchange intervention reports",
        url: "https://home.treasury.gov/policy-issues/international/exchange-stabilization-fund",
        provider: "US Treasury",
        frequency: "Quarterly",
        format: "PDF reports",
        notes: "Rare events; check ESF quarterly reports"
      },
      {
        name: "NY Fed FX Operations",
        description: "Federal Reserve Bank of NY foreign exchange operations",
        url: "https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/treasury-securities/treasury-securities-operational-details",
        provider: "NY Fed",
        frequency: "As needed",
        format: "HTML announcements"
      },
      {
        name: "5-Year Breakeven Inflation Rate",
        description: "Market-based inflation expectations (5Y TIPS spread)",
        url: "https://fred.stlouisfed.org/series/T5YIE",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "10-Year Breakeven Inflation Rate",
        description: "Market-based inflation expectations (10Y TIPS spread)",
        url: "https://fred.stlouisfed.org/series/T10YIE",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "University of Michigan Inflation Expectations",
        description: "Consumer survey-based inflation expectations",
        url: "https://fred.stlouisfed.org/series/MICH",
        provider: "FRED / U of Michigan",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      }
    ]
  },
  {
    id: "profits",
    title: "PROFITS",
    icon: "💰",
    description: "Corporate earnings, commodity prices, global trade",
    sources: [
      {
        name: "WTI Crude Oil Price",
        description: "West Texas Intermediate crude oil spot price",
        url: "https://fred.stlouisfed.org/series/DCOILWTICO",
        provider: "FRED / EIA",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Brent Crude Oil Price",
        description: "Brent crude oil spot price (global benchmark)",
        url: "https://fred.stlouisfed.org/series/DCOILBRENTEU",
        provider: "FRED / EIA",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Natural Gas Price (Henry Hub)",
        description: "Henry Hub natural gas spot price",
        url: "https://fred.stlouisfed.org/series/DHHNGSP",
        provider: "FRED / EIA",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Copper Futures",
        description: "COMEX copper futures prices",
        url: "https://www.cmegroup.com/markets/metals/base/copper.html",
        provider: "CME Group",
        frequency: "Real-time",
        format: "Market data"
      },
      {
        name: "Gold Price",
        description: "Gold fixing price (London Bullion Market)",
        url: "https://fred.stlouisfed.org/series/GOLDAMGBD228NLBM",
        provider: "FRED / LBMA",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Agricultural Commodities (Corn, Wheat, Soybeans)",
        description: "CBOT agricultural futures prices",
        url: "https://www.cmegroup.com/markets/agriculture.html",
        provider: "CME Group",
        frequency: "Real-time",
        format: "Market data"
      },
      {
        name: "CRB Commodity Index",
        description: "Broad commodity price index",
        url: "https://fred.stlouisfed.org/series/DJCI",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "S&P 500 Earnings Per Share",
        description: "Aggregate S&P 500 earnings",
        url: "https://fred.stlouisfed.org/series/SP500_EARNINGS",
        provider: "FRED / S&P Dow Jones Indices",
        frequency: "Quarterly",
        format: "CSV, JSON, XML"
      },
      {
        name: "S&P 500 Index",
        description: "S&P 500 price index for earnings yield calculations",
        url: "https://fred.stlouisfed.org/series/SP500",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Baltic Dry Index",
        description: "Shipping cost index - proxy for global trade activity",
        url: "https://tradingeconomics.com/commodity/baltic",
        provider: "TradingEconomics (free)",
        frequency: "Daily",
        format: "Web scraping or API (limited free)"
      },
      {
        name: "Global PMI Indices",
        description: "Purchasing Managers' Index data (ISM for US)",
        url: "https://www.ismworld.org/supply-management-news-and-reports/reports/ism-report-on-business/",
        provider: "ISM",
        frequency: "Monthly",
        format: "PDF, HTML",
        notes: "Free summary data; detailed data requires subscription"
      }
    ]
  },
  {
    id: "liquidity",
    title: "LIQUIDITY",
    icon: "💧",
    description: "Fed balance sheet, money markets, stablecoins",
    sources: [
      {
        name: "Federal Reserve Balance Sheet (H.4.1)",
        description: "Total assets, liabilities, and key factors affecting reserve balances",
        url: "https://www.federalreserve.gov/releases/h41/",
        provider: "Federal Reserve",
        frequency: "Weekly (Thursday)",
        format: "HTML, PDF, CSV"
      },
      {
        name: "Fed Balance Sheet - Total Assets",
        description: "FRED series for Fed total assets",
        url: "https://fred.stlouisfed.org/series/WALCL",
        provider: "FRED",
        frequency: "Weekly",
        format: "CSV, JSON, XML"
      },
      {
        name: "SOFR (Secured Overnight Financing Rate)",
        description: "Benchmark overnight rate replacing LIBOR",
        url: "https://fred.stlouisfed.org/series/SOFR",
        provider: "FRED / NY Fed",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Effective Federal Funds Rate",
        description: "Volume-weighted median overnight federal funds rate",
        url: "https://fred.stlouisfed.org/series/EFFR",
        provider: "FRED / NY Fed",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Treasury General Account (TGA)",
        description: "US Treasury's cash balance at the Fed",
        url: "https://fred.stlouisfed.org/series/WTREGEN",
        provider: "FRED",
        frequency: "Weekly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Reverse Repo Operations",
        description: "Fed overnight reverse repurchase agreements",
        url: "https://fred.stlouisfed.org/series/RRPONTSYD",
        provider: "FRED / NY Fed",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Stablecoin Market Cap",
        description: "Total market capitalization of major stablecoins (USDT, USDC, etc.)",
        url: "https://defillama.com/stablecoins",
        provider: "DefiLlama",
        frequency: "Real-time",
        format: "API available (free)",
        notes: "Good proxy for crypto market liquidity"
      },
      {
        name: "Bitcoin & Ethereum Liquidity Metrics",
        description: "On-chain and exchange liquidity data",
        url: "https://www.coingecko.com/",
        provider: "CoinGecko",
        frequency: "Real-time",
        format: "API (free tier available)"
      }
    ]
  },
  {
    id: "growth",
    title: "GROWTH",
    icon: "📈",
    description: "GDP trackers, mobility data, retail activity",
    sources: [
      {
        name: "GDPNow (Atlanta Fed)",
        description: "Real-time GDP growth estimate for current quarter",
        url: "https://www.atlantafed.org/cqer/research/gdpnow",
        provider: "Atlanta Fed",
        frequency: "Updated ~16x per quarter",
        format: "HTML, downloadable CSV"
      },
      {
        name: "NY Fed Weekly Economic Index (WEI)",
        description: "High-frequency economic activity index",
        url: "https://www.newyorkfed.org/research/policy/weekly-economic-index",
        provider: "NY Fed",
        frequency: "Weekly",
        format: "CSV download"
      },
      {
        name: "Real GDP",
        description: "Official quarterly real GDP data",
        url: "https://fred.stlouisfed.org/series/GDPC1",
        provider: "FRED / BEA",
        frequency: "Quarterly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Advance Retail Sales",
        description: "Monthly retail trade sales",
        url: "https://fred.stlouisfed.org/series/RSXFS",
        provider: "FRED / Census Bureau",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Retail Sales Ex Auto",
        description: "Retail sales excluding motor vehicles",
        url: "https://fred.stlouisfed.org/series/RSXFSN",
        provider: "FRED / Census Bureau",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "E-commerce Sales",
        description: "Quarterly e-commerce retail sales",
        url: "https://fred.stlouisfed.org/series/ECOMPCTSA",
        provider: "FRED / Census Bureau",
        frequency: "Quarterly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Google COVID-19 Community Mobility Reports (Historical)",
        description: "Movement trends by location category (discontinued but historical data useful)",
        url: "https://www.google.com/covid19/mobility/",
        provider: "Google",
        frequency: "Historical archive",
        format: "CSV",
        notes: "No longer updated but useful for pandemic period analysis"
      },
      {
        name: "TSA Checkpoint Travel Numbers",
        description: "Daily airport security checkpoint throughput",
        url: "https://www.tsa.gov/travel/passenger-volumes",
        provider: "TSA",
        frequency: "Daily",
        format: "HTML table",
        notes: "Excellent high-frequency mobility proxy"
      },
      {
        name: "OpenTable Restaurant Reservations",
        description: "Year-over-year seated diners (US cities)",
        url: "https://www.opentable.com/state-of-industry",
        provider: "OpenTable",
        frequency: "Daily",
        format: "Interactive dashboard (scrapable)"
      },
      {
        name: "Industrial Production Index",
        description: "Manufacturing and industrial output",
        url: "https://fred.stlouisfed.org/series/INDPRO",
        provider: "FRED / Federal Reserve",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      }
    ]
  },
  {
    id: "stocks",
    title: "STOCKS",
    icon: "📊",
    description: "Market breadth, volatility, cross-asset prices",
    sources: [
      {
        name: "NYSE Advance-Decline Line",
        description: "Daily advancing vs declining stocks",
        url: "https://www.nyse.com/markets/us-equity-markets/market-info",
        provider: "NYSE",
        frequency: "Daily",
        format: "Web data (requires scraping)",
        notes: "Also available through Yahoo Finance for major indices"
      },
      {
        name: "S&P 500 New Highs & New Lows",
        description: "Number of stocks making 52-week highs/lows",
        url: "https://www.barchart.com/stocks/indices/sp/sp500?viewName=main",
        provider: "Barchart (free)",
        frequency: "Daily",
        format: "Web interface"
      },
      {
        name: "CBOE Volatility Index (VIX)",
        description: "S&P 500 implied volatility index",
        url: "https://fred.stlouisfed.org/series/VIXCLS",
        provider: "FRED / CBOE",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "S&P 500 Index (SPX)",
        description: "S&P 500 price data",
        url: "https://fred.stlouisfed.org/series/SP500",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Nasdaq 100 Index (NDX)",
        description: "Nasdaq 100 price data",
        url: "https://finance.yahoo.com/quote/%5ENDX/",
        provider: "Yahoo Finance",
        frequency: "Real-time / Daily",
        format: "API (yfinance Python library)"
      },
      {
        name: "US Dollar Index (DXY)",
        description: "Trade-weighted dollar index",
        url: "https://fred.stlouisfed.org/series/DTWEXBGS",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Major FX Pairs (EUR/USD, USD/JPY, GBP/USD, etc.)",
        description: "Foreign exchange rates",
        url: "https://fred.stlouisfed.org/categories/15",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Gold Spot Price",
        description: "Gold price (cross-asset correlation)",
        url: "https://fred.stlouisfed.org/series/GOLDAMGBD228NLBM",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Oil Prices (WTI & Brent)",
        description: "Crude oil prices for cross-asset analysis",
        url: "https://fred.stlouisfed.org/series/DCOILWTICO",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "US Treasury Yields (2Y, 10Y, 30Y)",
        description: "Treasury constant maturity rates",
        url: "https://fred.stlouisfed.org/categories/22",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Put/Call Ratio",
        description: "CBOE equity put/call ratio",
        url: "https://fred.stlouisfed.org/series/PCERATIO",
        provider: "FRED / CBOE",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      }
    ]
  },
  {
    id: "employment",
    title: "EMPLOYMENT",
    icon: "👷",
    description: "Jobless claims, online job postings, gig economy",
    sources: [
      {
        name: "Initial Jobless Claims",
        description: "Weekly new unemployment insurance claims",
        url: "https://fred.stlouisfed.org/series/ICSA",
        provider: "FRED / DOL",
        frequency: "Weekly (Thursday)",
        format: "CSV, JSON, XML"
      },
      {
        name: "Continued Jobless Claims",
        description: "Ongoing unemployment insurance claims",
        url: "https://fred.stlouisfed.org/series/CCSA",
        provider: "FRED / DOL",
        frequency: "Weekly (Thursday)",
        format: "CSV, JSON, XML"
      },
      {
        name: "Insured Unemployment Rate",
        description: "Share of insured unemployed to covered employment",
        url: "https://fred.stlouisfed.org/series/IURNSA",
        provider: "FRED / DOL",
        frequency: "Weekly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Nonfarm Payrolls",
        description: "Monthly employment report (headline jobs number)",
        url: "https://fred.stlouisfed.org/series/PAYEMS",
        provider: "FRED / BLS",
        frequency: "Monthly (first Friday)",
        format: "CSV, JSON, XML"
      },
      {
        name: "Unemployment Rate",
        description: "Official U-3 unemployment rate",
        url: "https://fred.stlouisfed.org/series/UNRATE",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Labor Force Participation Rate",
        description: "Share of population in labor force",
        url: "https://fred.stlouisfed.org/series/CIVPART",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Indeed Hiring Lab Data",
        description: "Job postings trends and wage growth tracker",
        url: "https://www.hiringlab.org/",
        provider: "Indeed",
        frequency: "Weekly/Monthly updates",
        format: "HTML, charts (some downloadable data)",
        notes: "Excellent high-frequency labor market indicator"
      },
      {
        name: "Glassdoor Job Market Trends",
        description: "Job openings and hiring insights",
        url: "https://www.glassdoor.com/research/",
        provider: "Glassdoor",
        frequency: "Periodic reports",
        format: "HTML reports",
        notes: "Research reports provide useful context"
      },
      {
        name: "JOLTS (Job Openings)",
        description: "Job Openings and Labor Turnover Survey",
        url: "https://fred.stlouisfed.org/series/JTSJOL",
        provider: "FRED / BLS",
        frequency: "Monthly (lagged ~6 weeks)",
        format: "CSV, JSON, XML"
      },
      {
        name: "ADP National Employment Report",
        description: "Private sector employment change (NFP preview)",
        url: "https://adpemploymentreport.com/",
        provider: "ADP",
        frequency: "Monthly (Wed before NFP)",
        format: "HTML, PDF press release"
      },
      {
        name: "Uber/Lyft Earnings Reports",
        description: "Quarterly earnings with driver/rider metrics",
        url: "https://investor.uber.com/",
        provider: "Uber IR",
        frequency: "Quarterly",
        format: "PDF (investor relations)",
        notes: "Check earnings for gig economy activity trends"
      }
    ]
  },
  {
    id: "credit",
    title: "CREDIT",
    icon: "💳",
    description: "Credit spreads, high-yield indicators, interbank stress",
    sources: [
      {
        name: "ICE BofA US High Yield Option-Adjusted Spread",
        description: "High-yield corporate bond spread over Treasuries",
        url: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
        provider: "FRED / ICE",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "ICE BofA BBB Corporate Bond Spread",
        description: "BBB-rated investment grade spread",
        url: "https://fred.stlouisfed.org/series/BAMLC0A4CBBB",
        provider: "FRED / ICE",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Moody's Seasoned Baa Corporate Bond Yield",
        description: "Baa corporate bond yield",
        url: "https://fred.stlouisfed.org/series/DBAA",
        provider: "FRED / Moody's",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "HYG (iShares iBoxx High Yield Corporate Bond ETF)",
        description: "Liquid high-yield bond ETF price data",
        url: "https://finance.yahoo.com/quote/HYG",
        provider: "Yahoo Finance",
        frequency: "Real-time / Daily",
        format: "API (yfinance)"
      },
      {
        name: "JNK (SPDR Bloomberg High Yield Bond ETF)",
        description: "Alternative high-yield bond ETF",
        url: "https://finance.yahoo.com/quote/JNK",
        provider: "Yahoo Finance",
        frequency: "Real-time / Daily",
        format: "API (yfinance)"
      },
      {
        name: "LQD (iShares iBoxx Investment Grade Corporate Bond ETF)",
        description: "Investment grade corporate bond ETF",
        url: "https://finance.yahoo.com/quote/LQD",
        provider: "Yahoo Finance",
        frequency: "Real-time / Daily",
        format: "API (yfinance)"
      },
      {
        name: "SOFR - Fed Funds Spread",
        description: "Spread indicating secured vs unsecured lending stress",
        url: "https://fred.stlouisfed.org/series/SOFR",
        provider: "FRED (calculate spread)",
        frequency: "Daily",
        format: "CSV, JSON, XML",
        notes: "Calculate SOFR minus EFFR to gauge money market stress"
      },
      {
        name: "TED Spread (3M LIBOR - 3M T-Bill)",
        description: "Classic interbank stress indicator (historical)",
        url: "https://fred.stlouisfed.org/series/TEDRATE",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML",
        notes: "Historical data; LIBOR phased out but useful for context"
      },
      {
        name: "3-Month Commercial Paper Rate",
        description: "Short-term corporate funding cost",
        url: "https://fred.stlouisfed.org/series/DCPN3M",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Financial Stress Index (St. Louis Fed)",
        description: "Composite financial stress measure",
        url: "https://fred.stlouisfed.org/series/STLFSI4",
        provider: "FRED / St. Louis Fed",
        frequency: "Weekly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Chicago Fed National Financial Conditions Index",
        description: "Broad financial conditions indicator",
        url: "https://fred.stlouisfed.org/series/NFCI",
        provider: "FRED / Chicago Fed",
        frequency: "Weekly",
        format: "CSV, JSON, XML"
      }
    ]
  },
  {
    id: "inflation",
    title: "INFLATION",
    icon: "🔥",
    description: "Breakevens, commodity inputs, CPI data",
    sources: [
      {
        name: "5-Year Breakeven Inflation",
        description: "5Y TIPS-implied inflation expectations",
        url: "https://fred.stlouisfed.org/series/T5YIE",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "10-Year Breakeven Inflation",
        description: "10Y TIPS-implied inflation expectations",
        url: "https://fred.stlouisfed.org/series/T10YIE",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "5Y5Y Forward Inflation Expectation",
        description: "5-year forward inflation expectation, 5 years ahead",
        url: "https://fred.stlouisfed.org/series/T5YIFR",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Consumer Price Index (CPI)",
        description: "All items CPI (headline inflation)",
        url: "https://fred.stlouisfed.org/series/CPIAUCSL",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Core CPI",
        description: "CPI less food and energy",
        url: "https://fred.stlouisfed.org/series/CPILFESL",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Personal Consumption Expenditures (PCE) Price Index",
        description: "Fed's preferred inflation gauge",
        url: "https://fred.stlouisfed.org/series/PCEPI",
        provider: "FRED / BEA",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Core PCE Price Index",
        description: "PCE excluding food and energy",
        url: "https://fred.stlouisfed.org/series/PCEPILFE",
        provider: "FRED / BEA",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "Producer Price Index (PPI)",
        description: "Producer-level inflation (input costs)",
        url: "https://fred.stlouisfed.org/series/PPIACO",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "WTI Crude Oil",
        description: "Energy input cost proxy",
        url: "https://fred.stlouisfed.org/series/DCOILWTICO",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Natural Gas Spot Price",
        description: "Energy input cost",
        url: "https://fred.stlouisfed.org/series/DHHNGSP",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Copper Price",
        description: "Industrial metal input cost",
        url: "https://fred.stlouisfed.org/series/PCOPPUSDM",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Agricultural Commodity Prices",
        description: "Corn, wheat, soybeans futures",
        url: "https://www.cmegroup.com/markets/agriculture.html",
        provider: "CME Group",
        frequency: "Real-time",
        format: "Market data"
      },
      {
        name: "CRB Commodity Index",
        description: "Broad commodity basket",
        url: "https://fred.stlouisfed.org/series/DJCI",
        provider: "FRED",
        frequency: "Daily",
        format: "CSV, JSON, XML"
      },
      {
        name: "Import Price Index",
        description: "Prices of imported goods (inflation pass-through)",
        url: "https://fred.stlouisfed.org/series/IR",
        provider: "FRED / BLS",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      },
      {
        name: "University of Michigan Inflation Expectations",
        description: "Consumer inflation expectations survey",
        url: "https://fred.stlouisfed.org/series/MICH",
        provider: "FRED",
        frequency: "Monthly",
        format: "CSV, JSON, XML"
      }
    ]
  }
];
