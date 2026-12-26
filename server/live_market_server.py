"""
Vajra Equity Research — Brand-New Live Market Price & Sync Server
Zero old APIs, zero Google Sheets, zero external webhooks.
Serves RA/ static files + /api/live-market (live NSE/BSE quotes via Yahoo Finance v8 chart API).
"""

import json
import os
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

RA_DIR = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("RA_PORT", "8080"))
CACHE_TTL_SECONDS = 20
IST = timezone(timedelta(hours=5, minutes=30))

# Symbols to track live
INDEX_SYMBOLS = {
    "NIFTY 50": "^NSEI",
    "SENSEX": "^BSESN",
    "BANK NIFTY": "^NSEBANK",
    "INDIA VIX": "^INDIAVIX",
}

STOCK_SYMBOLS = {
    "TRENT": "TRENT.NS",
    "BEL": "BEL.NS",
    "RELIANCE": "RELIANCE.NS",
    "PERSISTENT": "PERSISTENT.NS",
    "HDFCBANK": "HDFCBANK.NS",
    "CUMMINSIND": "CUMMINSIND.NS",
    "KPITTECH": "KPITTECH.NS",
    "KEI": "KEI.NS",
    "SYNGENE": "SYNGENE.NS",
    "CHOLAFIN": "CHOLAFIN.NS",
}

_cache_lock = threading.Lock()
_cache = {
    "timestamp": 0.0,
    "payload": None,
}


def fetch_yahoo_quote(yahoo_symbol: str) -> dict | None:
    """Fetch latest price and previous close from public Yahoo Finance v8 chart endpoint."""
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.request.quote(yahoo_symbol)}?interval=1d&range=2d"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=6) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        result = (data.get("chart") or {}).get("result") or []
        if not result:
            return None
        meta = result[0].get("meta") or {}
        price = meta.get("regularMarketPrice")
        prev_close = meta.get("chartPreviousClose") or meta.get("previousClose")
        if price is None:
            return None
        price = float(price)
        prev_close = float(prev_close) if prev_close else price
        diff = price - prev_close
        pct = (diff / prev_close * 100.0) if prev_close else 0.0
        return {
            "symbol": yahoo_symbol,
            "price": round(price, 2),
            "prevClose": round(prev_close, 2),
            "diff": round(diff, 2),
            "pct": round(pct, 2),
            "up": diff >= 0,
            "currency": meta.get("currency", "INR"),
            "marketState": meta.get("marketState", "REGULAR"),
        }
    except Exception:
        return None


def build_live_payload(force: bool = False) -> dict:
    """Return cached or freshly fetched live market indices & stock quotes."""
    now = time.time()
    with _cache_lock:
        if not force and _cache["payload"] is not None and (now - _cache["timestamp"]) < CACHE_TTL_SECONDS:
            return _cache["payload"]

    all_symbols = {**INDEX_SYMBOLS, **STOCK_SYMBOLS}
    results = {}

    with ThreadPoolExecutor(max_workers=8) as pool:
        future_map = {pool.submit(fetch_yahoo_quote, y_sym): label for label, y_sym in all_symbols.items()}
        for fut in as_completed(future_map):
            label = future_map[fut]
            quote = fut.result()
            if quote:
                results[label] = quote

    now_ist = datetime.now(IST).strftime("%d %b %Y, %H:%M:%S IST")
    payload = {
        "source": "live-yahoo-v8",
        "updatedAt": now_ist,
        "indices": {k: results[k] for k in INDEX_SYMBOLS if k in results},
        "stocks": {k: results[k] for k in STOCK_SYMBOLS if k in results},
        "liveCount": len(results),
    }

    with _cache_lock:
        _cache["timestamp"] = time.time()
        _cache["payload"] = payload

    return payload


class RALiveHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(RA_DIR), **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/live-market":
            force = "force=1" in (parsed.query or "")
            payload = build_live_payload(force=force)
            body = json.dumps(payload).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        super().do_GET()

    def log_message(self, format, *args):
        # Keep console output clean
        pass


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), RALiveHandler)
    print(f"Vajra Live Market Server running on http://localhost:{PORT}/ (serving {RA_DIR})")
    server.serve_forever()
