# Master Prompt — Multi-Page SEBI Research Analyst Website (Figma MCP + Responsive Build)

Copy and paste the prompt below whenever you are ready to kick off the Figma design and responsive multi-page build. You can optionally edit the **Brand & SEBI Details** block at the very bottom before pasting.

---

```markdown
Build a complete, multi-page, ultra-responsive SEBI-Registered Research Analyst (RA) website & client research portal — designed first in Figma using the Antigravity **Figma MCP** (`figma-create-new-file`, `figma-generate-library`, `figma-generate-design`, `figma-use`, `figma-design-to-code`) and then implemented as a production-grade, mobile-first web application that adapts seamlessly across every screen size (320px small mobile, 375px–430px mobile, 768px tablet, 1024px–1280px laptop, 1440px desktop, and 1920px+ ultrawide).

### 1. Design Direction & Visual Identity (No "AI-Slop" Look)
Synthesize the visual language from the two attached sample screenshots and the `kalphora.com` + `example/` reference library:
- **Aesthetic Tone:** Private-wealth institutional terminal meets editorial Indian equity research. Sharp, authoritative, high-contrast, and restrained—zero generic SaaS gradients, zero floating 3D blobs, zero cheesy stock-market clichés.
- **Dual-Surface Architecture (matching the sample images):**
  - **Primary / Hero & Flagship Surfaces (Obsidian Dark `#0B0D10`):** Deep charcoal cards (`#13161B`), hairline borders (`rgba(255,255,255,0.08)`), warm Institutional Amber/Gold (`#F59E0B`) primary CTAs, Emerald (`#10B981`) live status & positive alpha pills, and moody twilight architectural/desk photography.
  - **Data, Portal & Compliance Surfaces (Crisp Alabaster `#F8FAFC`):** Pure white (`#FFFFFF`) elevated cards with subtle `1px solid #E2E8F0` borders, tabular-nums monospace (`IBM Plex Mono` / `JetBrains Mono`) for all prices, targets, stop-losses, and index tickers (`NIFTY 50`, `SENSEX`, `BANK NIFTY`, `INDIA VIX`), plus dark accent membership cards.
- **Typography:**
  - Display / Headings: `Plus Jakarta Sans` or `Syne` / `Space Grotesk` (tight tracking `-0.03em`, bold institutional presence) + `Newsreader` italic accents for editorial thesis callouts.
  - Body: `Plus Jakarta Sans` / `Inter` (16px base, 1.6 line-height).
  - Financial Data & Regulatory IDs: `IBM Plex Mono` with `font-variant-numeric: tabular-nums`.

### 2. Multi-Page Architecture (Every Page Fully Branded & Responsive)
Build the full multi-page experience (not a single cramped landing page) with a shared sticky pill-navigation header, top SEBI Investor Complaints summary ticker, accessibility utility bar (`A- / A / A+` font sizing + Dark/Light mode), and a comprehensive SEBI-compliant footer:

1. **Home / Market Overview (`index.html` / `/`)**
   - Top Monthly Investor Complaints summary bar + Utility bar (phone, email, SEBI Reg No., BSE Enlistment, `A- / A / A+`, Theme toggle).
   - Obsidian Hero: Pill badge (`SEBI REGISTERED RESEARCH ANALYST · FEE-ONLY`), bold headline (*"WEALTH ENGINEERED FOR CONVICTION."*), dual CTAs (*Explore Live Calls*, *View Research Vault*), 3-metric trust strip (AUM/Subscribers Tracked, Active Mandates, Reg. 25 Audit-Ready Trail), and right-side architectural feature card with live client alpha pill.
   - 3-Card Desk Selector Strip (`BO Beast VIP Desk`, `Swing Sniper Pro`, `Value Hunter Mandate`) with pricing, rating, and arrow links.
   - Live Market Pulse Strip (`NIFTY 50`, `SENSEX`, `BANK NIFTY`, `INDIA VIX`) + Momentum Research Calls Live Snapshot table + Dark Active Membership / Digital KYC & E-Sign / Reg. 25 Audit Shield sidebar.
   - Client Testimonials carousel & 6-Step Transparent Onboarding Process.

2. **Research Desks & Pricing (`desks.html` / `/desks`)**
   - Deep-dive breakdown of the 3 Research Mandates (Swing & Momentum, Long-Term Value Compounders, Special Situations / All-Access).
   - Interactive billing/tenure toggle (Quarterly / Semi-Annual / Annual), clear inclusions/exclusions, risk-reward philosophy, and direct KYC-first subscription flow.

