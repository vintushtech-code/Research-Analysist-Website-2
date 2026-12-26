# Design System Specification (`design.md`)

This document defines the visual language, design tokens, typography, component architecture, and multi-screen responsive grid for the **Research Analyst (RA) Multi-Page Website**, synthesizing:
1. **Uploaded Sample Images:** Obsidian dark-mode private-wealth hero (`#0B0D10` + `#F59E0B` Amber + `#10B981` Emerald) paired with a crisp light-mode (`#F8FAFC`) institutional client portal & live calls dashboard.
2. **Reference Site (`kalphora.com`):** Dual-pillar architecture (**Equity Research** + **Academy**), fee-only conflict-free positioning, and prominent SEBI RA trust cues.
3. **Workspace `example/` Library (90 screenshots):** Real-world SEBI RA/IA compliance patterns from `myfinancial.in` (top complaints bar, editorial serif accents, regulatory particulars table), `kamatcapital.com` (utility bar, trust strip), `chandelstreetcapital.com` (high-contrast testimonial cards), `tradearc.in` (structured footer & market news cards), and `cvlkra.com` (text-size accessibility `A- / A / A+` and KYC verification cues).

---

## 1. Color Tokens (Dual-Surface Hybrid System)

| Token | Light Surface | Dark / Hero Surface | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` | `#0B0D10` | Page background |
| `--bg-surface` | `#FFFFFF` | `#13161B` | Elevated cards, tables, modals |
| `--bg-surface-alt` | `#F1F5F9` | `#1A1E25` | Hover states, subtle inset panels |
| `--border-subtle` | `#E2E8F0` | `rgba(255, 255, 255, 0.08)` | 1px hairline card & table borders |
| `--text-primary` | `#0F172A` | `#F8FAFC` | Headlines, primary data |
| `--text-secondary` | `#475569` | `#94A3B8` | Descriptions, subtitles |
| `--text-muted` | `#64748B` | `#64748B` | Labels, timestamps, disclaimers |
| `--accent-gold` | `#D97706` | `#F59E0B` | Primary CTA buttons, VIP desk highlights |
| `--accent-gold-hover` | `#B45309` | `#FBBF24` | Button hover state |
| `--status-bull` | `#059669` | `#10B981` | Positive alpha, Target Hit, Verified KYC |
| `--status-bull-bg` | `#ECFDF5` | `rgba(16, 185, 129, 0.12)` | Bullish pill backgrounds |
| `--status-bear` | `#DC2626` | `#EF4444` | Hard SL, negative delta |
| `--status-bear-bg` | `#FEF2F2` | `rgba(239, 68, 68, 0.12)` | Bearish pill backgrounds |

---

## 2. Typography Scale (Fluid `clamp()` for Every Screen)

- **Display / Hero (`Plus Jakarta Sans`, 700–800):** `clamp(2.25rem, 4.5vw, 4rem)`, line-height `1.05`, letter-spacing `-0.03em`.
- **Editorial Accent (`Newsreader`, 400–500 Italic):** Used sparingly for high-conviction sub-phrases and thesis pull-quotes.
- **Section Headings (`Plus Jakarta Sans`, 700):** `clamp(1.5rem, 2.5vw, 2.25rem)`, line-height `1.2`, letter-spacing `-0.02em`.
- **Body (`Plus Jakarta Sans`, 400–500):** `1rem` (`16px`), scaled dynamically by `data-font-size="sm|md|lg"` (`14px | 16px | 18px`) via the `A- / A / A+` utility bar.
- **Financial & Regulatory Data (`IBM Plex Mono`, 500–600):** Always `font-variant-numeric: tabular-nums` for prices, percentages, SEBI Reg Nos, and complaints counts.

---

## 3. Responsive Breakpoints & Layout Grid

| Breakpoint | Width | Grid & Navigation Behavior |
| :--- | :--- | :--- |
| **Small Mobile** | `320px – 479px` | 1-column stack, `16px` container padding, compact utility bar, slide-over mobile nav drawer, tables transform into stacked data cards. |
| **Large Mobile** | `480px – 639px` | 1-column stack with 2-column mini stat grids (e.g., 2x2 index tickers). |
| **Tablet** | `640px – 1023px` | 2-column card grids (`Desks`, `Academy`, `Market Indices`), condensed pill nav or drawer. |
| **Laptop** | `1024px – 1279px` | 12-column grid, 3-column desk cards, 7/5 hero & dashboard split, full desktop pill nav. |
| **Desktop & Ultrawide** | `1280px – 2560px+` | Centered `max-width: 1360px` container, generous vertical rhythm (`96px` section padding), 4-column index strip, 8/4 dashboard split. |

---

## 4. Core Component Inventory (For Figma Library & Code)

1. **Top Regulatory & Utility Chrome:**
   - **Complaints Ticker Bar:** `NOV 2026` summary (`Pending at start`, `Received`, `Resolved`, `Pending > 3M`, `Avg resolution`) + `Full table →` link to `compliance.html`.
   - **Utility Bar:** Phone, Email, SEBI/BSE pill, `A- / A / A+` text-size buttons, `DARK / LIGHT` theme toggle.
   - **Pill Navigation Header:** Brand crest + name, centered pill nav (`Market Overview`, `Research Desks`, `Research Vault`, `Academy`, `Client Portal`, `Compliance`), right-side tier/CTA pills + mobile hamburger trigger.
2. **Hero & Desk Strip (Sample Image 1):**
   - Left column: Mandate pill, bold uppercase headline, concise fee-only value prop, dual CTAs, 3-metric trust bar.
   - Right column: Rounded `16px` architectural showcase card with bottom overlay (`Active HNI/Retail Clients` + `Alpha Sample` badge).
   - Bottom 3-column Desk Cards: Thumbnail, Desk Name, Annual Price, Rating/Risk-Reward meta, circular `↗` action button.
3. **Live Portal & Calls Snapshot (Sample Image 2):**
   - 4-column Market Index Cards (`NIFTY 50`, `SENSEX`, `BANK NIFTY`, `INDIA VIX`) with delta badges.
   - Interactive `Momentum Research Calls` table (Symbol, Desk tag, Entry Range, Live CMP, Target / Hard SL, Delta %, Status badge). *Auto-transforms to clean stacked cards below `768px`.*
   - Sidebar Stack: Dark `Active Membership Pass` card, `Digital KYC & E-Sign Consent` card, `SEBI Reg. 25 Audit Shield` card.
4. **SEBI-Compliant Footer:**
   - 4-column layout: Brand & SEBI Registration summary, Quick Links, Regulatory & Grievance (SCORES, SmartODR, Investor Charter, MITC), Newsletter / Desk Hours + Mandatory SEBI Risk Disclaimer banner.
