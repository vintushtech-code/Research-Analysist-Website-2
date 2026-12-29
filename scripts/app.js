import { SITE_CONFIG } from "../config/site.js";
import { initSharedLayout } from "./layout.js";

const pageKey = document.body.dataset.page || "home";
initSharedLayout(pageKey);

/* ==========================================================================
   Shared Modal Helpers (Conviction Thesis)
   ========================================================================== */
export function openThesisModal(callId) {
  const call = SITE_CONFIG.researchCalls.find((c) => c.id === callId);
  const backdrop = document.getElementById("thesis-modal-backdrop");
  const body = document.getElementById("thesis-modal-body");
  if (!call || !backdrop || !body) return;

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:16px;">
      <div>
        <span class="kicker">${call.id} · ${call.desk}</span>
        <h2 class="serif-title" style="margin:6px 0 4px; font-size:1.6rem;">${call.symbol} - ${call.company}</h2>
        <span style="font-size:0.85rem; color:var(--text-muted);">${call.sector} · Published ${call.date}</span>
      </div>
      <button type="button" id="close-thesis-modal" class="mobile-drawer-close" aria-label="Close modal">&times;</button>
    </div>

    <div class="grid-2" style="gap:12px; margin-bottom:18px;">
      <div style="padding:12px 14px; border-radius:10px; background:var(--bg-surface-alt);">
        <div class="call-label">Entry Range</div>
        <div class="mono" style="font-weight:700;">${call.entryRange}</div>
      </div>
      <div style="padding:12px 14px; border-radius:10px; background:var(--bg-surface-alt);">
        <div class="call-label">Sample CMP (${call.delta})</div>
        <div class="mono" style="font-weight:700; color:${call.up ? "var(--status-bull)" : "var(--status-bear)"};">${call.liveCmp}</div>
      </div>
      <div style="padding:12px 14px; border-radius:10px; background:var(--bg-surface-alt);">
        <div class="call-label">Target / Hard SL</div>
        <div class="mono" style="font-weight:700;">${call.target} / ${call.stopLoss}</div>
      </div>
      <div style="padding:12px 14px; border-radius:10px; background:var(--bg-surface-alt);">
        <div class="call-label">Horizon · Risk-Reward</div>
        <div class="mono" style="font-weight:700;">${call.horizon} · ${call.riskReward}</div>
      </div>
    </div>

    <div style="padding:16px; border-radius:12px; border:1px solid var(--border-subtle); margin-bottom:18px;">
      <div class="call-label" style="margin-bottom:6px;">Conviction Thesis &amp; Rationale</div>
      <p style="margin:0; font-size:0.95rem; line-height:1.65;">${call.thesis}</p>
    </div>

    <p style="font-size:0.76rem; color:var(--text-muted); margin:0;">
      <strong>Illustrative Demo Notice:</strong> Sample Reg. 25 research note built by <a href="${SITE_CONFIG.vintushtech.homeUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary); font-weight:600;">vintushtech</a>. Not real investment advice.
    </p>
  `;

  backdrop.classList.add("open");
  document.getElementById("close-thesis-modal")?.addEventListener("click", () => {
    backdrop.classList.remove("open");
  });
}

document.getElementById("thesis-modal-backdrop")?.addEventListener("click", (e) => {
  if (e.target.id === "thesis-modal-backdrop") e.target.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("thesis-modal-backdrop")?.classList.remove("open");
  }
});

/* ==========================================================================
   Live Market Sync Engine (/api/live-market)
   ========================================================================== */
let liveFeedAvailable = true;

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatIndex(num) {
  return Number(num).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

async function syncLiveMarketPrices(force = false, onUpdated = null) {
  if (!force && !liveFeedAvailable) return;
  const badge = document.getElementById("live-sync-badge");
  if (badge) badge.textContent = "Syncing live prices...";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(`/api/live-market${force ? "?force=1" : ""}`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) {
      liveFeedAvailable = false;
      throw new Error("Live feed unavailable");
    }
    const data = await res.json();
    liveFeedAvailable = true;

    if (data.indices) {
      SITE_CONFIG.marketIndices.forEach((idx) => {
        const live = data.indices[idx.symbol];
        if (!live) return;
        idx.price = formatIndex(live.price);
        idx.delta = `${live.pct >= 0 ? "+" : ""}${live.pct.toFixed(2)}%`;
        idx.up = live.up;
        const ptsSign = live.diff >= 0 ? "+" : "";
        const suffix = idx.points.includes("·") ? idx.points.split("·")[1].trim() : "Live NSE/BSE";
        idx.points = `${ptsSign}${live.diff.toFixed(2)} pts · ${suffix}`;
      });
    }

    if (data.stocks) {
      SITE_CONFIG.researchCalls.forEach((call) => {
        const live = data.stocks[call.symbol];
        if (!live) return;
        call.liveCmp = formatINR(live.price);
        call.delta = `${live.pct >= 0 ? "+" : ""}${live.pct.toFixed(2)}%`;
        call.up = live.up;
      });
    }

    if (badge) {
      badge.textContent = `LIVE (${data.liveCount} feeds) · ${data.updatedAt}`;
    }
    if (typeof onUpdated === "function") onUpdated();
  } catch {
    if (badge) badge.textContent = "Illustrative Snapshot";
  } finally {
    clearTimeout(timer);
  }
}

/* ==========================================================================
   Helper: Render Research Call Row & vintushtech Services
   ========================================================================== */
function renderCallRow(call) {
  const statusClass =
    call.status === "Target Hit" ? "hit" : call.status.includes("Hold") ? "hold" : "open";
  return `
    <article class="call-row" data-call-id="${call.id}" tabindex="0" role="button" aria-label="Inspect ${call.symbol} conviction thesis">
      <div>
        <div class="call-symbol">${call.symbol}</div>
        <span class="desk-tag">${call.desk}</span>
      </div>
      <div>
        <div class="call-label">Entry Range</div>
        <div class="mono" style="font-weight:600;">${call.entryRange}</div>
      </div>
      <div>
        <div class="call-label">Sample CMP</div>
        <div class="mono" style="font-weight:700;">${call.liveCmp}</div>
      </div>
      <div>
        <div class="call-label">Target / Hard SL</div>
        <div class="mono" style="font-size:0.86rem;">${call.target} / ${call.stopLoss}</div>
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
        <span class="mono" style="font-weight:700; color:${call.up ? "var(--status-bull)" : "var(--status-bear)"};">
          ${call.up ? "UP" : "DOWN"} ${call.delta}
        </span>
        <span class="status-pill ${statusClass}">${call.status}</span>
      </div>
    </article>
  `;
}

function bindCallRowInteractions(container) {
  if (!container) return;
  container.querySelectorAll("[data-call-id]").forEach((el) => {
    const open = () => openThesisModal(el.dataset.callId);
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* ==========================================================================
   Page-Specific Hydrators
   ========================================================================== */
if (pageKey === "home") {
  const indicesEl = document.getElementById("market-indices");
  const snapshotEl = document.getElementById("home-calls-snapshot");

  const renderHomeMarket = () => {
    if (indicesEl) {
      indicesEl.innerHTML = SITE_CONFIG.marketIndices
        .map(
          (idx) => `
        <div class="index-card">
          <div class="index-head">
            <span class="index-symbol">${idx.symbol}</span>
            <span class="delta-badge ${idx.up ? "up" : "down"}">${idx.up ? "↗" : "↘"} ${idx.delta}</span>
          </div>
          <div class="index-price">${idx.price}</div>
          <div class="index-meta">${idx.points}</div>
        </div>`
        )
        .join("");
    }

    if (snapshotEl) {
      snapshotEl.innerHTML = SITE_CONFIG.researchCalls.slice(0, 5).map(renderCallRow).join("");
      bindCallRowInteractions(snapshotEl);
    }
  };

  renderHomeMarket();
  syncLiveMarketPrices(false, renderHomeMarket);
  document.getElementById("refresh-live-btn")?.addEventListener("click", () => {
    syncLiveMarketPrices(true, renderHomeMarket);
  });
  setInterval(() => syncLiveMarketPrices(false, renderHomeMarket), 25000);

  const deskStripEl = document.getElementById("hero-desk-strip");
  if (deskStripEl) {
    deskStripEl.innerHTML = SITE_CONFIG.desks
      .map(
        (d, i) => `
      <a href="desks.html#${d.id}" class="desk-mini-card">
        <div style="display:flex; align-items:center; gap:14px; min-width:0;">
          <div class="desk-mini-icon">0${i + 1}</div>
          <div style="min-width:0;">
            <div style="font-weight:700; color:var(--text-primary); font-size:0.95rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${d.name}</div>
            <div class="mono" style="color:var(--accent-primary); font-size:0.82rem; font-weight:700;">${d.priceAnnual}/yr</div>
            <div style="font-size:0.76rem; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${d.horizon} · ${d.tagline}</div>
          </div>
        </div>
        <span class="desk-arrow-btn" aria-hidden="true">&nearr;</span>
      </a>`
      )
      .join("");
  }

  const sectorBody = document.getElementById("home-sector-tbody");
  if (sectorBody) {
    sectorBody.innerHTML = SITE_CONFIG.sectorCoverage
      .map(
        (s) => `
      <tr>
        <td data-label="Sector" style="font-weight:700;">${s.sector}</td>
        <td data-label="Key Names" style="color:var(--text-secondary);">${s.names}</td>
        <td data-label="Stance"><span class="status-pill hit">${s.stance}</span></td>
        <td data-label="Coverage" class="mono">${s.count}</td>
      </tr>`
      )
      .join("");
  }

  const processEl = document.getElementById("home-process");
  if (processEl) {
    processEl.innerHTML = SITE_CONFIG.processSteps
      .map(
        (p) => `
      <div class="feature-card">
        <span class="kicker">STEP ${p.step}</span>
        <h3 style="margin:0; font-size:1.06rem;">${p.title}</h3>
        <p style="margin:0; font-size:0.88rem; color:var(--text-secondary);">${p.description}</p>
      </div>`
      )
      .join("");
  }

  const vtServicesEl = document.getElementById("vintushtech-services");
  if (vtServicesEl) {
    vtServicesEl.innerHTML = SITE_CONFIG.vintushtech.services
      .map(
        (s) => `
      <article class="feature-card vt-service-card">
        <span class="kicker">${s.tag}</span>
        <h3 style="margin:0; font-size:1.06rem;">${s.title}</h3>
        <p style="margin:0; font-size:0.86rem; color:var(--text-secondary); flex:1;">${s.description}</p>
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="vt-service-link">${s.ctaLabel} &nearr;</a>
      </article>`
      )
      .join("");
  }

  const testimonialsEl = document.getElementById("home-testimonials");
  if (testimonialsEl) {
    testimonialsEl.innerHTML = SITE_CONFIG.testimonials
      .map(
        (t) => `
      <blockquote class="feature-card" style="margin:0;">
        <div style="color:var(--accent-primary); font-family:var(--font-serif); font-size:1.85rem; line-height:1;">&ldquo;</div>
        <p style="margin:0; font-size:0.92rem; color:var(--text-secondary); flex:1;">${t.quote}</p>
        <footer style="padding-top:10px; border-top:1px solid var(--border-subtle);">
          <div style="font-weight:700; font-size:0.9rem;">${t.author}</div>
          <div style="font-size:0.76rem; color:var(--text-muted);">${t.role}</div>
        </footer>
      </blockquote>`
      )
      .join("");
  }

  const faqEl = document.getElementById("home-faqs");
  if (faqEl) {
    faqEl.innerHTML = SITE_CONFIG.faqs
      .map(
        (f, i) => `
      <details class="accordion-item" ${i === 0 ? "open" : ""}>
        <summary>${f.q}</summary>
        <div class="accordion-body">${f.a}</div>
      </details>`
      )
      .join("");
  }
}

if (pageKey === "desks") {
  const desksGrid = document.getElementById("desks-pricing-grid");
  let billing = "annual";

  const renderDesks = () => {
    if (!desksGrid) return;
    const periodLabel =
      billing === "annual" ? "per year" : billing === "half" ? "per 6 months" : "per quarter";

    desksGrid.innerHTML = SITE_CONFIG.desks
      .map((d, i) => {
        const price =
          billing === "annual"
            ? d.priceAnnual
            : billing === "half"
              ? d.priceHalfYear
              : d.priceQuarter;
        return `
        <article id="${d.id}" class="feature-card ${i === 1 ? "featured" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="kicker">${d.horizon}</span>
            <span class="delta-badge up">${d.riskReward}</span>
          </div>
          <h2 class="serif-title" style="margin:0; font-size:1.5rem;">${d.name}</h2>
          <p style="margin:0; font-size:0.9rem; color:var(--text-secondary);">${d.description}</p>
          <div style="padding-block:12px; border-block:1px solid var(--border-subtle);">
            <span class="mono" style="font-size:2rem; font-weight:800;">${price}</span>
            <span style="font-size:0.84rem; color:var(--text-muted);"> ${periodLabel} + GST</span>
          </div>
          <ul class="check-list" style="flex:1;">
            ${d.deliverables.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <a href="portal.html#onboarding" class="btn ${i === 1 ? "btn-primary" : "btn-outline"}" style="width:100%;">
            Preview KYC Flow &rarr;
          </a>
        </article>`;
      })
      .join("");
  };

  document.querySelectorAll("[data-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      billing = btn.dataset.billing;
      document.querySelectorAll("[data-billing]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDesks();
    });
  });

  const matrixBody = document.getElementById("desks-matrix-tbody");
  if (matrixBody) {
    const rows = [
      ["Holding Horizon", "2-6 Weeks", "4-12 Weeks", "12-24 Months", "All Horizons"],
      ["Research Cadence", "3-5 setups/mo", "4-6 mandates/mo", "12-15 dossiers/yr", "All Desks Combined"],
      ["Max Open Calls", "6 Positions", "8 Positions", "12-15 Holdings", "Full Coverage"],
      ["Stop-Loss Rule", "Mandatory", "Mandatory", "Thesis Review", "Mandatory"],
      ["Annual Fee (+18% GST)", "₹14,999", "₹19,999", "₹17,999", "₹34,999 (Save ₹17,998)"],
    ];
    matrixBody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td data-label="Parameter" style="font-weight:700;">${r[0]}</td>
        <td data-label="BO Beast" class="mono">${r[1]}</td>
        <td data-label="Swing Sniper" class="mono">${r[2]}</td>
        <td data-label="Value Hunter" class="mono">${r[3]}</td>
        <td data-label="Elite Pro" class="mono" style="color:var(--accent-primary); font-weight:700;">${r[4]}</td>
      </tr>`
      )
      .join("");
  }

  renderDesks();
}