3. **Live Calls & Research Vault (`vault.html` / `/vault`)**
   - Filterable & searchable Research Calls terminal (Open, Target Achieved, Stop-Loss Hit, Hold/Review) with Entry Range, Live CMP, Target, Hard SL, Time Horizon, Risk-Reward, and expandable Conviction Thesis drawer/modal.
   - Watermarked Research Dossiers preview (quarterly earnings notes, sector deep-dives, downloadable sample PDF layout).

4. **Academy & Mentorship (`academy.html` / `/academy`)**
   - Inspired by Kalphora Academy: structured vocational tracks (Fundamental Screening & Balance Sheet Forensics, Technical Structure & Relative Strength, Complete Market Practitioner Fellowship) with syllabus accordions, batch timelines, and transparent pricing.

5. **Client Portal & Onboarding (`portal.html` / `/portal`)**
   - Authenticated-style client workspace preview: Active Membership Pass, Digital KYC (CVL KRA) & Aadhaar E-Sign Consent status, Suitability Risk Profile score, and SEBI Reg. 25 Audit Trail log.
   - Step-by-step Enquiry & Onboarding wizard.

6. **SEBI Compliance & Disclosures (`compliance.html` / `/compliance`)**
   - Dedicated regulatory hub modeled on `example/` benchmarks (`myfinancial.in`, `kamatcapital.com`, `cvlkra.com`):
   - Full Registration & Regulatory Particulars table (Registered Name, Entity Type, SEBI Reg No., BSE Enlistment No., NISM-Series-XV, Validity, Principal Officer, Grievance Officer, Registered Office).
   - Monthly Investor Complaints Data Table (Directly from Investors, SEBI SCORES, Other Sources, Grand Total).
   - Investor Charter for Research Analysts, Most Important Terms & Conditions (MITC), Conflict-of-Interest Disclosures, and direct links to SEBI SCORES (`scores.sebi.gov.in`) & SmartODR (`smartodr.in`).

### 3. Every-Screen Responsive Rules (Zero Overflow, Touch-First)
- **Mobile (`320px–639px`):** Single-column fluid stack, hamburger/bottom-sheet drawer navigation, 44px+ touch targets, horizontal-scroll-free card-transformed tables (research calls & complaints tables convert cleanly to stacked cards on mobile), compact sticky CTA bar.
- **Tablet (`640px–1023px`):** 2-column grids for desks, market indices, and academy modules; collapsible sidebar or 2-row header.
- **Desktop & Ultrawide (`1024px–2560px`):** Max-width `1320px`–`1440px` centered container with generous breathing room, 12-column CSS Grid, asymmetric 7/5 hero & dashboard splits.

### 4. Execution Workflow (Step-by-Step)
1. **Read Workspace Specs:** Use `RA/design.md`, `RA/implementation.md`, `RA/compliance-and-content.md`, `IA/config/site.js`, and the `example/` screenshots as source material.
2. **Figma MCP Phase:** Load `figma-create-new-file`, `figma-generate-library`, `figma-generate-design`, and `figma-use` skills; create a Figma file with Variables/Tokens (Light + Dark), reusable Component Library, and responsive frames (Desktop `1440px` + Mobile `390px`) for all 6 pages.
3. **Code Implementation Phase:** Build the responsive multi-page site with clean semantic HTML/CSS/JS (or Next.js/Vite if requested), CSS custom properties matching Figma tokens, zero external bloat, and full keyboard/screen-reader accessibility.
4. **Verification Phase:** Test every page at `375px`, `768px`, `1024px`, and `1440px` for zero horizontal overflow, legible contrast, and working interactive states.

---

### Brand & SEBI Details (Customize Before Pasting, or Keep Defaults)
- **Brand Name:** Vajra Equity Research & Vajra Academy *(replace if desired)*
- **Analyst / Principal Officer:** Siddharth Narayanan
- **SEBI Registration No.:** INH000048291 *(replace with actual)*
- **BSE Enlistment No.:** 8412 *(replace with actual)*
- **Domain & Desk Email:** `vajraresearch.in` · `desk@vajraresearch.in`
- **Grievance Email:** `grievances@vajraresearch.in`
- **Registered Office:** Indiranagar, Bengaluru — 560038, Karnataka, India
```
