import { SITE_CONFIG } from "../config/site.js";
import { applySavedPreferences, bindPreferenceControls } from "./theme.js";

const NAV_ITEMS = [
  { href: "index.html", label: "Overview", key: "home" },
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
  const vt = SITE_CONFIG.vintushtech;

  if (headerMount) {
    headerMount.innerHTML = `
      <div class="demo-strip" role="region" aria-label="Demo website disclaimer">
        <div class="container demo-strip-inner">
          <p class="demo-strip-text">
            <strong>Demo Website -</strong> Visual demonstration built by
            <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer">vintushtech</a>.
            All content, data, and services are illustrative.
          </p>
          <div class="demo-strip-actions">
            <a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer" class="demo-strip-link">More Demos</a>
            <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" class="demo-strip-cta">Build This for Your Firm &rarr;</a>
          </div>
        </div>
      </div>

      <div class="complaints-bar" role="region" aria-label="Monthly Investor Complaints Summary">
        <div class="container complaints-bar-inner">
          <div class="complaints-metrics">
            <span class="complaints-badge">INVESTOR COMPLAINTS · ${c.monthLabel}</span>
            <span class="complaint-stat">Start <strong>${c.pendingAtStart}</strong></span>
            <span class="complaint-stat">Received <strong>${c.received}</strong></span>
            <span class="complaint-stat">Resolved <strong>${c.resolved}</strong></span>
            <span class="complaint-stat">Pending <strong>${c.pendingAtEnd}</strong></span>
            <span class="complaint-stat">&gt; 3M <strong>${c.pendingOver3Months}</strong></span>
            <span class="complaint-stat">Avg days <strong>${c.avgResolutionDays}</strong></span>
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
          <div class="brand-lockup">
            <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer" class="brand-logo-link" title="Built by vintushtech" aria-label="Visit vintushtech (opens in new tab)">
              <img src="${vt.logoUrl}" alt="vintushtech logo" width="38" height="38" class="brand-logo-img" />
            </a>
            <a href="index.html" class="brand-text">
              <span class="brand-name">${SITE_CONFIG.brand.name}</span>
              <span class="brand-sub">SEBI RA Demo · Built by vintushtech</span>
            </a>
          </div>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${NAV_ITEMS.map(
              (item) =>
                `<a href="${item.href}" class="nav-link ${item.key === activePageKey ? "active" : ""}">${item.label}</a>`
            ).join("")}
          </nav>

          <div class="header-actions">
            <a href="portal.html" class="header-cta">Client Portal &rarr;</a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer-head">
          <div class="brand-lockup">
            <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer" class="brand-logo-link" aria-label="Visit vintushtech">
              <img src="${vt.logoUrl}" alt="vintushtech logo" width="32" height="32" class="brand-logo-img brand-logo-img-sm" />
            </a>
            <span class="brand-name">${SITE_CONFIG.brand.name}</span>
          </div>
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
          <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">Build This for Your Firm &rarr;</a>
          <a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%;">More Live Demos</a>
          <span class="sebi-pill-mini" style="justify-content:center;">Demo SEBI Reg: ${reg.sebiRegNo}</span>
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
                <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer" class="brand-logo-link" title="Built by vintushtech" aria-label="Visit vintushtech (opens in new tab)">
                  <img src="${vt.logoUrl}" alt="vintushtech logo" width="38" height="38" class="brand-logo-img" />
                </a>
                <div class="brand-text">
                  <span class="brand-name" style="color:#ffffff;">${SITE_CONFIG.brand.name}</span>
                  <span class="brand-sub" style="color:#9ca3af;">Illustrative RA Demo · Built by vintushtech</span>
                </div>
              </div>
              <p style="font-size:0.86rem; color:#9ca3af; max-width:34ch; margin:0 0 12px;">
                Lightweight SEBI Research Analyst (RA) demo interface showcasing research desks, watermarked dossiers, and statutory disclosures.
              </p>
              <p class="mono" style="font-size:0.75rem; color:#d1d5db; margin:0;">
                Demo SEBI: ${reg.sebiRegNo} · BSE: ${reg.bseEnlistmentNo}
              </p>
            </div>

            <div>
              <h3 class="footer-heading">Demo Pages</h3>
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
                <li><a href="compliance.html#mitc">MITC &amp; Escalation</a></li>
                <li><a href="${reg.scoresUrl}" target="_blank" rel="noopener noreferrer">SEBI SCORES &nearr;</a></li>
                <li><a href="${reg.odrUrl}" target="_blank" rel="noopener noreferrer">SmartODR Portal &nearr;</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Built by vintushtech</h3>
              <ul class="footer-links">
                <li><a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" style="color:#34d399; font-weight:600;">Book a Consultation &rarr;</a></li>
                <li><a href="https://vintushtech.com/services/sebi-compliance-software-development/" target="_blank" rel="noopener noreferrer">RA/IA Websites &amp; Portals &nearr;</a></li>
                <li><a href="https://vintushtech.com/services/pdf-drm-research-analysts/" target="_blank" rel="noopener noreferrer">Research Report PDF DRM &nearr;</a></li>
                <li><a href="https://vintushtech.com/services/sebi-digital-accessibility/" target="_blank" rel="noopener noreferrer">Digital Accessibility &nearr;</a></li>
                <li><a href="https://www.kpregtech.com/services/" target="_blank" rel="noopener noreferrer">SEBI Registration (KP RegTech) &nearr;</a></li>
                <li><a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer">More Live Demos &nearr;</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-demo-disclaimer">
            <strong>Demo Website -</strong> This is a visual demonstration created by
            <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer"><strong>vintushtech</strong> (https://vintushtech.com/)</a>.
            All content, data, services, and representations are illustrative and should not be considered real or authoritative.
          </div>

          <div class="footer-disclaimer">
            <strong>Illustrative SEBI Risk Disclosure:</strong> Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, enlistment with BSE, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${SITE_CONFIG.brand.name} (Demo). Engineered by <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer" style="color:#d1d5db; text-decoration:underline;">vintushtech</a>.</span>
            <span>Need a compliant RA site? <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" style="color:#34d399; font-weight:600;">Work with vintushtech &rarr;</a></span>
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
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
    }
  });
}