if (pageKey === "vault") {
  const vaultList = document.getElementById("vault-calls-list");
  const searchInput = document.getElementById("vault-search");
  const dossiersGrid = document.getElementById("vault-dossiers-grid");
  let activeFilter = "ALL";
  let query = "";

  const renderVault = () => {
    if (!vaultList) return;
    const filtered = SITE_CONFIG.researchCalls.filter((c) => {
      const matchesFilter =
        activeFilter === "ALL" ||
        c.status.toLowerCase().includes(activeFilter.toLowerCase()) ||
        c.desk.toLowerCase().includes(activeFilter.toLowerCase());
      const matchesQuery =
        !query ||
        c.symbol.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.sector.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });

    vaultList.innerHTML = filtered.length
      ? filtered.map(renderCallRow).join("")
      : `<div style="padding:28px; text-align:center; color:var(--text-muted);">No research calls match your current filter.</div>`;

    bindCallRowInteractions(vaultList);
  };

  document.querySelectorAll("[data-vault-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.vaultFilter;
      document.querySelectorAll("[data-vault-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderVault();
    });
  });

  searchInput?.addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    renderVault();
  });

  if (dossiersGrid) {
    dossiersGrid.innerHTML = SITE_CONFIG.dossiers
      .map(
        (doc) => `
      <article class="feature-card">
        <span class="kicker">${doc.category} · ${doc.date}</span>
        <h3 class="serif-title" style="margin:0; font-size:1.25rem;">${doc.title}</h3>
        <p style="margin:0; font-size:0.88rem; color:var(--text-secondary); flex:1;">${doc.summary}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:12px; border-top:1px solid var(--border-subtle);">
          <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${doc.pages}</span>
          <a href="portal.html" class="complaints-link" style="color:var(--accent-primary);">View in Portal &rarr;</a>
        </div>
      </article>`
      )
      .join("");
  }

  renderVault();
  syncLiveMarketPrices(false, renderVault);
  document.getElementById("refresh-live-btn")?.addEventListener("click", () => {
    syncLiveMarketPrices(true, renderVault);
  });
  setInterval(() => syncLiveMarketPrices(false, renderVault), 25000);
}

