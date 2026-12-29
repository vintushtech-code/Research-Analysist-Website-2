/**
 * Netlify Serverless Function: /api/live-market
 * Zero external dependencies - uses native Node 18+/20+ fetch.
 * Returns live NSE/BSE indices & stock quotes in the exact format expected by scripts/app.js.
 */

const INDEX_SYMBOLS = {
  "NIFTY 50": "^NSEI",
  SENSEX: "^BSESN",
  "BANK NIFTY": "^NSEBANK",
  "INDIA VIX": "^INDIAVIX",
};

const STOCK_SYMBOLS = {
  TRENT: "TRENT.NS",
  BEL: "BEL.NS",
  RELIANCE: "RELIANCE.NS",
  PERSISTENT: "PERSISTENT.NS",
  HDFCBANK: "HDFCBANK.NS",
  CUMMINSIND: "CUMMINSIND.NS",
  KPITTECH: "KPITTECH.NS",
  KEI: "KEI.NS",
  SYNGENE: "SYNGENE.NS",
  CHOLAFIN: "CHOLAFIN.NS",
};

async function fetchYahooQuote(yahooSymbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    yahooSymbol
  )}?interval=1d&range=2d`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "application/json",
      },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const result = data?.chart?.result?.[0];
    const meta = result?.meta;
    if (!meta || meta.regularMarketPrice == null) return null;

    const price = Number(meta.regularMarketPrice);
    const prevClose = Number(meta.chartPreviousClose ?? meta.previousClose ?? price);
    const diff = price - prevClose;
    const pct = prevClose ? (diff / prevClose) * 100 : 0;

    return {
      symbol: yahooSymbol,
      price: Number(price.toFixed(2)),
      prevClose: Number(prevClose.toFixed(2)),
      diff: Number(diff.toFixed(2)),
      pct: Number(pct.toFixed(2)),
      up: diff >= 0,
      currency: meta.currency || "INR",
      marketState: meta.marketState || "REGULAR",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function formatISTTimestamp() {
  return (
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date()) + " IST"
  );
}

export async function handler() {
  const allEntries = [
    ...Object.entries(INDEX_SYMBOLS).map(([label, sym]) => ({ type: "index", label, sym })),
    ...Object.entries(STOCK_SYMBOLS).map(([label, sym]) => ({ type: "stock", label, sym })),
  ];

  const settled = await Promise.allSettled(
    allEntries.map(async (item) => ({
      ...item,
      quote: await fetchYahooQuote(item.sym),
    }))
  );

  const indices = {};
  const stocks = {};
  let liveCount = 0;

  for (const outcome of settled) {
    if (outcome.status !== "fulfilled" || !outcome.value.quote) continue;
    const { type, label, quote } = outcome.value;
    if (type === "index") indices[label] = quote;
    else stocks[label] = quote;
    liveCount += 1;
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
    body: JSON.stringify({
      source: "netlify-live-yahoo-v8",
      updatedAt: formatISTTimestamp(),
      indices,
      stocks,
      liveCount,
    }),
  };
}
