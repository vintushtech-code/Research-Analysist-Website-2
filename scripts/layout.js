import { SITE_CONFIG } from "../config/site.js";
import { applySavedPreferences, bindPreferenceControls } from "./theme.js";

const NAV_ITEMS = [
  { href: "index.html", label: "Market Overview", key: "home" },
  { href: "desks.html", label: "Research Desks", key: "desks" },
  { href: "vault.html", label: "Research Vault", key: "vault" },
  { href: "academy.html", label: "Academy", key: "academy" },
  { href: "portal.html", label: "Client Portal", key: "portal" },
  { href: "compliance.html", label: "SEBI Compliance", key: "compliance" },
];

export function initSharedLayout(activePageKey) {
  applySavedPreferences();

  const headerMount = document.getElementById("shared-header");
  const footerMount = document.getElementById("shared-footer");
  const c = SITE_CONFIG.complaintsSummary;
  const reg = SITE_CONFIG.regulatory;
  const contact = SITE_CONFIG.contact;

  if (headerMount) {
    headerMount.innerHTML = `
      <div class="complaints-bar" role="region" aria-label="Monthly Investor Complaints Summary">
        <div class="container complaints-bar-inner">
          <div class="complaints-metrics">
            <span class="complaints-badge">INVESTOR COMPLAINTS · ${c.monthLabel}</span>
            <span class="complaint-stat">Pending at start <strong>${c.pendingAtStart}</strong></span>
            <span class="complaint-stat">Received <strong>${c.received}</strong></span>
            <span class="complaint-stat">Resolved <strong>${c.resolved}</strong></span>
            <span class="complaint-stat">Pending <strong>${c.pendingAtEnd}</strong></span>
            <span class="complaint-stat">Pending &gt; 3M <strong>${c.pendingOver3Months}</strong></span>
            <span class="complaint-stat">Avg resolution <strong>${c.avgResolutionDays} days</strong></span>
          </div>
          <a href="compliance.html#complaints" class="complaints-link">Full table &rarr;</a>
        </div>
      </div>

      <div class="utility-bar">
        <div class="container utility-bar-inner">
          <div class="utility-contacts">
            <a href="tel:${contact.phone.replace(/\s+/g, "")}">${contact.phone}</a>
            <a href="mailto:${contact.email}">${contact.email}</a>
            <span class="sebi-pill-mini">SEBI: ${reg.sebiRegNo} · BSE: ${reg.bseEnlistmentNo}</span>
          </div>
          <div class="utility-controls">
            <div class="control-group" role="group" aria-label="Text size">
              <button type="button" class="control-btn" data-font-btn="sm" aria-pressed="false">A-</button>
              <button type="button" class="control-btn" data-font-btn="md" aria-pressed="true">A</button>
              <button type="button" class="control-btn" data-font-btn="lg" aria-pressed="false">A+</button>
            </div>
            <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle color theme">DARK</button>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-lockup">
            <span class="brand-crest" aria-hidden="true">V</span>
            <span class="brand-text">
              <span class="brand-name">${SITE_CONFIG.brand.name}</span>
              <span class="brand-sub">Private Wealth &amp; SEBI RA Research</span>
            </span>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${NAV_ITEMS.map(
              (item) =>
                `<a href="${item.href}" class="nav-link ${item.key === activePageKey ? "active" : ""}">${item.label}</a>`
            ).join("")}
          </nav>

          <div class="header-actions">
            <a href="portal.html" class="header-cta">Client Portal &rarr;</a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer-head">
          <span class="brand-name">${SITE_CONFIG.brand.name}</span>
          <button type="button" class="mobile-drawer-close" id="mobile-menu-close" aria-label="Close navigation menu">&times;</button>
        </div>
        <nav class="mobile-nav-list">
          ${NAV_ITEMS.map(
            (item) =>
              `<a href="${item.href}" class="mobile-nav-link ${item.key === activePageKey ? "active" : ""}">
                <span>${item.label}</span>
                <span>&rarr;</span>
              </a>`
          ).join("")}
        </nav>
        <div style="margin-top:auto; display:flex; flex-direction:column; gap:10px;">
          <span class="sebi-pill-mini" style="justify-content:center;">SEBI Reg: ${reg.sebiRegNo}</span>
          <a href="portal.html" class="btn btn-primary" style="width:100%;">Access Client Portal</a>
        </div>
      </aside>
    `;

    bindPreferenceControls();
    bindMobileDrawer();
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-lockup" style="margin-bottom:14px;">
                <span class="brand-crest" aria-hidden="true">V</span>
                <span class="brand-text">
                  <span class="brand-name" style="color:#ffffff;">${SITE_CONFIG.brand.name}</span>
                  <span class="brand-sub" style="color:#9ca3af;">${reg.entityType}</span>
                </span>
              </div>
              <p style="font-size:0.86rem; color:#9ca3af; max-width:36ch; margin:0 0 12px;">
                Fee-only, conflict-free equity research and investor education. Zero broker commissions or sponsored coverage.
              </p>
              <p class="mono" style="font-size:0.76rem; color:#d1d5db; margin:0;">
                SEBI: ${reg.sebiRegNo} · BSE: ${reg.bseEnlistmentNo}
              </p>
            </div>

            <div>
              <h3 class="footer-heading">Research &amp; Portal</h3>
              <ul class="footer-links">
                <li><a href="index.html">Market Overview</a></li>
                <li><a href="desks.html">Research Desks &amp; Pricing</a></li>
                <li><a href="vault.html">Live Calls &amp; Research Vault</a></li>
                <li><a href="academy.html">Vajra Academy</a></li>
                <li><a href="portal.html">Client Portal &amp; KYC</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">SEBI Compliance</h3>
              <ul class="footer-links">
                <li><a href="compliance.html#particulars">Registration Particulars</a></li>
                <li><a href="compliance.html#complaints">Monthly Complaints Table</a></li>
                <li><a href="compliance.html#charter">Investor Charter</a></li>
                <li><a href="compliance.html#mitc">MITC &amp; Disclosures</a></li>
                <li><a href="${reg.scoresUrl}" target="_blank" rel="noopener">SEBI SCORES Portal &nearr;</a></li>
                <li><a href="${reg.odrUrl}" target="_blank" rel="noopener">SmartODR Portal &nearr;</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Analyst Desk</h3>
              <ul class="footer-links">
                <li><a href="mailto:${contact.email}">${contact.email}</a></li>
                <li><a href="mailto:${contact.grievanceEmail}">${contact.grievanceEmail}</a></li>
                <li><span>${contact.phone}</span></li>
                <li><span>${contact.workingHours}</span></li>
                <li style="font-size:0.78rem; color:#6b7280;">${reg.registeredAddress}</li>
              </ul>
            </div>
          </div>

          <div class="footer-disclaimer">
            <strong>Standard SEBI Risk Disclaimer:</strong> Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, enlistment with BSE, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${SITE_CONFIG.brand.name}. Principal Officer: ${reg.principalOfficer}.</span>
            <span>Grievance Officer: ${reg.grievanceOfficer} (${contact.grievanceEmail})</span>
          </div>
        </div>
      </footer>
    `;
  }
}

function bindMobileDrawer() {
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("mobile-drawer-backdrop");

  if (!openBtn || !drawer || !backdrop) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
    openBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));
}