if (pageKey === "academy") {
  const academyGrid = document.getElementById("academy-courses-grid");
  if (academyGrid) {
    academyGrid.innerHTML = SITE_CONFIG.academyCourses
      .map(
        (c) => `
      <article class="feature-card ${c.featured ? "featured" : ""}">
        <span class="kicker">${c.code}</span>
        <h2 class="serif-title" style="margin:0; font-size:1.4rem; min-height:2.4em;">${c.title}</h2>
        <div class="mono" style="font-size:0.82rem; color:var(--text-muted);">${c.duration}</div>
        <div style="padding-block:12px; border-block:1px solid var(--border-subtle);">
          <span class="mono" style="font-size:1.9rem; font-weight:800;">${c.price}</span>
          <span style="font-size:0.82rem; color:var(--text-muted);"> incl. materials</span>
        </div>
        <ul class="check-list" style="flex:1;">
          ${c.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <a href="portal.html#onboarding" class="btn ${c.featured ? "btn-primary" : "btn-outline"}" style="width:100%;">
          Preview Enrollment &rarr;
        </a>
      </article>`
      )
      .join("");
  }

  const syllabusEl = document.getElementById("academy-syllabus");
  if (syllabusEl) {
    syllabusEl.innerHTML = SITE_CONFIG.academySyllabus
      .map(
        (s, i) => `
      <details class="accordion-item" ${i === 0 ? "open" : ""}>
        <summary><span><span class="mono" style="color:var(--accent-primary); margin-right:10px;">${s.week}</span> ${s.title}</span></summary>
        <div class="accordion-body">${s.detail}</div>
      </details>`
      )
      .join("");
  }
}

