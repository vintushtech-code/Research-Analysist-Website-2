# Master Prompt v2 — Non-AI Editorial Redesign, New Color System & Content-Rich Multi-Page RA Website

Use this prompt to completely overhaul `RA/` — stripping out the generic dark-gold AI look, fixing all top-bar/responsive clipping, adding bespoke editorial imagery, and substantially expanding the content on every single page.

---

```markdown
Redesign and upgrade the entire 6-page SEBI-Registered Research Analyst (RA) website in `RA/` (`index.html`, `desks.html`, `vault.html`, `academy.html`, `portal.html`, `compliance.html`) so that it looks 100% bespoke, editorial, and institutional—with **zero "AI template" aesthetics**, **zero gold/amber colors**, **zero top-bar or mobile clipping**, **more editorial photography**, and **deep, substantial content on every page**.

### 1. New Color Combination (Strictly NO Gold / NO Amber / NO AI Neon)
Replace the dark-gold palette with a timeless **Swiss-Editorial Private Bank & Institutional Equity** palette:
- **Primary Light Canvas:** Warm Ivory Stone (`#F6F5F1`) with Crisp Paper White (`#FFFFFF`) elevated cards and subtle Warm Slate borders (`#E2E0D8`).
- **Flagship Dark Surfaces (Hero / Contrast Sections):** Deep Carbon Ink (`#101214`) with Charcoal Slate cards (`#181B20`) and crisp hairline borders (`rgba(255, 255, 255, 0.10)`).
- **Primary Brand Accent:** **Deep Institutional Forest / British Racing Green (`#0B5D4B`)** (hover `#084739`) paired with **Cobalt Ink (`#1D4ED8`)** for secondary interactive links/tabs—completely eliminating all gold, yellow, amber, and purple gradients.
- **Typography:**
  - Headlines: `Instrument Serif` or `Newsreader` (sharp editorial authority) paired with `Plus Jakarta Sans` (clean geometric structure, `-0.025em` tracking).
  - Data / Prices / SEBI IDs: `IBM Plex Mono` (`tabular-nums`).

### 2. Fix Top-Bar & Responsive Clipping (320px to 2560px)
- Fix the top Investor Complaints bar and Utility bar so labels and numbers have clean spacing (`gap: 6px` between label and value, never `Pending at start0`), never clip at the top edge, and wrap gracefully on `320px–1280px` screens.
- Keep the sticky navigation bar sleek and single-row on desktop (`min-height: 64px`) with clean pill active states and a full-height slide-over drawer on mobile (`< 1024px`).
- Audit every card, table, and grid (`320px`, `375px`, `768px`, `1024px`, `1280px`, `1440px`) for `min-width: 0` and zero horizontal or vertical clipping.

### 3. Break Layout Repetition & Add Bespoke Editorial Photography
- **Do NOT repeat the same 3-card row design across sections.** Vary the rhythm intentionally:
  - Asymmetric 60/40 editorial split with left sticky summary + right vertical timeline.
  - Full-width comparison matrix table.
  - 2-column magazine-style thesis layout with pull-quotes.
  - Interactive tabbed/accordion curriculum & compliance blocks.
- **Generate & integrate 3–4 additional bespoke images** (via `image-generator`, stored in `RA/assets/`):
  1. `RA/assets/hero-editorial.jpg` — Minimalist brutalist architectural concrete & glass atrium in soft morning daylight (or moody twilight) — zero cliché trading screens.
  2. `RA/assets/desk-research.jpg` — Clean overhead editorial flatlay of printed equity dossiers, fountain pen, and dark slate desk.
  3. `RA/assets/boardroom.jpg` — Quiet private-wealth research library / wood & stone meeting room.
  4. `RA/assets/analyst-portrait.jpg` — Editorial monochrome/warm-toned portrait or workspace silhouette for the Lead Research Analyst & Academy Mentor section.

