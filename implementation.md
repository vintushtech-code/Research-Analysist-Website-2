# Step-by-Step Implementation Plan (`implementation.md`)

This document outlines the phased execution plan to take the **Research Analyst (RA) Multi-Page Website** from Figma design tokens and frames to a fully responsive, verified multi-page web application.

---

## Phase 1: Figma Design System & Multi-Page Frames (via Antigravity Figma MCP)
**Skills to load before executing:** `figma-create-new-file`, `figma-generate-library`, `figma-generate-design`, `figma-use`.

1. **Create Figma File:** Initialize a dedicated Figma Design file (`Vajra Equity Research — Multi-Page RA Portal`) using `create_new_file`.
2. **Build Variable Collections & Styles:**
   - Define `Color` variables with `Dark` and `Light` modes matching `design.md` (`bg-canvas`, `bg-surface`, `text-primary`, `accent-gold`, `status-bull`, `status-bear`).
   - Define `Spacing` & `Radius` variables (`4, 8, 12, 16, 24, 32, 48, 64, 96`).
   - Create Typography styles (`Display/Hero`, `Heading/H2`, `Heading/H3`, `Body/Default`, `Mono/Data`).
3. **Build Reusable Component Library:**
   - `Nav/TopBar` (Desktop `1440px` + Mobile `390px` variants)
   - `Card/DeskMandate`, `Card/IndexTicker`, `Card/MembershipPass`, `Card/KYCConsent`, `Card/Testimonial`
   - `Table/ResearchCallRow` (Desktop row + Mobile stacked card variant)
   - `Badge/StatusPill` (`Open`, `Target Hit`, `Stop-Loss`, `Verified`)
   - `Footer/SEBICompliant`
4. **Assemble Multi-Page Frames (Desktop `1440px` & Mobile `390px` for each):**
   - Page 1: `01 - Home / Market Overview`
   - Page 2: `02 - Research Desks & Pricing`
   - Page 3: `03 - Live Calls & Research Vault`
   - Page 4: `04 - Academy & Mentorship`
   - Page 5: `05 - Client Portal & Onboarding`
   - Page 6: `06 - SEBI Compliance & Disclosures`

---

## Phase 2: Codebase Architecture & Shared Foundation
**Target Directory:** `c:\Users\USER\Desktop\Projects\sample\compliance\RA\`

```text
RA/
├── prompt.md                  # Master prompt for Figma + Build
├── design.md                  # Design tokens, typography, responsive spec
├── implementation.md          # This step-by-step execution plan
├── compliance-and-content.md  # Brand, research data, and SEBI RA disclosures
├── config/
│   └── site.js                # Central configuration (brand, SEBI, calls, plans, complaints)
├── styles/
│   ├── tokens.css             # CSS custom properties (Light/Dark + A-/A/A+ scale)
│   ├── base.css               # Reset, typography, container, utility chrome, footer
│   └── components.css         # Cards, tables, drawers, modals, responsive grids
├── scripts/
│   ├── layout.js              # Injects shared complaints bar, utility bar, nav, mobile drawer, footer
│   ├── theme.js               # Persists Dark/Light theme & A-/A/A+ font size in localStorage
│   └── app.js                 # Page-specific interactivity (call filters, thesis modal, KYC wizard)
├── index.html                 # Page 1: Market Overview
├── desks.html                 # Page 2: Research Desks & Pricing
├── vault.html                 # Page 3: Live Calls & Research Vault
├── academy.html               # Page 4: Academy & Mentorship
├── portal.html                # Page 5: Client Portal & Onboarding
└── compliance.html            # Page 6: SEBI Compliance & Disclosures
```

---

## Phase 3: Step-by-Step Build Execution
1. **Step 1 — Central Config & Tokens:** Create `RA/config/site.js` and `RA/styles/tokens.css` so every page shares a single source of truth for SEBI registration numbers, contact info, research calls, academy courses, and monthly complaints.
2. **Step 2 — Shared Chrome & Responsive Navigation:** Build `RA/styles/base.css`, `RA/scripts/layout.js`, and `RA/scripts/theme.js` implementing the complaints ticker, utility bar, sticky pill navbar, and mobile slide-over drawer.
3. **Step 3 — Home Page (`index.html`):** Implement the Obsidian dark hero (matching Sample Image 1), 3-desk strip, and light-mode Live Snapshot dashboard (matching Sample Image 2), plus testimonials and 6-step process.
4. **Step 4 — Desks & Vault Pages (`desks.html`, `vault.html`):** Build interactive billing toggles, research call status/desk filters, search input, and slide-over Conviction Thesis dossier modal.
5. **Step 5 — Academy & Client Portal (`academy.html`, `portal.html`):** Build curriculum accordions, fellowship cards, interactive Suitability & KYC Onboarding wizard, and Reg. 25 Audit Trail table.
6. **Step 6 — SEBI Compliance Hub (`compliance.html`):** Render full Registration Particulars, Monthly Investor Complaints table, Investor Charter, MITC, and SCORES/SmartODR links.

---

## Phase 4: Responsive & Accessibility Verification
1. **Viewport Matrix Check:** Inspect all 6 pages at `375x812` (iPhone), `768x1024` (iPad), `1024x768` (Laptop), `1440x900` (Desktop), and `1920x1080` (Ultrawide).
2. **Zero Horizontal Overflow:** Verify `document.documentElement.scrollWidth <= window.innerWidth` on every page and breakpoint.
3. **Interactive & Compliance Audit:** Verify theme toggle, `A-/A/A+` font scaling, mobile drawer open/close, call filtering, thesis modal, and presence of all mandatory SEBI RA disclosures on every page.