if (pageKey === "portal") {
  const auditEl = document.getElementById("portal-audit-tbody");
  if (auditEl) {
    auditEl.innerHTML = SITE_CONFIG.auditLogs
      .map(
        (log) => `
      <tr>
        <td data-label="Timestamp" class="mono">${log.timestamp}</td>
        <td data-label="Ref ID" class="mono">${log.ref}</td>
        <td data-label="Event">${log.event}</td>
        <td data-label="Digest" class="mono">${log.hash}</td>
        <td data-label="Status"><span class="status-pill hit">${log.status}</span></td>
      </tr>`
      )
      .join("");
  }

  const wizardForm = document.getElementById("onboarding-form");
  const wizardStatus = document.getElementById("onboarding-status");
  wizardForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (wizardStatus) {
      wizardStatus.style.display = "flex";
      wizardStatus.innerHTML = `
        <div>
          <strong>Demo Form Notice -</strong> No data was submitted because this is a static demo built by <strong>vintushtech</strong>. Want a live KYC &amp; client portal for your RA firm?
        </div>
        <a href="${SITE_CONFIG.vintushtech.contactUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; min-height:40px; font-size:0.84rem;">
          Contact vintushtech &rarr;
        </a>
      `;
    }
    wizardForm.reset();
  });
}

