# Vajra Equity Research — Multi-Page SEBI Research Analyst (RA) Website & Live Market Portal

A responsive, multi-page SEBI-Registered Research Analyst (RA) website and client research portal built with a **Swiss-Editorial Private Bank** aesthetic (Warm Ivory `#F6F5F1`, Deep Carbon Ink `#101214`, Institutional Forest Green `#0B5D4B`, and Cobalt Ink `#1D4ED8`), paired with a zero-dependency Python live market price server for real-time NSE/BSE indices and stock quotes.

---

## Features

- **6 Responsive Pages (`320px` to `2560px+`):**
  - `index.html` — **Market Overview:** Editorial hero, 3-desk strip, live market indices (`NIFTY 50`, `SENSEX`, `BANK NIFTY`, `INDIA VIX`), Momentum Research Calls snapshot with Conviction Thesis modal, methodology split, 6-sector coverage matrix, 6-step onboarding workflow, testimonials, and FAQ accordion.
  - `desks.html` — **Research Desks & Pricing:** Quarterly / Semi-Annual / Annual billing toggle, `BO Beast VIP Desk`, `Swing Sniper Pro`, `Value Hunter Mandate`, `Elite Pro` pass, Mandate Comparison Matrix, suitability filter, and trade lifecycle.
  - `vault.html` — **Live Calls & Research Vault:** Filterable and searchable live calls terminal (10 covered equities) + 6 watermarked sector deep-dive dossiers.
  - `academy.html` — **Vajra Academy:** Structured equity & risk mentorship tracks with an interactive 12-week syllabus accordion.
  - `portal.html` — **Client Portal & KYC:** Mandate summary, SEBI Reg. 25 timestamped audit trail, client document vault, and KRA/MITC enquiry form.
  - `compliance.html` — **SEBI Compliance & Disclosures:** Registration particulars, monthly & annual investor complaints tables, Investor Charter, MITC, and 3-tier SCORES / SmartODR escalation matrix.
- **Live Market Price & Sync Server (`server/live_market_server.py`):**
  - Built using Python's standard library (`http.server`, `urllib.request`, `ThreadPoolExecutor`) with a 20-second in-memory cache.
  - Exposes `GET /api/live-market` to stream real-time NSE/BSE index and equity CMPs into `index.html` and `vault.html` (auto-syncs every 25 seconds + manual **Refresh** button).
- **Accessibility & Theme Controls:**
  - Persistent Light / Dark theme toggle and `A- / A / A+` font-size scaling across all pages.
  - Mobile-first slide-over drawer and responsive tables that convert cleanly into stacked cards below `768px`.

---

## Project Structure

```text
RA/
├── index.html                  # Page 1: Market Overview & Live Snapshot
├── desks.html                  # Page 2: Research Desks & Pricing
├── vault.html                  # Page 3: Live Calls & Research Vault
├── academy.html                # Page 4: Vajra Academy & Syllabus
├── portal.html                 # Page 5: Client Portal & SEBI Reg. 25 Audit Trail
├── compliance.html             # Page 6: SEBI Compliance, Complaints & Charter
├── config/
│   └── site.js                 # Central brand, SEBI registration, calls & compliance data
├── styles/
│   ├── tokens.css              # Design tokens (Light/Dark + A-/A/A+ scale)
│   ├── base.css                # Typography, top complaints bar, header, drawer & footer
│   └── components.css          # Editorial splits, cards, tables, modals & accordions
├── scripts/
│   ├── layout.js               # Shared header, complaints ticker, mobile drawer & footer
│   ├── theme.js                # Theme & font-size persistence
│   └── app.js                  # Live market sync (/api/live-market) & page hydrators
├── server/
│   └── live_market_server.py   # Static server + /api/live-market live NSE/BSE quote API
├── assets/
│   ├── hero-editorial.jpg      # Private-bank architectural atrium
│   ├── desk-research.jpg       # Equity research desk flatlay
│   └── boardroom.jpg           # Private-wealth research library
├── design.md                   # Design system & responsive specification
├── implementation.md           # Phased implementation plan
├── compliance-and-content.md   # SEBI RA content & regulatory mapping
└── prompt-v2.md                # Master design & build prompt
```

---

## One-Step Deploy to Netlify

This repository is **100% Netlify-ready** out of the box (`netlify.toml` + `netlify/functions/live-market.js` + Netlify Forms):

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/vintushtech-code/Research-Analysist-Website-2)

- **Option A (1-Click GitHub Deploy):** Click the **Deploy to Netlify** button above (or connect `vintushtech-code/Research-Analysist-Website-2` in Netlify Dashboard). No build command is needed — `netlify.toml` automatically sets `publish = "."` and deploys `netlify/functions/live-market.js` to `/api/live-market`.
- **Option B (Netlify CLI):**
  ```bash
  npx netlify-cli deploy --prod
  ```

---

## Quick Start (Run Locally with Live Prices)

**Prerequisites:** Python 3.10+ (no external `pip` packages required).

```bash
# 1. Clone the repository
git clone https://github.com/vintushtech-code/Research-Analysist-Website-2.git
cd Research-Analysist-Website-2

# 2. Start the live market price server + static host
python server/live_market_server.py
```

Open **`http://localhost:8080/`** in your browser.

---

## Customization

Edit `config/site.js` to update:
- Brand name, analyst/principal officer name, SEBI Registration Number (`INH...`), BSE Enlistment Number, and registered office address.
- Research desks, pricing tiers, covered equities, academy syllabus, and monthly investor complaints disclosures.
- Update `STOCK_SYMBOLS` and `INDEX_SYMBOLS` in `server/live_market_server.py` if you add new tickers to `config/site.js`.

---

## Disclaimer

> Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, enlistment with BSE, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
