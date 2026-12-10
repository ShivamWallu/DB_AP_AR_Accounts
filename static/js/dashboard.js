const Dashboard = {
  _drillBound: false,

  bindDrillDowns() {
    if (this._drillBound) return;
    this._drillBound = true;

    const goToView = (viewName, verifyFilter = null) => {
      if (!window.App) return;
      if (viewName === "master" && App.dtMaster && verifyFilter) {
        App.dtMaster.verifyStatus = verifyFilter;
        const c = document.getElementById(App.dtMaster.containerId);
        if (c) {
          c.querySelectorAll(".verify-radio-pill").forEach(p => {
            p.classList.toggle("active", (p.dataset.value || "all") === verifyFilter);
          });
        }
      }
      App.navigate(viewName);
    };

    const bindClick = (id, viewName, verifyFilter = null) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.cursor = "pointer";
        el.addEventListener("click", () => goToView(viewName, verifyFilter));
      }
    };

    bindClick("dash-card-consolidated", "master");
    bindClick("dash-card-daybook", "daybook");
    bindClick("dash-card-ap", "ap");
    bindClick("dash-card-ar", "ar");
    bindClick("dash-card-pending-verify", "master", "pending");
  },

  async load() {
    this.bindDrillDowns();
    const activeDate = (window.App && App.globalSelectedDate) ? App.globalSelectedDate : "";
    const params = activeDate ? { date_from: activeDate, date_to: activeDate } : {};
    try {
      const stats = await API.getDashboardStats(params);
      if (stats) {
        sessionStorage.setItem("cached_dashboard_stats", JSON.stringify(stats));
        this.renderAll(stats, activeDate);
      }
    } catch (err) {
      console.error("Failed to load live dashboard:", err);
      // Graceful fallback without noisy error toast when switching dates
      try {
        const cached = sessionStorage.getItem("cached_dashboard_stats");
        if (cached) {
          this.renderAll(JSON.parse(cached), activeDate);
        }
      } catch (_) {}
    }
  },

  renderAll(stats, activeDate = "") {
    if (!stats) return;
    this.renderOverviewCards(stats);
    this.renderFinancialAndAudit(stats);
    this.renderDistributions(stats, activeDate);
  },

  renderOverviewCards(stats) {
    const consEl = document.getElementById("stat-total-consolidated");
    const dbEl = document.getElementById("stat-total-daybook");
    const apEl = document.getElementById("stat-total-ap");
    const arEl = document.getElementById("stat-total-ar");
    if (consEl) consEl.innerText = (stats.total_consolidated_records || 0).toLocaleString("en-IN");
    if (dbEl) dbEl.innerText = (stats.total_daybook_records || 0).toLocaleString("en-IN");
    if (apEl) apEl.innerText = (stats.total_ap_records || 0).toLocaleString("en-IN");
    if (arEl) arEl.innerText = (stats.total_ar_records || 0).toLocaleString("en-IN");

    const syncEl = document.getElementById("stat-last-upload");
    if (syncEl) {
      syncEl.innerText = stats.last_upload_date
        ? `${stats.last_upload_date}${stats.last_upload_time ? " " + stats.last_upload_time : ""}`
        : "Not synced for this date";
    }
  },

  renderFinancialAndAudit(stats) {
    const apAmtEl = document.getElementById("stat-ap-amount");
    const arAmtEl = document.getElementById("stat-ar-amount");
    const taxAmtEl = document.getElementById("stat-total-taxes");

    const formatCurrency = (num) => "₹ " + Number(num || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    if (apAmtEl) apAmtEl.innerText = formatCurrency(stats.ap_total_amount);
    if (arAmtEl) arAmtEl.innerText = formatCurrency(stats.ar_total_amount);
    if (taxAmtEl) taxAmtEl.innerText = formatCurrency(stats.total_tax_collected_or_paid);

    const verifiedEl = document.getElementById("stat-verified-count");
    const pendingEl = document.getElementById("stat-pending-verify");
    const pctEl = document.getElementById("stat-verify-pct");
    const barEl = document.getElementById("stat-verify-progress-bar");
    const backDateEl = document.getElementById("stat-backdate-alerts");
    const lateApprEl = document.getElementById("stat-lateappr-alerts");

    const vCount = stats.verified_count || 0;
    const pCount = stats.pending_verify_count || 0;
    const pct = stats.verification_pct || 0;

    if (verifiedEl) verifiedEl.innerText = vCount.toLocaleString("en-IN");
    if (pendingEl) pendingEl.innerText = pCount.toLocaleString("en-IN");
    if (pctEl) pctEl.innerText = `${pct}%`;
    if (barEl) barEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    if (backDateEl) backDateEl.innerText = (stats.back_date_count || 0).toLocaleString("en-IN");
    if (lateApprEl) lateApprEl.innerText = (stats.late_approval_count || 0).toLocaleString("en-IN");
  },

  renderDistributions(stats, activeDate = "") {
    const dispDate = (activeDate && window.App && App.formatDisplayDate)
      ? App.formatDisplayDate(activeDate)
      : (stats.active_date_display || "");
    const emptySuffix = dispDate ? ` for ${dispDate}` : "";

    // Render Top Sites
    const siteListEl = document.getElementById("dashboard-site-list");
    if (siteListEl) {
      if (!stats.site_distribution || stats.site_distribution.length === 0) {
        siteListEl.innerHTML = `<div style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem 0;">No site records${emptySuffix}.</div>`;
      } else {
        const maxCount = Math.max(...stats.site_distribution.map(s => s.count), 1);
        siteListEl.innerHTML = stats.site_distribution.map(s => {
          const pct = Math.round((s.count / maxCount) * 100);
          return `
            <div style="margin-bottom: 0.85rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.82rem; margin-bottom: 0.25rem;">
                <span style="font-weight: 600; color: var(--text-primary);">${s.site}</span>
                <span style="color: var(--text-secondary);">${s.count.toLocaleString("en-IN")} records</span>
              </div>
              <div style="height: 6px; background: #e2e8f0; border-radius: 3px; overflow: hidden;">
                <div style="width: ${pct}%; height: 100%; background: #3b82f6; border-radius: 3px;"></div>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // Render Voucher Types
    const vtypeListEl = document.getElementById("dashboard-vtype-list");
    if (vtypeListEl) {
      if (!stats.voucher_type_distribution || stats.voucher_type_distribution.length === 0) {
        vtypeListEl.innerHTML = `<div style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem 0;">No voucher type records${emptySuffix}.</div>`;
      } else {
        const maxCount = Math.max(...stats.voucher_type_distribution.map(v => v.count), 1);
        vtypeListEl.innerHTML = stats.voucher_type_distribution.map(v => {
          const pct = Math.round((v.count / maxCount) * 100);
          return `
            <div style="margin-bottom: 0.85rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.82rem; margin-bottom: 0.25rem;">
                <span style="font-weight: 600; color: var(--text-primary);">${v.voucher_type}</span>
                <span style="color: var(--text-secondary);">${v.count.toLocaleString("en-IN")} records</span>
              </div>
              <div style="height: 6px; background: #e2e8f0; border-radius: 3px; overflow: hidden;">
                <div style="width: ${pct}%; height: 100%; background: #10b981; border-radius: 3px;"></div>
              </div>
            </div>
          `;
        }).join("");
      }
    }
  }
};

window.Dashboard = Dashboard;