if (pageKey === "compliance") {
  const particularsEl = document.getElementById("compliance-particulars-tbody");
  const r = SITE_CONFIG.regulatory;
  if (particularsEl) {
    const rows = [
      ["Name as Registered with SEBI", r.registeredName],
      ["Trade Names", r.tradeNames],
      ["Type of Registration", r.entityType],
      ["SEBI Registration Number", r.sebiRegNo],
      ["BSE Enlistment Number", r.bseEnlistmentNo],
      ["NISM Certification", r.nismCert],
      ["Validity of Registration", r.validity],
      ["Principal Officer", r.principalOfficer],
      ["Grievance Officer", `${r.grievanceOfficer} (${SITE_CONFIG.contact.grievanceEmail})`],
      ["Registered Office Address", r.registeredAddress],
    ];
    particularsEl.innerHTML = rows
      .map(
        ([k, v]) => `
      <tr>
        <td data-label="Particular" style="font-weight:600; color:var(--text-secondary);">${k}</td>
        <td data-label="Details" class="mono">${v}</td>
      </tr>`
      )
      .join("");
  }

  const complaintsEl = document.getElementById("compliance-complaints-tbody");
  if (complaintsEl) {
    complaintsEl.innerHTML = SITE_CONFIG.monthlyComplaintsTable
      .map(
        (row) => `
      <tr style="${row.isTotal ? "font-weight:700; background:var(--bg-surface-alt);" : ""}">
        <td data-label="Received From">${row.source}</td>
        <td data-label="Pending Start" class="mono">${row.pendingStart}</td>
        <td data-label="Received" class="mono">${row.received}</td>
        <td data-label="Resolved" class="mono">${row.resolved}</td>
        <td data-label="Total Pending" class="mono">${row.totalPending}</td>
        <td data-label="Pending > 3M" class="mono">${row.pending3M}</td>
        <td data-label="Avg Days" class="mono">${row.avgDays}</td>
      </tr>`
      )
      .join("");
  }

  const annualEl = document.getElementById("compliance-annual-tbody");
  if (annualEl) {
    annualEl.innerHTML = SITE_CONFIG.annualComplaintsTable
      .map(
        (row) => `
      <tr>
        <td data-label="Financial Year" class="mono" style="font-weight:700;">${row.fy}</td>
        <td data-label="Carried Forward" class="mono">${row.carriedForward}</td>
        <td data-label="Received" class="mono">${row.received}</td>
        <td data-label="Resolved" class="mono">${row.resolved}</td>
        <td data-label="Pending" class="mono">${row.pending}</td>
      </tr>`
      )
      .join("");
  }
}