### 4. Substantially Expand Content Across ALL 6 Pages
Every page must feel like a complete, authoritative institutional website—not a thin wireframe:

1. **`index.html` (Market Overview):**
   - Asymmetric Editorial Hero (Carbon Ink + Ivory contrast, crisp Forest Green CTA, real-world research metrics).
   - Live Market Pulse strip (`NIFTY 50`, `SENSEX`, `BANK NIFTY`, `INDIA VIX`, plus Market Breadth / FII-DII Flow note).
   - Momentum Research Calls Live Snapshot + Membership / KRA KYC / Reg. 25 Audit Shield sidebar.
   - **Research Philosophy & Edge** (2-column editorial breakdown: Fundamental Forensics vs. Stage-2 Technicals).
   - **Sector Coverage Matrix** (Capital Goods, Defence, CRDMO/Healthcare, Private Banking, ER&D, Specialty Retail — showing active coverage count & stance).
   - **6-Step Transparent Mandate Process** + **Subscriber Testimonials** + **Interactive FAQ Accordion** (Fees, KYC, Demat Execution, Stop-Loss Discipline).

2. **`desks.html` (Research Desks & Pricing):**
   - Billing tenure toggle (Quarterly / Semi-Annual / Annual) + 3 Desk Cards + Elite Pro Pass.
   - **Full Desk Comparison Matrix Table** (Horizon, Call Frequency, Max Open Positions, Risk-Reward Target, Reporting Format, Analyst Q&A).
   - **Who This Is Built For / Who Should Skip** (clear suitability filter).
   - **Sample Trade Lifecycle Walkthrough** (Initiation -> Entry -> Trailing SL -> Exit Note).
   - **Fee & Refund Policy Transparency**.

3. **`vault.html` (Live Calls & Research Vault):**
   - Filterable & searchable terminal with **12+ realistic equity calls** (Open, Target Hit, Stop-Loss Hit, Hold/Review) + expandable Conviction Thesis modal.
   - **Performance & Risk Metrics Summary Strip** (Hit Rate, Avg Risk-Reward, Avg Holding Period, Max Open Exposure).
   - **6 Watermarked Research Dossiers** (Sector Deep-Dives, Initiation Notes, Quarterly Macro Notes) with executive summaries and key takeaways.
   - **Upcoming Earnings & Catalyst Calendar** for covered stocks.

4. **`academy.html` (Vajra Academy):**
   - 3 Structured Tracks + **Interactive Week-by-Week Syllabus Accordions** (Weeks 1–12 breakdown).
   - **Lead Mentor & Analyst Profile** (Siddharth Narayanan — 11+ years institutional equity experience, NISM-Series-XV).
   - **Practical Deliverables** (DCF Templates, Balance Sheet Red-Flag Checklist, Position-Sizing Calculator).
   - **Upcoming Cohort Dates & Learning Outcomes**.

5. **`portal.html` (Client Portal & Onboarding):**
   - **Active Mandate & Exposure Overview** (Active Desks, Risk Profile Score, Next Renewal, KRA Status).
   - **SEBI Reg. 25 Audit Trail** (expanded 8-row timestamped log).
   - **Client Document Vault** (Signed MITC Agreement, CVL KRA Certificate, Suitability Assessment PDF, Tax Invoices).
   - **Step-by-Step Mandate Enquiry & Onboarding Form**.

6. **`compliance.html` (SEBI Compliance & Disclosures):**
   - Full **Registration & Regulatory Particulars** table.
   - **Monthly Investor Complaints Data** + **Annual Complaints Trend** table.
   - **Complete SEBI RA Investor Charter** (Vision, Mission, Services, Investor Rights, Dos & Don'ts).
   - **Full Most Important Terms & Conditions (MITC)** & **Conflict-of-Interest Disclosures**.
   - **3-Tier Grievance Escalation Matrix** (Level 1: Grievance Officer -> Level 2: Principal Officer -> Level 3: SEBI SCORES & SmartODR).
```
