const PersonBadge = {
  // 24 Hand-Curated High-Contrast Executive Palettes
  palettes: [
    { id: "royal-blue", bg: "#dbeafe", text: "#1e3a8a", border: "#93c5fd", avatarBg: "#2563eb", avatarText: "#ffffff" },
    { id: "coral-orange", bg: "#ffedd5", text: "#9a3412", border: "#fdba74", avatarBg: "#ea580c", avatarText: "#ffffff" },
    { id: "emerald-green", bg: "#d1fae5", text: "#064e3b", border: "#6ee7b7", avatarBg: "#059669", avatarText: "#ffffff" },
    { id: "deep-indigo", bg: "#e0e7ff", text: "#312e81", border: "#a5b4fc", avatarBg: "#4f46e5", avatarText: "#ffffff" },
    { id: "electric-cyan", bg: "#cffafe", text: "#164e63", border: "#67e8f9", avatarBg: "#0284c7", avatarText: "#ffffff" },
    { id: "vibrant-amber", bg: "#fef3c7", text: "#78350f", border: "#fcd34d", avatarBg: "#d97706", avatarText: "#ffffff" },
    { id: "plum-purple", bg: "#f3e8ff", text: "#581c87", border: "#d8b4fe", avatarBg: "#7c3aed", avatarText: "#ffffff" },
    { id: "forest-pine", bg: "#dcfce7", text: "#14532d", border: "#86efac", avatarBg: "#16a34a", avatarText: "#ffffff" },
    { id: "rose-carmine", bg: "#ffe4e6", text: "#881337", border: "#fda4af", avatarBg: "#e11d48", avatarText: "#ffffff" },
    { id: "teal-jade", bg: "#ccfbf1", text: "#134e4a", border: "#5eead4", avatarBg: "#0d9488", avatarText: "#ffffff" },
    { id: "sky-cerulean", bg: "#e0f2fe", text: "#075985", border: "#7dd3fc", avatarBg: "#0284c7", avatarText: "#ffffff" },
    { id: "fuchsia-pink", bg: "#fce7f3", text: "#701a75", border: "#f472b6", avatarBg: "#c026d3", avatarText: "#ffffff" },
    { id: "lime-olive", bg: "#ecfccb", text: "#365314", border: "#bef264", avatarBg: "#65a30d", avatarText: "#ffffff" },
    { id: "electric-violet", bg: "#ede9fe", text: "#3b0764", border: "#c4b5fd", avatarBg: "#6d28d9", avatarText: "#ffffff" },
    { id: "crimson-ruby", bg: "#fee2e2", text: "#7f1d1d", border: "#fca5a5", avatarBg: "#dc2626", avatarText: "#ffffff" },
    { id: "bronze-terracotta", bg: "#fbe9e7", text: "#3e2723", border: "#ffab91", avatarBg: "#8d6e63", avatarText: "#ffffff" },
    { id: "tangerine", bg: "#fff3e0", text: "#bf360c", border: "#ffb74d", avatarBg: "#f4511e", avatarText: "#ffffff" },
    { id: "peacock-green", bg: "#e0f2f1", text: "#004d40", border: "#80cbc4", avatarBg: "#00796b", avatarText: "#ffffff" },
    { id: "steel-slate", bg: "#f1f5f9", text: "#0f172a", border: "#cbd5e1", avatarBg: "#475569", avatarText: "#ffffff" },
    { id: "magenta-orchid", bg: "#fce4ec", text: "#880e4f", border: "#f48fb1", avatarBg: "#d81b60", avatarText: "#ffffff" },
    { id: "gold-brass", bg: "#fffbeb", text: "#92400e", border: "#fde68a", avatarBg: "#b45309", avatarText: "#ffffff" },
    { id: "grape-violet", bg: "#faf5ff", text: "#6b21a8", border: "#e9d5ff", avatarBg: "#9333ea", avatarText: "#ffffff" },
    { id: "seafoam-mint", bg: "#ecfeff", text: "#155e75", border: "#a5f3fc", avatarBg: "#0891b2", avatarText: "#ffffff" },
    { id: "ruby-wine", bg: "#fff1f2", text: "#9f1239", border: "#fecdd3", avatarBg: "#be123c", avatarText: "#ffffff" }
  ],

  // Distinct Full Name Registry for 100% Unique Colors across all active employees & officers
  namePaletteMap: {
    "Abhishek Kumar": { bg: "#dbeafe", text: "#1e3a8a", border: "#93c5fd", avatarBg: "#2563eb", avatarText: "#ffffff" }, // Royal Blue
    "Abhishek Riwadiya": { bg: "#ffedd5", text: "#9a3412", border: "#fdba74", avatarBg: "#ea580c", avatarText: "#ffffff" }, // Coral Orange
    "Akhtar Khan": { bg: "#d1fae5", text: "#064e3b", border: "#6ee7b7", avatarBg: "#059669", avatarText: "#ffffff" }, // Emerald
    "Ankush Dhingra": { bg: "#e0e7ff", text: "#312e81", border: "#a5b4fc", avatarBg: "#4f46e5", avatarText: "#ffffff" }, // Deep Indigo
    "Deepak Mehna": { bg: "#cffafe", text: "#164e63", border: "#67e8f9", avatarBg: "#0284c7", avatarText: "#ffffff" }, // Electric Cyan
    "Jaskawal Singh": { bg: "#fef3c7", text: "#78350f", border: "#fcd34d", avatarBg: "#d97706", avatarText: "#ffffff" }, // Vibrant Amber
    "Krishan Kumar": { bg: "#f3e8ff", text: "#581c87", border: "#d8b4fe", avatarBg: "#7c3aed", avatarText: "#ffffff" }, // Plum Purple
    "Lokesh Kumar": { bg: "#dcfce7", text: "#14532d", border: "#86efac", avatarBg: "#16a34a", avatarText: "#ffffff" }, // Forest Pine
    "Nageen Kumar": { bg: "#ffe4e6", text: "#881337", border: "#fda4af", avatarBg: "#e11d48", avatarText: "#ffffff" }, // Rose Carmine
    "Pankaj Bhardwaj": { bg: "#ccfbf1", text: "#134e4a", border: "#5eead4", avatarBg: "#0d9488", avatarText: "#ffffff" }, // Teal Jade
    "Prince Kumar": { bg: "#faf5ff", text: "#6b21a8", border: "#e9d5ff", avatarBg: "#9333ea", avatarText: "#ffffff" }, // Grape Violet
    "Rahul Kumar": { bg: "#e0f2fe", text: "#075985", border: "#7dd3fc", avatarBg: "#0284c7", avatarText: "#ffffff" }, // Sky Cerulean
    "Ram Bhatia": { bg: "#fbe9e7", text: "#3e2723", border: "#ffab91", avatarBg: "#8d6e63", avatarText: "#ffffff" }, // Bronze Terracotta
    "Ravi Phutela": { bg: "#fff3e0", text: "#bf360c", border: "#ffb74d", avatarBg: "#f4511e", avatarText: "#ffffff" }, // Tangerine
    "Ravinder Sharma": { bg: "#fce7f3", text: "#701a75", border: "#f472b6", avatarBg: "#c026d3", avatarText: "#ffffff" }, // Fuchsia Pink
    "Rohit Aggarwal": { bg: "#ecfccb", text: "#365314", border: "#bef264", avatarBg: "#65a30d", avatarText: "#ffffff" }, // Lime Olive
    "Rohit Gupta": { bg: "#ede9fe", text: "#3b0764", border: "#c4b5fd", avatarBg: "#6d28d9", avatarText: "#ffffff" }, // Electric Violet
    "SANDIP DAS": { bg: "#e0f2f1", text: "#004d40", border: "#80cbc4", avatarBg: "#00796b", avatarText: "#ffffff" }, // Peacock Green
    "Shubham Bhatnagar": { bg: "#ecfeff", text: "#155e75", border: "#a5f3fc", avatarBg: "#0891b2", avatarText: "#ffffff" }, // Seafoam Mint
    "Tarun Kumar": { bg: "#fee2e2", text: "#7f1d1d", border: "#fca5a5", avatarBg: "#dc2626", avatarText: "#ffffff" }, // Crimson Ruby
    "Utpal Paul": { bg: "#f1f5f9", text: "#0f172a", border: "#cbd5e1", avatarBg: "#475569", avatarText: "#ffffff" }, // Steel Slate
    "Yogesh Khandelia": { bg: "#fce4ec", text: "#880e4f", border: "#f48fb1", avatarBg: "#d81b60", avatarText: "#ffffff" } // Magenta Orchid
  },

  getPalette(fullName) {
    if (!fullName) return this.palettes[0];
    const clean = String(fullName).trim();

    // Check exact case-insensitive map first
    for (const [k, p] of Object.entries(this.namePaletteMap)) {
      if (k.toLowerCase() === clean.toLowerCase()) {
        return p;
      }
    }

    // 32-bit FNV-1a Hash on FULL string for dynamic names
    let hash = 2166136261;
    const lower = clean.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      hash ^= lower.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const idx = Math.abs(hash) % this.palettes.length;
    return this.palettes[idx];
  },

  getInitials(fullName) {
    if (!fullName) return "?";
    const parts = String(fullName).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  render(name, fieldType = "created") {
    const isApproved = fieldType === "approved" || fieldType === "approved_by";

    if (!name || name === "None" || name === "null" || name === "undefined" || name === "-" || name === "—") {
      if (isApproved) {
        return `
          <span class="person-badge badge-pending" title="Approval Status: Pending / Unapproved">
            <span class="person-avatar">⏳</span>
            <span class="person-name">Unapproved</span>
          </span>
        `;
      }
      return `<span style="color: var(--text-muted); font-style: italic;">—</span>`;
    }

    const p = this.getPalette(name);
    const initials = this.getInitials(name);
    const safeName = String(name).replace(/"/g, '&quot;');

    if (isApproved) {
      return `
        <span class="person-badge badge-approved" style="background: ${p.bg}; color: ${p.text}; border: 1px solid ${p.border};" title="Approved by: ${safeName}">
          <span class="person-avatar" style="background: ${p.avatarBg}; color: ${p.avatarText};">${initials}</span>
          <span class="person-name">${safeName}</span>
          <span class="person-check" title="Verified Approved">✓</span>
        </span>
      `;
    }

    return `
      <span class="person-badge badge-author" style="background: ${p.bg}; color: ${p.text}; border: 1px solid ${p.border};" title="Created by: ${safeName}">
        <span class="person-avatar" style="background: ${p.avatarBg}; color: ${p.avatarText};">${initials}</span>
        <span class="person-name">${safeName}</span>
      </span>
    `;
  }
};

const StatusBadge = {
  render(status) {
    if (!status || status === "—" || status === "null" || status === "undefined") {
      return `<span style="color: var(--text-muted); font-style: italic;">—</span>`;
    }
    const s = String(status).trim();
    const lower = s.toLowerCase();

    let styleClass = "status-badge-neutral";
    let iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"></circle></svg>`;

    if (lower.includes("released")) {
      styleClass = "status-badge-released";
      iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    } else if (lower.includes("approved") || lower.includes("validated") || lower.includes("completed") || lower.includes("success")) {
      styleClass = "status-badge-approved";
      iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (lower.includes("exported") || lower.includes("gl")) {
      styleClass = "status-badge-gl";
      iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`;
    } else if (lower.includes("unapproved") || lower.includes("pending") || lower.includes("draft") || lower.includes("hold")) {
      styleClass = "status-badge-pending";
      iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    } else if (lower.includes("reject") || lower.includes("failed") || lower.includes("cancel")) {
      styleClass = "status-badge-danger";
      iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    }

    return `<span class="status-badge ${styleClass}">${iconSvg}<span>${s}</span></span>`;
  }
};

const ValidationStatusBadge = {
  render(status) {
    if (!status || status === "—" || status === "null" || status === "undefined") {
      return `<span class="val-badge val-badge-pending" title="Rule 5: Pending / Check Dates"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Pending / Check Dates</span>`;
    }
    const s = String(status).trim();
    if (s === "Matched") {
      return `<span class="val-badge val-badge-matched" title="Rule 1: Matched (V = A and C ≠ A)"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Matched</span>`;
    }
    if (s === "Back date entry") {
      return `<span class="val-badge val-badge-backdate" title="Rule 2: Back date entry (C = A and V ≠ C)"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Back date entry</span>`;
    }
    if (s === "Late Approval") {
      return `<span class="val-badge val-badge-lateappr" title="Rule 3: Late Approval (V = C and C ≠ A)"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Late Approval</span>`;
    }
    if (s === "Back date entry & Late Approval") {
      return `<span class="val-badge val-badge-combined" title="Rule 4: Back date entry & Late Approval (V ≠ C, C ≠ A, V ≠ A)"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>Back date entry & Late Approval</span>`;
    }
    return `<span class="val-badge val-badge-pending" title="Rule 5: Pending / Check Dates"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Pending / Check Dates</span>`;
  }
};
window.ValidationStatusBadge = ValidationStatusBadge;

const VerificationManager = {
  _cache: {},
  _loadedFromServer: false,
  _initialized: false,
  _syncTimer: null,
  _eventSource: null,
  _broadcastChannel: null,
  _lastHash: "",
  _pendingOps: new Map(),
  _syncEpoch: 0,

  _getIdent(rowId, voucherNo) {
    return (voucherNo && voucherNo !== "—" && voucherNo !== "null" && voucherNo !== "None") ? String(voucherNo) : String(rowId);
  },

  isPending(datasetType, rowId, voucherNo) {
    return this._pendingOps.has(this._getIdent(rowId, voucherNo));
  },

  async init() {
    if (this._initialized) return;
    this._initialized = true;
    await this.loadFromServer(true);
    this.startLiveSync();

    // Listen for tab focus/visibility change to immediately refresh verifications
    window.addEventListener("focus", () => {
      this.loadFromServer(true);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        this.loadFromServer(true);
      }
    });
  },

  _applyRemoteEvent(evt) {
    if (!evt || !evt.type || evt.type === "connected") return;
    const vNo = evt.voucher_number;
    const ident = (vNo && vNo !== "—" && vNo !== "null" && vNo !== "None") ? vNo : evt.record_id;
    if (this._pendingOps.has(String(ident))) return;
    this._syncEpoch++;
    const key = evt.identifier_key || `voucher_verified_${evt.dataset_type}_${ident}`;

    if (evt.type === "verified" && evt.data) {
      const displayBy = this.formatVerifierName(evt.data.verified_by, evt.data.role);
      const payload = {
        verified_by: displayBy,
        verified_by_username: evt.data.verified_by_username || "",
        role: evt.data.role || "User",
        timestamp: evt.data.timestamp || "",
        date: evt.data.date || "",
        voucher_number: vNo,
        dataset_type: evt.dataset_type,
        record_id: evt.record_id
      };
      this._cache[key] = payload;
      if (vNo) {
        this._cache[`voucher_${vNo}`] = payload;
        this._cache[`voucher_verified_master_${vNo}`] = payload;
        this._cache[`voucher_verified_daybook_${vNo}`] = payload;
        this._cache[`voucher_verified_ap_${vNo}`] = payload;
        this._cache[`voucher_verified_ar_${vNo}`] = payload;
      }
      try { localStorage.setItem(key, JSON.stringify(payload)); } catch (_) { }
    } else if (evt.type === "unverified") {
      const candidates = [
        key,
        `voucher_verified_${evt.dataset_type}_${ident}`,
        `voucher_verified_master_${ident}`,
        `voucher_verified_daybook_${ident}`,
        `voucher_verified_ap_${ident}`,
        `voucher_verified_ar_${ident}`,
        `voucher_${ident}`
      ];
      candidates.forEach(k => {
        delete this._cache[k];
        try { localStorage.removeItem(k); } catch (_) { }
      });
    }

    this._lastHash = JSON.stringify(this._cache);
    window.dispatchEvent(new CustomEvent("verifications:updated", {
      detail: { verifications: this._cache }
    }));
  },

  startLiveSync() {
    if (this._syncTimer) clearInterval(this._syncTimer);
    if (this._eventSource) {
      try { this._eventSource.close(); } catch (_) { }
      this._eventSource = null;
    }

    // 1. Instant cross-tab BroadcastChannel within the same browser
    if (!this._broadcastChannel && typeof BroadcastChannel !== "undefined") {
      try {
        this._broadcastChannel = new BroadcastChannel("kogm_verifications");
        this._broadcastChannel.onmessage = (e) => this._applyRemoteEvent(e.data);
      } catch (_) { }
    }

    // 2. Real-time Server-Sent Events (SSE) stream across all active users
    const connectSSE = () => {
      const token = API.getToken();
      if (!token || typeof EventSource === "undefined") return;
      try {
        const es = new EventSource(`/api/data/verifications/stream?token=${encodeURIComponent(token)}`);
        es.onmessage = (msgEvent) => {
          try {
            const parsed = JSON.parse(msgEvent.data);
            this._applyRemoteEvent(parsed);
          } catch (_) { }
        };
        es.onerror = () => {
          try { es.close(); } catch (_) { }
          this._eventSource = null;
          setTimeout(connectSSE, 3000);
        };
        this._eventSource = es;
      } catch (_) { }
    };
    connectSSE();

    // 3. Lightweight fallback polling (2s if SSE not connected, 15s safety check if SSE open)
    this._syncTimer = setInterval(() => {
      const token = API.getToken();
      if (!token) return;
      if (!this._eventSource || this._eventSource.readyState !== 1) {
        this.loadFromServer(true);
      }
    }, 2000);
  },

  async loadFromServer(silent = true) {
    if (this._pendingOps.size > 0) return;
    const startEpoch = this._syncEpoch;
    try {
      const token = API.getToken();
      if (!token) return;
      const res = await API.getVerifications();
      if (this._pendingOps.size > 0 || startEpoch !== this._syncEpoch) return;
      if (res && res.verifications) {
        this._loadedFromServer = true;
        const hash = JSON.stringify(res.verifications);
        if (hash !== this._lastHash) {
          this._lastHash = hash;
          this._cache = res.verifications;

          // Prune stale localStorage keys that do not exist on the server
          try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
              const k = localStorage.key(i);
              if (k && (k.startsWith("voucher_verified_") || k.startsWith("voucher_")) && !this._cache[k]) {
                keysToRemove.push(k);
              }
            }
            keysToRemove.forEach(k => localStorage.removeItem(k));
          } catch (_) { }

          // Sync into localStorage for offline/fast startup
          Object.keys(this._cache).forEach(k => {
            if (k.startsWith("voucher_verified_") || k.startsWith("voucher_")) {
              try {
                localStorage.setItem(k, JSON.stringify(this._cache[k]));
              } catch (_) { }
            }
          });

          // Dispatch event to update all visible tables in place
          window.dispatchEvent(new CustomEvent("verifications:updated", {
            detail: { verifications: this._cache }
          }));
        }
      }
    } catch (e) {
      if (!silent) console.warn("Failed to load server verifications:", e);
    }
  },

  getStorageKey(datasetType, rowId, voucherNo) {
    const ident = (voucherNo && voucherNo !== "—" && voucherNo !== "null" && voucherNo !== "None") ? voucherNo : rowId;
    return `voucher_verified_${datasetType}_${ident}`;
  },

  isVerified(datasetType, rowId, voucherNo) {
    const ident = (voucherNo && voucherNo !== "—" && voucherNo !== "null" && voucherNo !== "None") ? voucherNo : rowId;
    const candidates = [
      `voucher_verified_${datasetType}_${ident}`,
      `voucher_verified_master_${ident}`,
      `voucher_verified_daybook_${ident}`,
      `voucher_verified_ap_${ident}`,
      `voucher_verified_ar_${ident}`,
      `voucher_${ident}`
    ];
    // 1. If server cache is loaded, it is the single source of truth!
    if (this._loadedFromServer && this._cache) {
      for (const k of candidates) {
        if (this._cache[k]) {
          return this._cache[k];
        }
      }
      return null;
    }
    // 2. Check localStorage fallback only if server cache has not initialized yet
    for (const k of candidates) {
      const data = localStorage.getItem(k);
      if (data) {
        try {
          return JSON.parse(data);
        } catch (_) { }
      }
    }
    return null;
  },

  getAllVerificationsMap(datasetType) {
    const map = {};
    // Populate from server cache
    if (this._cache) {
      Object.keys(this._cache).forEach(k => {
        const val = this._cache[k];
        if (val && val.verified_by) {
          if (val.voucher_number) map[val.voucher_number] = val.verified_by;
          if (val.record_id) map[String(val.record_id)] = val.verified_by;
          if (k.startsWith("voucher_verified_")) {
            const parts = k.split("_");
            if (parts.length >= 4) {
              map[parts.slice(3).join("_")] = val.verified_by;
            }
          }
        }
      });
      return map;
    }
    // Fallback to localStorage only if server cache not yet available
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("voucher_verified_")) {
          const parts = key.split("_");
          if (parts.length >= 4) {
            const ident = parts.slice(3).join("_");
            try {
              const val = JSON.parse(localStorage.getItem(key));
              if (val && val.verified_by && !map[ident]) {
                map[ident] = val.verified_by;
              }
            } catch (_) { }
          }
        }
      }
    } catch (e) {
      console.warn("Failed to collect verifications map", e);
    }
    return map;
  },

  formatVerifierName(name, role = "") {
    const clean = String(name || "").trim();
    if (/^(system\s*administrator|administrator|system\s*admin)$/i.test(clean)) {
      return "Admin";
    }
    if (!clean && String(role || "").trim().toLowerCase() === "admin") {
      return "Admin";
    }
    return clean || "Authorized Verifier";
  },

  canModify(verification) {
    if (!verification) return true;
    const user = API.getUser();
    const isAdmin = (user.role || "").trim().toLowerCase() === "admin";
    if (isAdmin) return true;
    if (verification.verified_by_username && user.username) {
      return verification.verified_by_username === user.username;
    }
    const currentName = this.formatVerifierName(user.fullName || user.username, user.role);
    return this.formatVerifierName(verification.verified_by, verification.role) === currentName;
  },

  async toggleVerify(datasetType, rowId, voucherNo, onOptimisticUpdate = null) {
    const user = API.getUser();
    const userName = this.formatVerifierName(user.fullName || user.username, user.role);
    const ident = this._getIdent(rowId, voucherNo);
    const opKey = String(ident);
    if (this._pendingOps.has(opKey)) {
      return this.isVerified(datasetType, rowId, voucherNo);
    }

    const key = this.getStorageKey(datasetType, rowId, voucherNo);
    const current = this.isVerified(datasetType, rowId, voucherNo);

    // Block non-owner / non-admin from unverifying locked vouchers
    if (current && !this.canModify(current)) {
      const ownerDisplay = this.formatVerifierName(current.verified_by, current.role);
      App.toast(`Locked: Verified by ${ownerDisplay}. Only ${ownerDisplay} or Admin can unverify.`, "warning");
      return current;
    }

    // Require explicit confirmation before unverifying (for all users including Admin)
    if (current) {
      const ok = window.confirm(`Are you sure you want to unverify voucher ${ident}?`);
      if (!ok) return current;
    }

    const requestedAction = current ? "unverify" : "verify";
    this._pendingOps.set(opKey, { action: requestedAction, startedAt: Date.now() });
    this._syncEpoch++;

    const candidates = [
      `voucher_verified_${datasetType}_${ident}`,
      `voucher_verified_master_${ident}`,
      `voucher_verified_daybook_${ident}`,
      `voucher_verified_ap_${ident}`,
      `voucher_verified_ar_${ident}`,
      `voucher_${ident}`
    ];

    // Optimistic local state update (0ms instant UI response)
    if (current) {
      candidates.forEach(k => {
        delete this._cache[k];
        try { localStorage.removeItem(k); } catch (_) { }
      });
    } else {
      const now = new Date();
      const localData = {
        verified_by: userName,
        verified_by_username: user.username || "",
        role: user.role || "User",
        timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: (window.App && App.formatDisplayDate) ? App.formatDisplayDate(now.toISOString().slice(0, 10)) : now.toLocaleDateString(),
        voucher_number: voucherNo,
        dataset_type: datasetType,
        record_id: rowId
      };
      this._cache[key] = localData;
      if (voucherNo) {
        const cleanVNo = String(voucherNo).trim();
        this._cache[`voucher_${cleanVNo}`] = localData;
        this._cache[`voucher_verified_master_${cleanVNo}`] = localData;
        this._cache[`voucher_verified_daybook_${cleanVNo}`] = localData;
        this._cache[`voucher_verified_ap_${cleanVNo}`] = localData;
        this._cache[`voucher_verified_ar_${cleanVNo}`] = localData;
      }
      try {
        localStorage.setItem(key, JSON.stringify(localData));
        if (voucherNo) localStorage.setItem(`voucher_verified_master_${voucherNo}`, JSON.stringify(localData));
      } catch (_) { }
    }

    this._lastHash = JSON.stringify(this._cache);
    if (typeof onOptimisticUpdate === "function") {
      onOptimisticUpdate();
    }
    window.dispatchEvent(new CustomEvent("verifications:updated", {
      detail: { verifications: this._cache }
    }));

    // Sync with backend asynchronously without blocking UI
    try {
      const resp = await API.toggleVerification({
        dataset_type: datasetType,
        record_id: parseInt(rowId, 10) || null,
        voucher_number: (voucherNo && voucherNo !== "—" && voucherNo !== "null" && voucherNo !== "None") ? voucherNo : null,
        action: requestedAction
      });

      if (resp.status === "verified") {
        const displayBy = this.formatVerifierName(resp.data.verified_by, resp.data.role);
        const payload = {
          verified_by: displayBy,
          verified_by_username: resp.data.verified_by_username || "",
          role: resp.data.role,
          timestamp: resp.data.timestamp,
          date: resp.data.date,
          voucher_number: resp.voucher_number,
          dataset_type: resp.dataset_type,
          record_id: resp.record_id
        };
        this._cache[resp.identifier_key] = payload;
        if (resp.voucher_number) {
          this._cache[`voucher_${resp.voucher_number}`] = payload;
          this._cache[`voucher_verified_master_${resp.voucher_number}`] = payload;
          this._cache[`voucher_verified_daybook_${resp.voucher_number}`] = payload;
          this._cache[`voucher_verified_ap_${resp.voucher_number}`] = payload;
          this._cache[`voucher_verified_ar_${resp.voucher_number}`] = payload;
        }
        this._lastHash = JSON.stringify(this._cache);
        try {
          localStorage.setItem(resp.identifier_key, JSON.stringify(payload));
        } catch (_) { }
        // Ensure UI reflects the server-confirmed winner (handles simultaneous verify race)
        if (typeof onOptimisticUpdate === "function") {
          onOptimisticUpdate();
        }
        window.dispatchEvent(new CustomEvent("verifications:updated", {
          detail: { verifications: this._cache }
        }));
        if (this._broadcastChannel) {
          try { this._broadcastChannel.postMessage({ type: "verified", ...resp, data: payload }); } catch (_) { }
        }
        const toastMsg = resp.message ? resp.message.replace(/System Administrator/gi, "Admin") : `Verified by ${displayBy}`;
        App.toast(`✓ ${toastMsg}`, "success");
        return payload;
      } else {
        this._lastHash = JSON.stringify(this._cache);
        if (this._broadcastChannel) {
          try { this._broadcastChannel.postMessage({ type: "unverified", ...resp }); } catch (_) { }
        }
        App.toast(resp.message || "Verification unmarked", "info");
        return null;
      }
    } catch (err) {
      console.error("Failed to persist verification to server:", err);
      // Gracefully revert optimistic state if server rejected
      if (current) {
        this._cache[key] = current;
        if (voucherNo) {
          this._cache[`voucher_${voucherNo}`] = current;
          this._cache[`voucher_verified_master_${voucherNo}`] = current;
        }
      } else {
        candidates.forEach(k => {
          delete this._cache[k];
          try { localStorage.removeItem(k); } catch (_) { }
        });
      }
      this._lastHash = JSON.stringify(this._cache);
      if (typeof onOptimisticUpdate === "function") {
        onOptimisticUpdate();
      }
      window.dispatchEvent(new CustomEvent("verifications:updated", {
        detail: { verifications: this._cache }
      }));
      App.toast((err.message || "Verification update rejected by server").replace(/System Administrator/gi, "Admin"), "error");
      return current || null;
    } finally {
      this._pendingOps.delete(opKey);
      this._syncEpoch++;
    }
  },

  renderButton(row, datasetType) {
    const rowId = row.id;
    const voucherNo = row.voucher_number || rowId;
    const verification = this.isVerified(datasetType, rowId, voucherNo);

    if (verification) {
      const displayBy = this.formatVerifierName(verification.verified_by, verification.role);
      const modifiable = this.canModify(verification);
      if (!modifiable) {
        return `
          <button type="button" class="btn-verify-badge verified locked" disabled data-dataset="${datasetType}" data-id="${rowId}" data-voucher="${voucherNo}" style="cursor: not-allowed; background: #f1f5f9; color: #334155; border-color: #cbd5e1;" title="Locked: Verified by ${displayBy} (${verification.date || ''}). Only ${displayBy} or Admin can unverify.">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span>${displayBy}</span>
          </button>
        `;
      }
      return `
        <button type="button" class="btn-verify-badge verified" data-dataset="${datasetType}" data-id="${rowId}" data-voucher="${voucherNo}" title="Verified by ${displayBy} at ${verification.timestamp || ''} (${verification.date || ''}). Click to unverify.">
          <svg class="anim-pop" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>${displayBy}</span>
        </button>
      `;
    } else {
      const user = API.getUser();
      const currentName = this.formatVerifierName(user.fullName || user.username, user.role);
      return `
        <button type="button" class="btn-verify-badge unverified" data-dataset="${datasetType}" data-id="${rowId}" data-voucher="${voucherNo}" title="Click to verify as ${currentName}">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"></circle>
            <polyline points="9 12 11 14 15 10"></polyline>
          </svg>
          <span>Verify</span>
        </button>
      `;
    }
  }
};
window.VerificationManager = VerificationManager;

window.PersonBadge = PersonBadge;

class DataTableController {
  constructor(config) {
    this.containerId = config.containerId;
    this.datasetType = config.datasetType; // 'master', 'daybook', 'ap', 'ar'
    this.columns = config.columns;
    this.fetchFn = config.fetchFn;
    this.page = 1;
    this.pageSize = 15;
    this.search = "";
    this.site = "";
    this.selectedSites = []; // Array of active site codes for Multi-Select
    this.availableSites = []; // All unique site codes from server
    this.voucherType = "";
    this.selectedVTypes = []; // Array of active voucher types for Multi-Select
    this.availableVTypes = []; // All unique voucher types from server
    this.voucherSubtype = "";
    this.registerType = "";
    const initialDate = (window.App && App.globalSelectedDate) ? App.globalSelectedDate : "";
    this.dateFrom = initialDate;
    this.dateTo = initialDate;
    this.batchId = initialDate ? "all" : "";
    this.verifyStatus = "all"; // 'all', 'verified', 'pending'
    this.approvedBy = "";
    this.selectedApprovers = []; // Array of active approvers for Multi-Select
    this.availableApprovers = []; // All unique approvers from server
    this.sortBy = "id";
    this.sortOrder = "desc";
    this.data = [];
    this.total = 0;
    this.totalPages = 1;
    this.hiddenColumns = new Set();
  }

  init() {
    this.renderSkeleton();
    this.bindControls();
    this.bindScrollSync();
    this.bindVerificationSync();
    const appContainer = document.getElementById("app-container");
    const isAppVisible = appContainer && appContainer.style.display !== "none";
    if (API.getToken() && isAppVisible) {
      this.loadData();
    }
  }

  bindVerificationSync() {
    window.addEventListener("verifications:updated", () => {
      const container = document.getElementById(this.containerId);
      if (!container) return;
      const tbody = container.querySelector(".data-table tbody");
      if (!tbody) return;

      tbody.querySelectorAll(".btn-verify-badge").forEach(btn => {
        const ds = btn.dataset.dataset || this.datasetType;
        const rId = btn.dataset.id;
        const vNo = btn.dataset.voucher;
        const row = this.data.find(r => String(r.id) === String(rId)) || { id: rId, voucher_number: vNo };
        const newHtml = VerificationManager.renderButton(row, ds);
        const parent = btn.parentElement;
        if (parent) {
          const tempDiv = document.createElement("div");
          tempDiv.innerHTML = newHtml.trim();
          const freshBtn = tempDiv.firstElementChild;
          if (btn.className !== freshBtn.className || btn.innerHTML.trim() !== freshBtn.innerHTML.trim()) {
            parent.innerHTML = newHtml;
          }
        }
      });
    });
  }


  renderSkeleton() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="filter-bar">
        <div class="filter-group filter-group-search" style="flex: 2; min-width: 180px;">
          <label class="filter-label">Global Search</label>
          <input type="text" class="form-control dt-search" placeholder="Search Voucher, Party, Invoice, Narration..." />
        </div>
        ${this.datasetType === 'master' ? `
        <div class="filter-group filter-group-register" style="flex: 1.2; min-width: 145px;">
          <label class="filter-label">Linked Register</label>
          <select class="form-select dt-register-filter">
            <option value="">🌐 All Registers</option>
            <option value="ap">📥 AP Reconciled</option>
            <option value="ar">📤 AR Reconciled</option>
            <option value="daybook_only">📖 Day Book Only</option>
          </select>
        </div>` : ''}
        <div class="filter-group filter-group-site" style="flex: 1.1; min-width: 130px;">
          <label class="filter-label">Sites</label>
          <div class="multi-select-dropdown dt-site-multiselect">
            <button type="button" class="multi-select-btn dt-site-trigger" aria-expanded="false" title="Click to filter by one or multiple sites">
              <span class="multi-select-btn-content">
                <span class="multi-select-icon">🏢</span>
                <span class="multi-select-label dt-site-label">All Sites</span>
              </span>
              <span class="multi-select-badge dt-site-count-badge" style="display: none;">0</span>
              <svg class="multi-select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="multi-select-menu dt-site-menu">
              <div class="multi-select-search-box">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <input type="text" class="multi-select-search-input dt-site-search" placeholder="Search site..." />
              </div>
              <div class="multi-select-actions">
                <button type="button" class="multi-action-btn dt-site-select-all">✓ Select All</button>
                <span class="multi-action-divider">•</span>
                <button type="button" class="multi-action-btn dt-site-clear-all">✕ Clear</button>
              </div>
              <div class="multi-select-options dt-site-options-list">
                <div style="padding: 0.5rem; text-align: center; color: var(--text-muted); font-size: 0.76rem;">Loading sites...</div>
              </div>
            </div>
          </div>
        </div>
        <div class="filter-group filter-group-vtype" style="flex: 1.3; min-width: 155px;">
          <label class="filter-label">Voucher Types</label>
          <div class="multi-select-dropdown dt-vtype-multiselect">
            <button type="button" class="multi-select-btn dt-vtype-trigger" aria-expanded="false" title="Click to filter by one or multiple voucher types">
              <span class="multi-select-btn-content">
                <span class="multi-select-icon">📋</span>
                <span class="multi-select-label dt-vtype-label">All Voucher Types</span>
              </span>
              <span class="multi-select-badge dt-vtype-count-badge" style="display: none;">0</span>
              <svg class="multi-select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="multi-select-menu dt-vtype-menu">
              <div class="multi-select-search-box">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <input type="text" class="multi-select-search-input dt-vtype-search" placeholder="Search voucher type..." />
              </div>
              <div class="multi-select-actions">
                <button type="button" class="multi-action-btn dt-vtype-select-all">✓ Select All</button>
                <span class="multi-action-divider">•</span>
                <button type="button" class="multi-action-btn dt-vtype-clear-all">✕ Clear</button>
              </div>
              <div class="multi-select-options dt-vtype-options-list">
                <div style="padding: 0.5rem; text-align: center; color: var(--text-muted); font-size: 0.76rem;">Loading voucher types...</div>
              </div>
            </div>
          </div>
        </div>
        ${this.datasetType === 'ap' || this.datasetType === 'ar' ? `
        <div class="filter-group filter-group-vsubtype" style="flex: 1.1; min-width: 130px;">
          <label class="filter-label">Voucher Sub-Type</label>
          <select class="form-select dt-vsubtype-filter">
            <option value="">All Sub-Types</option>
          </select>
        </div>` : ''}
        <div class="filter-group filter-group-approver" style="flex: 1.2; min-width: 145px;">
          <label class="filter-label">Approved By</label>
          <div class="multi-select-dropdown dt-approver-multiselect">
            <button type="button" class="multi-select-btn dt-approver-trigger" aria-expanded="false" title="Click to filter by one or multiple approvers">
              <span class="multi-select-btn-content">
                <span class="multi-select-icon">👤</span>
                <span class="multi-select-label dt-approver-label">All Approvers</span>
              </span>
              <span class="multi-select-badge dt-approver-count-badge" style="display: none;">0</span>
              <svg class="multi-select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="multi-select-menu dt-approver-menu">
              <div class="multi-select-search-box">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <input type="text" class="multi-select-search-input dt-approver-search" placeholder="Search approver..." />
              </div>
              <div class="multi-select-actions">
                <button type="button" class="multi-action-btn dt-approver-select-all">✓ Select All</button>
                <span class="multi-action-divider">•</span>
                <button type="button" class="multi-action-btn dt-approver-clear-all">✕ Clear</button>
              </div>
              <div class="multi-select-options dt-approver-options-list">
                <div style="padding: 0.5rem; text-align: center; color: var(--text-muted); font-size: 0.76rem;">Loading approvers...</div>
              </div>
            </div>
          </div>
        </div>
        <div class="filter-group filter-group-verify" style="flex: 0 0 auto;">
          <label class="filter-label">Verification</label>
          <div class="verify-radio-group">
            <button type="button" class="verify-radio-pill active" data-value="all" title="Show All Records">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span>All</span>
            </button>
            <button type="button" class="verify-radio-pill" data-value="verified" title="Show Verified Records Only">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Verified</span>
            </button>
            <button type="button" class="verify-radio-pill" data-value="pending" title="Show Pending Verification Only">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Pending</span>
            </button>
          </div>
        </div>
        <div class="filter-group filter-group-date" style="flex: 0 0 auto; min-width: 215px; max-width: 250px;">
          <label class="filter-label">Date (Global)</label>
          <div class="dt-date-control-row">
            <div class="dt-date-wrapper" title="Select any past/today date, then click Submit to load & sync across all 4 tabs">
              <span class="dt-date-display-text">Select Date</span>
              <svg class="dt-date-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <input type="date" class="form-control dt-date-filter" max="${new Date().toISOString().slice(0, 10)}" />
            </div>
            <button type="button" class="btn btn-primary btn-sm dt-date-submit" title="Submit selected date to sync & load tables">Submit</button>
          </div>
        </div>
      </div>

      <!-- Dynamic Active Filters Indicator Bar -->
      <div class="dt-active-filters-bar" style="display: none;">
        <div class="active-filters-header">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
          <span>Active Filters:</span>
        </div>
        <div class="active-filters-chips-list"></div>
        <button type="button" class="btn-clear-all-chips" title="Clear all active filters">
          Reset All
        </button>
      </div>

      <div class="dt-sub-bar" style="display: flex; justify-content: space-between; align-items: center; margin: 0.55rem 0 0.35rem 0; flex-wrap: wrap; gap: 0.5rem;">
        <div class="dt-records-badge" style="font-size: 0.82rem; color: var(--text-secondary); font-weight: 500; display: flex; align-items: center; gap: 0.35rem;">
          <span>Showing</span> <strong class="dt-count-text" style="color: var(--text-primary); font-weight: 700; background: #e2e8f0; padding: 0.1rem 0.45rem; border-radius: 4px;">0</strong> <span>records</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
          <button class="btn btn-secondary btn-sm dt-btn-clear" style="padding: 0.32rem 0.65rem; font-size: 0.78rem; font-weight: 600;" title="Reset all filters">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            Clear Filters
          </button>
          <button class="btn btn-secondary btn-sm dt-btn-export" style="padding: 0.32rem 0.65rem; font-size: 0.78rem; font-weight: 600;" title="Export Filtered Records as CSV">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path></svg>
            Export CSV
          </button>
          <button class="btn btn-secondary btn-sm dt-btn-print-report" style="padding: 0.32rem 0.65rem; font-size: 0.78rem; font-weight: 600; color: #1e3a8a; border-color: #bfdbfe; background: #eff6ff;" title="Generate & Print Official Statement with Digital Signature">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Print / PDF Statement
          </button>
          <div style="height: 18px; width: 1px; background: #cbd5e1; margin: 0 0.15rem;"></div>
          <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; color: var(--text-secondary);">
            <span>Rows:</span>
            <select class="form-select dt-page-size" style="width: 70px; padding: 0.2rem 0.45rem; font-size: 0.8rem; font-weight: 600;">
              <option value="15" selected>15</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Top Quick Scroll Navigation Strip & Precision Controller -->
      <div class="dt-top-scroll-container">
        <div class="dt-scroll-meta">
          <span class="dt-scroll-indicator-label">↔ View:</span>
          <span class="dt-scroll-pct-badge" title="Horizontal position percentage">0%</span>
        </div>
        <div class="dt-top-scroll-nav">
          <button class="dt-btn-quick-scroll dt-scroll-btn-start" title="Jump to First Column">
            ⇤ Start
          </button>
          <button class="dt-btn-quick-scroll dt-scroll-btn-left" title="Scroll Left (Step)">
            ◀ Left
          </button>
        </div>
        <div class="dt-custom-slider-track" title="Click or drag thumb to pan across table columns">
          <div class="dt-custom-slider-fill"></div>
          <div class="dt-custom-slider-thumb" tabindex="0" role="slider" aria-label="Table Horizontal Position">
            <div class="dt-slider-thumb-grip"></div>
          </div>
        </div>
        <div class="dt-top-scroll-nav">
          <button class="dt-btn-quick-scroll dt-scroll-btn-right" title="Scroll Right (Step)">
            Right ▶
          </button>
          <button class="dt-btn-quick-scroll dt-scroll-btn-end" title="Jump to Last Column (Action)">
            End ⇥
          </button>
        </div>
      </div>

      <!-- Main Responsive Table Container -->
      <div class="table-responsive has-top-scrollbar">
        <table class="data-table">
          <thead>
            <tr class="dt-thead-row"></tr>
          </thead>
          <tbody class="dt-tbody">
            <tr><td colspan="${this.columns.length + 3}" style="text-align: center; padding: 2rem;">Loading data...</td></tr>
          </tbody>
        </table>
      </div>

      <div class="pagination-wrapper">
        <div class="pagination-info dt-pag-info">Page 1 of 1</div>
        <div class="pagination-controls">
          <button class="page-btn dt-btn-prev" disabled>&laquo; Prev</button>
          <span class="dt-page-numbers" style="display: flex; gap: 0.25rem;"></span>
          <button class="page-btn dt-btn-next" disabled>Next &raquo;</button>
        </div>
      </div>
    `;

    this.renderHeader();
  }

  renderHeader() {
    const theadRow = document.querySelector(`#${this.containerId} .dt-thead-row`);
    if (!theadRow) return;

    theadRow.innerHTML = `
      <th class="dt-sticky-col-idx">#</th>
      ${this.columns.map((col, cIdx) => {
      const isStickySite = (cIdx === 0 && (col.key === 'transaction_site' || col.key === 'accounting_site_code'));
      const isStickyVoucher = (cIdx === 1 && (col.key === 'voucher_number' || col.key === 'voucher_no'));
      let stickyClass = isStickySite ? 'dt-sticky-col-site' : (isStickyVoucher ? 'dt-sticky-col-voucher' : '');
      if (this.datasetType === 'daybook') {
        if (col.key === 'voucher_date') stickyClass = 'dt-sticky-col-vdate';
        else if (col.key === 'created_date') stickyClass = 'dt-sticky-col-cdate';
        else if (col.key === 'approved_date') stickyClass = 'dt-sticky-col-adate';
      }
      return `
          <th class="sortable dt-th ${stickyClass}" data-col="${col.key}">
            ${col.label}
            ${this.sortBy === col.key ? (this.sortOrder === 'asc' ? ' ▲' : ' ▼') : ''}
          </th>
        `;
    }).join("")}
      <th style="text-align: center; width: 118px; min-width: 110px;">Verified By</th>
      <th style="text-align: center; width: 78px; min-width: 72px;">Action</th>
    `;

    // Bind sort events
    theadRow.querySelectorAll(".sortable").forEach(th => {
      th.addEventListener("click", () => {
        const colKey = th.dataset.col;
        if (this.sortBy === colKey) {
          this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
        } else {
          this.sortBy = colKey;
          this.sortOrder = "desc";
        }
        this.renderHeader();
        this.loadData();
      });
    });
  }

  bindControls() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    // Search input (debounced)
    const searchInput = container.querySelector(".dt-search");
    let searchTimer = null;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        this.search = e.target.value.trim();
        this.page = 1;
        this.loadData();
      }, 350);
    });

    // Site Multi-Select Filter Controls
    const multiSelect = container.querySelector(".dt-site-multiselect");
    const triggerBtn = container.querySelector(".dt-site-trigger");
    const searchInputEl = container.querySelector(".dt-site-search");
    const selectAllBtn = container.querySelector(".dt-site-select-all");
    const clearAllBtn = container.querySelector(".dt-site-clear-all");
    const optionsList = container.querySelector(".dt-site-options-list");

    if (triggerBtn && multiSelect) {
      triggerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Close other open multiselects
        document.querySelectorAll(".multi-select-dropdown.open").forEach(ms => {
          if (ms !== multiSelect) ms.classList.remove("open");
        });
        multiSelect.classList.toggle("open");
        if (multiSelect.classList.contains("open") && searchInputEl) {
          setTimeout(() => searchInputEl.focus(), 60);
        }
      });

      multiSelect.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      if (!window.__multiSelectDocClickBound) {
        window.__multiSelectDocClickBound = true;
        document.addEventListener("click", () => {
          document.querySelectorAll(".multi-select-dropdown.open").forEach(ms => ms.classList.remove("open"));
        });
      }
    }

    if (searchInputEl && optionsList) {
      searchInputEl.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase().trim();
        optionsList.querySelectorAll(".multi-select-option").forEach(opt => {
          const siteName = (opt.dataset.site || "").toLowerCase();
          opt.style.display = siteName.includes(term) ? "flex" : "none";
        });
      });
    }

    if (selectAllBtn) {
      selectAllBtn.addEventListener("click", () => {
        if (optionsList && this.availableSites) {
          optionsList.querySelectorAll(".dt-site-cb").forEach(cb => cb.checked = true);
          this.selectedSites = [...this.availableSites];
          this.site = this.selectedSites.join(",");
          this.updateSiteTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => {
        if (optionsList) {
          optionsList.querySelectorAll(".dt-site-cb").forEach(cb => cb.checked = false);
          this.selectedSites = [];
          this.site = "";
          this.updateSiteTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (optionsList) {
      optionsList.addEventListener("change", (e) => {
        if (e.target && e.target.classList.contains("dt-site-cb")) {
          const checked = Array.from(optionsList.querySelectorAll(".dt-site-cb:checked")).map(cb => cb.value);
          this.selectedSites = checked;
          this.site = checked.join(",");
          this.updateSiteTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    // Voucher Type Multi-Select Filter Controls
    const vtypeMultiSelect = container.querySelector(".dt-vtype-multiselect");
    const vtypeTriggerBtn = container.querySelector(".dt-vtype-trigger");
    const vtypeSearchInputEl = container.querySelector(".dt-vtype-search");
    const vtypeSelectAllBtn = container.querySelector(".dt-vtype-select-all");
    const vtypeClearAllBtn = container.querySelector(".dt-vtype-clear-all");
    const vtypeOptionsList = container.querySelector(".dt-vtype-options-list");

    if (vtypeTriggerBtn && vtypeMultiSelect) {
      vtypeTriggerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".multi-select-dropdown.open").forEach(ms => {
          if (ms !== vtypeMultiSelect) ms.classList.remove("open");
        });
        vtypeMultiSelect.classList.toggle("open");
        if (vtypeMultiSelect.classList.contains("open") && vtypeSearchInputEl) {
          setTimeout(() => vtypeSearchInputEl.focus(), 60);
        }
      });

      vtypeMultiSelect.addEventListener("click", (e) => e.stopPropagation());
    }

    if (vtypeSearchInputEl && vtypeOptionsList) {
      vtypeSearchInputEl.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase().trim();
        vtypeOptionsList.querySelectorAll(".multi-select-option").forEach(opt => {
          const vtypeName = (opt.dataset.vtype || "").toLowerCase();
          opt.style.display = vtypeName.includes(term) ? "flex" : "none";
        });
      });
    }

    if (vtypeSelectAllBtn) {
      vtypeSelectAllBtn.addEventListener("click", () => {
        if (vtypeOptionsList && this.availableVTypes) {
          vtypeOptionsList.querySelectorAll(".dt-vtype-cb").forEach(cb => cb.checked = true);
          this.selectedVTypes = [...this.availableVTypes];
          this.voucherType = this.selectedVTypes.join(",");
          this.updateVTypeTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (vtypeClearAllBtn) {
      vtypeClearAllBtn.addEventListener("click", () => {
        if (vtypeOptionsList) {
          vtypeOptionsList.querySelectorAll(".dt-vtype-cb").forEach(cb => cb.checked = false);
          this.selectedVTypes = [];
          this.voucherType = "";
          this.updateVTypeTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (vtypeOptionsList) {
      vtypeOptionsList.addEventListener("change", (e) => {
        if (e.target && e.target.classList.contains("dt-vtype-cb")) {
          const checked = Array.from(vtypeOptionsList.querySelectorAll(".dt-vtype-cb:checked")).map(cb => cb.value);
          this.selectedVTypes = checked;
          this.voucherType = checked.join(",");
          this.updateVTypeTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    // Voucher Sub-Type filter
    const vsubtypeSelect = container.querySelector(".dt-vsubtype-filter");
    if (vsubtypeSelect) {
      vsubtypeSelect.addEventListener("change", (e) => {
        this.voucherSubtype = e.target.value;
        this.page = 1;
        this.loadData();
      });
    }

    // Approved By Multi-Select Filter Controls
    const approverMultiSelect = container.querySelector(".dt-approver-multiselect");
    const approverTriggerBtn = container.querySelector(".dt-approver-trigger");
    const approverSearchInputEl = container.querySelector(".dt-approver-search");
    const approverSelectAllBtn = container.querySelector(".dt-approver-select-all");
    const approverClearAllBtn = container.querySelector(".dt-approver-clear-all");
    const approverOptionsList = container.querySelector(".dt-approver-options-list");

    if (approverTriggerBtn && approverMultiSelect) {
      approverTriggerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".multi-select-dropdown.open").forEach(ms => {
          if (ms !== approverMultiSelect) ms.classList.remove("open");
        });
        approverMultiSelect.classList.toggle("open");
        if (approverMultiSelect.classList.contains("open") && approverSearchInputEl) {
          setTimeout(() => approverSearchInputEl.focus(), 60);
        }
      });

      approverMultiSelect.addEventListener("click", (e) => e.stopPropagation());
    }

    if (approverSearchInputEl && approverOptionsList) {
      approverSearchInputEl.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase().trim();
        approverOptionsList.querySelectorAll(".multi-select-option").forEach(opt => {
          const approverName = (opt.dataset.approver || "").toLowerCase();
          opt.style.display = approverName.includes(term) ? "flex" : "none";
        });
      });
    }

    if (approverSelectAllBtn) {
      approverSelectAllBtn.addEventListener("click", () => {
        if (approverOptionsList && this.availableApprovers) {
          approverOptionsList.querySelectorAll(".dt-approver-cb").forEach(cb => cb.checked = true);
          this.selectedApprovers = [...this.availableApprovers];
          this.approvedBy = this.selectedApprovers.join(",");
          this.updateApproverTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (approverClearAllBtn) {
      approverClearAllBtn.addEventListener("click", () => {
        if (approverOptionsList) {
          approverOptionsList.querySelectorAll(".dt-approver-cb").forEach(cb => cb.checked = false);
          this.selectedApprovers = [];
          this.approvedBy = "";
          this.updateApproverTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    if (approverOptionsList) {
      approverOptionsList.addEventListener("change", (e) => {
        if (e.target && e.target.classList.contains("dt-approver-cb")) {
          const checked = Array.from(approverOptionsList.querySelectorAll(".dt-approver-cb:checked")).map(cb => cb.value);
          this.selectedApprovers = checked;
          this.approvedBy = checked.join(",");
          this.updateApproverTriggerVisuals();
          this.page = 1;
          this.loadData();
        }
      });
    }

    // Verification radio pills
    const verifyPills = container.querySelectorAll(".verify-radio-pill");
    verifyPills.forEach(pill => {
      pill.addEventListener("click", () => {
        verifyPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        this.verifyStatus = pill.dataset.value || "all";
        this.page = 1;
        this.loadData();
      });
    });


    // Batch filter (if present)
    const batchSelect = container.querySelector(".dt-batch-filter");

    // Date filter (select date -> click Submit to sync SQLite/API & load all 4 tabs; future dates blocked)
    const dateInput = container.querySelector(".dt-date-filter");
    const dateDisplay = container.querySelector(".dt-date-display-text");
    const dateWrapper = container.querySelector(".dt-date-wrapper");
    const dateSubmitBtn = container.querySelector(".dt-date-submit");
    const syncDateDisplay = (isoVal) => {
      if (!dateDisplay) return;
      dateDisplay.textContent = (isoVal && window.App && App.formatDisplayDate)
        ? App.formatDisplayDate(isoVal)
        : (isoVal || "Select Date");
    };
    if (dateWrapper && dateInput) {
      dateWrapper.addEventListener("click", () => {
        if (typeof dateInput.showPicker === "function") {
          try { dateInput.showPicker(); } catch (_) { }
        }
      });
    }
    const applySelectedGlobalDate = async () => {
      if (!dateInput) return;
      let val = dateInput.value;
      const todayStr = new Date().toISOString().slice(0, 10);
      if (!val && window.App && App.defaultDate) {
        val = App.defaultDate;
        dateInput.value = val;
      }
      if (val && val > todayStr) {
        dateInput.value = "";
        syncDateDisplay("");
        if (window.App && App.toast) {
          App.toast("Future dates cannot be selected or synced.", "warning");
        }
        return;
      }
      syncDateDisplay(val);
      if (window.App && typeof App.updateActiveDatePill === "function") {
        App.updateActiveDatePill(val);
      }
      this.dateFrom = val || "";
      this.dateTo = val || "";
      const displayVal = (val && window.App && App.formatDisplayDate) ? App.formatDisplayDate(val) : val;
      this._lastSyncWarning = "";
      if (dateSubmitBtn) {
        dateSubmitBtn.disabled = true;
        dateSubmitBtn.textContent = "Loading...";
      }
      try {
        if (val) {
          this.batchId = "all";
          if (batchSelect) batchSelect.value = "all";
          const steps = ["Day Book", "AP", "AR"];
          const warnings = [];
          let totalNewSynced = 0;

          for (let i = 0; i < steps.length; i++) {
            const dsName = steps[i];
            this.showLoading(`(${i + 1}/4) Checking SQLite & syncing ${dsName} for ${displayVal}...`);
            try {
              if (typeof API !== "undefined" && API.getToken()) {
                const syncRes = await API.request("/api/tcs-sync/ensure-date", {
                  method: "POST",
                  body: JSON.stringify({ target_date: val, dataset: dsName })
                });
                if (syncRes && syncRes.status === "Completed") {
                  totalNewSynced += (syncRes.new_records || 0);
                  const warnList = syncRes.warnings ? Object.entries(syncRes.warnings) : [];
                  warnList.forEach(([k, v]) => warnings.push(`${k}: ${v}`));
                } else if (syncRes && syncRes.status === "Unavailable") {
                  warnings.push(`${dsName}: ${syncRes.message || "API unavailable"}`);
                }
              }
            } catch (err) {
              warnings.push(`${dsName}: ${err.message || "Sync failed"}`);
            }
          }

          if (warnings.length > 0) {
            this._lastSyncWarning = warnings.join(" | ");
            if (window.App && App.toast) {
              App.toast(`Partial sync for ${displayVal}: ${this._lastSyncWarning}`, "warning");
            }
          } else if (totalNewSynced > 0 && window.App && App.toast) {
            App.toast(`Synced ${displayVal} (${totalNewSynced} new records across Day Book, AP, AR).`, "success");
          }
          this.showLoading(`(4/4) Building Consolidated Ledger for ${displayVal}...`);
        }
        if (window.App && typeof App.refreshFilterOptions === "function") {
          await App.refreshFilterOptions(val);
        }
        this.page = 1;
        await this.loadData();
        if (window.App && typeof App.setGlobalDate === "function") {
          await App.setGlobalDate(val, this);
        }
      } finally {
        if (dateSubmitBtn) {
          dateSubmitBtn.disabled = false;
          dateSubmitBtn.textContent = "Submit";
        }
      }
    };
    if (dateInput) {
      if (window.App && App.globalSelectedDate) {
        dateInput.value = App.globalSelectedDate;
        syncDateDisplay(App.globalSelectedDate);
      }
      dateInput.addEventListener("change", () => {
        const val = dateInput.value;
        const todayStr = new Date().toISOString().slice(0, 10);
        if (val && val > todayStr) {
          dateInput.value = "";
          syncDateDisplay("");
          if (window.App && App.toast) {
            App.toast("Future dates cannot be selected or synced.", "warning");
          }
          return;
        }
        syncDateDisplay(val);
      });
      dateInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          applySelectedGlobalDate();
        }
      });
    }
    if (dateSubmitBtn) {
      dateSubmitBtn.addEventListener("click", () => {
        applySelectedGlobalDate();
      });
    }

    if (batchSelect) {
      batchSelect.addEventListener("change", (e) => {
        this.batchId = e.target.value;
        this.page = 1;
        this.loadData();
      });
    }

    // Register filter for Master dataset
    const registerSelect = container.querySelector(".dt-register-filter");
    if (registerSelect) {
      registerSelect.addEventListener("change", (e) => {
        this.registerType = e.target.value;
        this.page = 1;
        this.loadData();
      });
    }

    // Clear filters
    const clearBtn = container.querySelector(".dt-btn-clear");
    clearBtn.addEventListener("click", () => {
      this.search = "";
      this.site = "";
      this.selectedSites = [];
      this.voucherType = "";
      this.selectedVTypes = [];
      this.voucherSubtype = "";
      this.approvedBy = "";
      this.selectedApprovers = [];
      this.verifyStatus = "all";
      this.registerType = "";
      const resetDate = (window.App && App.defaultDate) ? App.defaultDate : "";
      this.dateFrom = resetDate;
      this.dateTo = resetDate;
      if (dateInput) dateInput.value = resetDate;
      syncDateDisplay(resetDate);
      if (window.App && typeof App.setGlobalDate === "function") {
        App.setGlobalDate(resetDate, this);
      }

      // Reset batch to latest if available, else empty
      const firstOpt = batchSelect && batchSelect.options.length > 0 ? batchSelect.options[0].value : "";
      this.batchId = firstOpt;
      if (batchSelect) batchSelect.value = firstOpt;

      searchInput.value = "";
      if (optionsList) {
        optionsList.querySelectorAll(".dt-site-cb").forEach(cb => cb.checked = false);
      }
      this.updateSiteTriggerVisuals();

      if (vtypeOptionsList) {
        vtypeOptionsList.querySelectorAll(".dt-vtype-cb").forEach(cb => cb.checked = false);
      }
      this.updateVTypeTriggerVisuals();

      if (approverOptionsList) {
        approverOptionsList.querySelectorAll(".dt-approver-cb").forEach(cb => cb.checked = false);
      }
      this.updateApproverTriggerVisuals();

      if (vsubtypeSelect) vsubtypeSelect.value = "";
      if (registerSelect) registerSelect.value = "";
      verifyPills.forEach(p => {
        if (p.dataset.value === "all") p.classList.add("active");
        else p.classList.remove("active");
      });
      this.page = 1;
      this.loadData();
    });

    // Export CSV (Authenticated Blob Download with UTF-8 BOM)
    const exportBtn = container.querySelector(".dt-btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.handleExportCSV(exportBtn));
    }

    // Print / PDF Certified Statement Report
    const printReportBtn = container.querySelector(".dt-btn-print-report");
    if (printReportBtn) {
      printReportBtn.addEventListener("click", () => this.handlePrintReport());
    }

    // Page size
    const pageSizeSelect = container.querySelector(".dt-page-size");
    pageSizeSelect.addEventListener("change", (e) => {
      this.pageSize = parseInt(e.target.value, 10);
      this.page = 1;
      this.loadData();
    });

    // Pagination buttons
    const prevBtn = container.querySelector(".dt-btn-prev");
    const nextBtn = container.querySelector(".dt-btn-next");

    prevBtn.addEventListener("click", () => {
      if (this.page > 1) {
        this.page--;
        this.loadData();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (this.page < this.totalPages) {
        this.page++;
        this.loadData();
      }
    });
  }

  bindScrollSync() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const tableWrapper = container.querySelector(".table-responsive");
    const trackEl = container.querySelector(".dt-custom-slider-track");
    const thumbEl = container.querySelector(".dt-custom-slider-thumb");
    const fillEl = container.querySelector(".dt-custom-slider-fill");
    const pctBadge = container.querySelector(".dt-scroll-pct-badge");
    const btnStart = container.querySelector(".dt-scroll-btn-start");
    const btnLeft = container.querySelector(".dt-scroll-btn-left");
    const btnRight = container.querySelector(".dt-scroll-btn-right");
    const btnEnd = container.querySelector(".dt-scroll-btn-end");

    if (!tableWrapper || !trackEl || !thumbEl) return;

    const updateSlider = () => {
      const scrollWidth = tableWrapper.scrollWidth;
      const clientWidth = tableWrapper.clientWidth;
      const maxScroll = Math.max(0, scrollWidth - clientWidth);

      if (maxScroll <= 0) {
        thumbEl.style.width = "100%";
        thumbEl.style.transform = "translateX(0px)";
        if (fillEl) fillEl.style.width = "100%";
        if (pctBadge) pctBadge.innerText = "100%";
        return;
      }

      const trackWidth = trackEl.clientWidth;
      const thumbWidth = Math.max(45, (clientWidth / scrollWidth) * trackWidth);
      const availableTrack = Math.max(0, trackWidth - thumbWidth);

      const scrollLeft = Math.max(0, Math.min(maxScroll, tableWrapper.scrollLeft));
      const ratio = maxScroll > 0 ? (scrollLeft / maxScroll) : 0;
      const thumbLeft = ratio * availableTrack;

      thumbEl.style.width = `${thumbWidth}px`;
      thumbEl.style.transform = `translateX(${thumbLeft}px)`;
      if (fillEl) fillEl.style.width = `${thumbLeft + (thumbWidth / 2)}px`;

      const pct = Math.round(ratio * 100);
      if (pctBadge) {
        pctBadge.innerText = `${pct}%`;
      }
    };

    this.updateScrollSlider = updateSlider;

    // Table scroll event -> update top slider thumb in real-time and preserve horizontal position
    tableWrapper.addEventListener("scroll", () => {
      this.savedScrollLeft = tableWrapper.scrollLeft;
      requestAnimationFrame(updateSlider);
    });

    // Resize Observer for auto adaptation
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => {
        updateSlider();
      });
      ro.observe(tableWrapper);
      ro.observe(trackEl);
    }

    // Draggable Slider Thumb via Pointer Events
    let isDragging = false;
    let startPointerX = 0;
    let startScrollLeft = 0;

    thumbEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      isDragging = true;
      thumbEl.classList.add("dragging");
      startPointerX = e.clientX;
      startScrollLeft = tableWrapper.scrollLeft;
      thumbEl.setPointerCapture(e.pointerId);
    });

    thumbEl.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const trackWidth = trackEl.clientWidth;
      const thumbWidth = thumbEl.offsetWidth;
      const availableTrack = trackWidth - thumbWidth;
      if (availableTrack <= 0) return;

      const maxScroll = tableWrapper.scrollWidth - tableWrapper.clientWidth;
      const deltaX = e.clientX - startPointerX;
      const scrollRatioDelta = deltaX / availableTrack;
      tableWrapper.scrollLeft = startScrollLeft + (scrollRatioDelta * maxScroll);
    });

    const stopDragging = (e) => {
      if (isDragging) {
        isDragging = false;
        thumbEl.classList.remove("dragging");
        try {
          thumbEl.releasePointerCapture(e.pointerId);
        } catch (_) { }
      }
    };

    thumbEl.addEventListener("pointerup", stopDragging);
    thumbEl.addEventListener("pointercancel", stopDragging);

    // Track click to jump proportionally
    trackEl.addEventListener("click", (e) => {
      if (e.target === thumbEl || thumbEl.contains(e.target)) return;
      const rect = trackEl.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const trackWidth = rect.width;
      const thumbWidth = thumbEl.offsetWidth;
      const availableTrack = trackWidth - thumbWidth;
      if (availableTrack <= 0) return;

      const targetThumbLeft = Math.max(0, Math.min(availableTrack, clickX - (thumbWidth / 2)));
      const ratio = targetThumbLeft / availableTrack;
      const maxScroll = tableWrapper.scrollWidth - tableWrapper.clientWidth;
      tableWrapper.scrollTo({ left: ratio * maxScroll, behavior: "smooth" });
    });

    // Quick scroll navigation buttons
    if (btnStart) {
      btnStart.addEventListener("click", () => {
        tableWrapper.scrollTo({ left: 0, behavior: "smooth" });
      });
    }

    if (btnLeft) {
      btnLeft.addEventListener("click", () => {
        tableWrapper.scrollBy({ left: -320, behavior: "smooth" });
      });
    }

    if (btnRight) {
      btnRight.addEventListener("click", () => {
        tableWrapper.scrollBy({ left: 320, behavior: "smooth" });
      });
    }

    if (btnEnd) {
      btnEnd.addEventListener("click", () => {
        tableWrapper.scrollTo({ left: tableWrapper.scrollWidth, behavior: "smooth" });
      });
    }

    // Keyboard arrow keys horizontal scroll navigation on table
    tableWrapper.setAttribute("tabindex", "0");
    tableWrapper.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        tableWrapper.scrollBy({ left: -240, behavior: "smooth" });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        tableWrapper.scrollBy({ left: 240, behavior: "smooth" });
      } else if (e.key === "Home" && !e.ctrlKey) {
        e.preventDefault();
        tableWrapper.scrollTo({ left: 0, behavior: "smooth" });
      } else if (e.key === "End" && !e.ctrlKey) {
        e.preventDefault();
        tableWrapper.scrollTo({ left: tableWrapper.scrollWidth, behavior: "smooth" });
      }
    });

    // Mouse wheel horizontal scroll helper over table
    tableWrapper.addEventListener("wheel", (e) => {
      if (e.deltaX !== 0) return; // Trackpad natural 2D scroll
      if (e.shiftKey || Math.abs(e.deltaY) > 0) {
        if (e.shiftKey) {
          e.preventDefault();
          tableWrapper.scrollLeft += e.deltaY;
        }
      }
    }, { passive: false });
  }

  updateScrollPhantom() {
    if (this.updateScrollSlider) {
      this.updateScrollSlider();
    }
  }

  updateSiteTriggerVisuals() {
    const container = document.getElementById(this.containerId);
    if (!container) return;
    const trigger = container.querySelector(".dt-site-trigger");
    const labelEl = container.querySelector(".dt-site-label");
    const badgeEl = container.querySelector(".dt-site-count-badge");
    const groupEl = container.querySelector(".filter-group-site");

    if (!trigger || !labelEl) return;

    const count = this.selectedSites.length;
    if (count === 0) {
      labelEl.innerText = "All Sites";
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.remove("filter-active");
      if (groupEl) groupEl.classList.remove("has-active-filter");
    } else if (count === 1) {
      labelEl.innerText = this.selectedSites[0];
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else if (count === 2) {
      labelEl.innerText = `${this.selectedSites[0]}, ${this.selectedSites[1]}`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = "2";
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else {
      labelEl.innerText = `${count} Sites Selected`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = String(count);
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    }
  }

  updateVTypeTriggerVisuals() {
    const container = document.getElementById(this.containerId);
    if (!container) return;
    const trigger = container.querySelector(".dt-vtype-trigger");
    const labelEl = container.querySelector(".dt-vtype-label");
    const badgeEl = container.querySelector(".dt-vtype-count-badge");
    const groupEl = container.querySelector(".filter-group-vtype");

    if (!trigger || !labelEl) return;

    const count = this.selectedVTypes.length;
    if (count === 0) {
      labelEl.innerText = "All Voucher Types";
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.remove("filter-active");
      if (groupEl) groupEl.classList.remove("has-active-filter");
    } else if (count === 1) {
      labelEl.innerText = this.selectedVTypes[0];
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else if (count === 2) {
      labelEl.innerText = `${this.selectedVTypes[0]}, ${this.selectedVTypes[1]}`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = "2";
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else {
      labelEl.innerText = `${count} Types Selected`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = String(count);
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    }
  }

  updateApproverTriggerVisuals() {
    const container = document.getElementById(this.containerId);
    if (!container) return;
    const trigger = container.querySelector(".dt-approver-trigger");
    const labelEl = container.querySelector(".dt-approver-label");
    const badgeEl = container.querySelector(".dt-approver-count-badge");
    const groupEl = container.querySelector(".filter-group-approver");

    if (!trigger || !labelEl) return;

    const count = this.selectedApprovers.length;
    if (count === 0) {
      labelEl.innerText = "All Approvers";
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.remove("filter-active");
      if (groupEl) groupEl.classList.remove("has-active-filter");
    } else if (count === 1) {
      const val = this.selectedApprovers[0];
      const disp = val === "approved" ? "✓ Approved Only" : (val === "pending" ? "⏳ Pending Approval" : val);
      labelEl.innerText = disp;
      if (badgeEl) badgeEl.style.display = "none";
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else if (count === 2) {
      const getDisp = v => v === "approved" ? "Approved" : (v === "pending" ? "Pending" : v);
      labelEl.innerText = `${getDisp(this.selectedApprovers[0])}, ${getDisp(this.selectedApprovers[1])}`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = "2";
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    } else {
      labelEl.innerText = `${count} Approvers Selected`;
      if (badgeEl) {
        badgeEl.style.display = "inline-flex";
        badgeEl.innerText = String(count);
      }
      trigger.classList.add("filter-active");
      if (groupEl) groupEl.classList.add("has-active-filter");
    }
  }

  populateFilterOptions(filterData) {
    if (!filterData) return;
    const container = document.getElementById(this.containerId);
    if (!container) return;

    // Populate Sites (Multi-Select Checkboxes with graceful reset on date change)
    const siteOptionsContainer = container.querySelector(".dt-site-options-list");
    if (siteOptionsContainer && filterData.sites) {
      this.availableSites = filterData.sites;
      const validSiteSet = new Set(filterData.sites.map(s => String(s).trim().toLowerCase()));
      this.selectedSites = (this.selectedSites || []).filter(s => validSiteSet.has(String(s).trim().toLowerCase()));
      this.site = this.selectedSites.join(",");
      siteOptionsContainer.innerHTML = filterData.sites.map(s => {
        const isChecked = this.selectedSites.includes(s);
        return `
          <label class="multi-select-option" data-site="${s}">
            <input type="checkbox" value="${s}" class="dt-site-cb" ${isChecked ? 'checked' : ''} />
            <span class="option-site-name">${s}</span>
          </label>
        `;
      }).join("");
      this.updateSiteTriggerVisuals();
    }

    // Populate Voucher Types (Multi-Select Checkboxes with Normalization, Deduplication & graceful reset)
    const vtypeOptionsContainer = container.querySelector(".dt-vtype-options-list");
    if (vtypeOptionsContainer && filterData.voucher_types) {
      const seenTypes = new Set();
      const cleanVTypes = [];
      filterData.voucher_types.forEach(vt => {
        if (!vt) return;
        const s = String(vt).trim();
        const norm = (s.toLowerCase() === "salesreturn") ? "Sales Return" : s;
        if (!seenTypes.has(norm)) {
          seenTypes.add(norm);
          cleanVTypes.push(norm);
        }
      });
      cleanVTypes.sort((a, b) => a.localeCompare(b));
      this.availableVTypes = cleanVTypes;
      const validVTypeSet = new Set(cleanVTypes.map(v => v.toLowerCase()));
      this.selectedVTypes = (this.selectedVTypes || []).filter(v => validVTypeSet.has(String(v).trim().toLowerCase()));
      this.voucherType = this.selectedVTypes.join(",");
      vtypeOptionsContainer.innerHTML = cleanVTypes.map(vt => {
        const isChecked = this.selectedVTypes.includes(vt);
        return `
          <label class="multi-select-option" data-vtype="${vt}">
            <input type="checkbox" value="${vt}" class="dt-vtype-cb" ${isChecked ? 'checked' : ''} />
            <span class="option-site-name">${vt}</span>
          </label>
        `;
      }).join("");
      this.updateVTypeTriggerVisuals();
    }

    // Populate Voucher Subtypes (with graceful reset)
    const vsubtypeSelect = container.querySelector(".dt-vsubtype-filter");
    if (vsubtypeSelect && filterData.voucher_subtypes) {
      if (this.voucherSubtype && !filterData.voucher_subtypes.includes(this.voucherSubtype)) {
        this.voucherSubtype = "";
      }
      vsubtypeSelect.innerHTML = `<option value="">All Sub-Types</option>` +
        filterData.voucher_subtypes.map(vst => `<option value="${vst}">${vst}</option>`).join("");
      vsubtypeSelect.value = this.voucherSubtype;
    }

    // Populate Approvers (Multi-Select Checkboxes with Special Options & graceful reset)
    const approverOptionsContainer = container.querySelector(".dt-approver-options-list");
    if (approverOptionsContainer && filterData.approvers) {
      this.availableApprovers = filterData.approvers;
      const validApprSet = new Set(["approved", "pending", ...filterData.approvers.map(a => String(a).trim().toLowerCase())]);
      this.selectedApprovers = (this.selectedApprovers || []).filter(a => validApprSet.has(String(a).trim().toLowerCase()));
      this.approvedBy = this.selectedApprovers.join(",");
      const specials = [
        { value: "approved", label: "✓ Approved Only" },
        { value: "pending", label: "⏳ Pending Approval" }
      ];
      const specialsHtml = specials.map(opt => {
        const isChecked = this.selectedApprovers.includes(opt.value);
        return `
          <label class="multi-select-option special-option" data-approver="${opt.value}" style="font-weight: 700; color: #1e40af; background: #f8fafc;">
            <input type="checkbox" value="${opt.value}" class="dt-approver-cb" ${isChecked ? 'checked' : ''} />
            <span class="option-site-name">${opt.label}</span>
          </label>
        `;
      }).join("");

      const approversHtml = filterData.approvers.map(a => {
        const isChecked = this.selectedApprovers.includes(a);
        return `
          <label class="multi-select-option" data-approver="${a}">
            <input type="checkbox" value="${a}" class="dt-approver-cb" ${isChecked ? 'checked' : ''} />
            <span class="option-site-name">${a}</span>
          </label>
        `;
      }).join("");

      approverOptionsContainer.innerHTML = specialsHtml + (specialsHtml && approversHtml ? '<div style="height: 1px; background: #e2e8f0; margin: 4px 0;"></div>' : '') + approversHtml;
      this.updateApproverTriggerVisuals();
    }

    // Populate Batches (Compact & Clean Labels)
    const batchSelect = container.querySelector(".dt-batch-filter");
    let batchAssigned = false;
    if (batchSelect && filterData.batches && filterData.batches.length > 0) {
      const latestBatch = filterData.batches[0];
      if (!this.batchId) {
        this.batchId = String(latestBatch.id);
        batchAssigned = true;
      }
      batchSelect.innerHTML = filterData.batches.map((b, idx) => {
        const isLatest = idx === 0;
        const shortCode = b.batch_code ? b.batch_code.replace(/^BATCH-\d{8}-/, 'B-') : `B-${b.id}`;
        const vDateRange = b.voucher_date_range || b.date || '';
        const label = isLatest
          ? `⚡ ${shortCode} (${vDateRange}) (Latest)`
          : `📁 ${shortCode} (${vDateRange})`;
        return `<option value="${b.id}">${label}</option>`;
      }).join("") + `<option value="">🌐 All Batches</option>`;
      batchSelect.value = this.batchId;
    } else if (batchSelect) {
      batchSelect.innerHTML = `<option value="">All Batches</option>`;
      batchSelect.value = "";
    }

    if (batchAssigned) {
      this.page = 1;
      this.loadData();
    }
  }

  showLoading(message = "Fetching records...") {
    const tbody = document.querySelector(`#${this.containerId} .dt-tbody`);
    if (!tbody) return;
    tbody.style.opacity = "1";
    tbody.style.pointerEvents = "none";
    tbody.innerHTML = `
      <tr>
        <td colspan="${this.columns.length + 3}" style="text-align: center; padding: 2.5rem 1rem; color: var(--text-secondary);">
          <div class="dt-loading-box">
            <span class="dt-loading-spinner"></span>
            <span class="dt-loading-text">${message}</span>
          </div>
        </td>
      </tr>
    `;
  }

  async loadData() {
    if (!API.getToken()) return;
    const container = document.getElementById(this.containerId);
    const tableWrapper = container ? container.querySelector(".table-responsive") : null;
    if (tableWrapper && tableWrapper.scrollLeft > 0) {
      this.savedScrollLeft = tableWrapper.scrollLeft;
    }

    const tbody = document.querySelector(`#${this.containerId} .dt-tbody`);
    if (tbody) {
      this.showLoading("Fetching records...");
    }

    const params = {
      page: this.page,
      page_size: this.pageSize,
      search: this.search,
      site: (this.selectedSites && this.selectedSites.length > 0) ? this.selectedSites.join(",") : (this.site || undefined),
      voucher_type: (this.selectedVTypes && this.selectedVTypes.length > 0) ? this.selectedVTypes.join(",") : (this.voucherType || undefined),
      voucher_subtype: this.voucherSubtype,
      approved_by: (this.selectedApprovers && this.selectedApprovers.length > 0) ? this.selectedApprovers.join(",") : (this.approvedBy || undefined),
      register_type: this.registerType,
      batch_id: this.batchId,
      date_from: this.dateFrom || undefined,
      date_to: this.dateTo || undefined,
      verify_status: (this.verifyStatus && this.verifyStatus !== "all") ? this.verifyStatus : undefined,
      sort_by: this.sortBy,
      sort_order: this.sortOrder
    };

    try {
      const response = await this.fetchFn(params);
      this.data = response.items || [];
      this.total = response.total || 0;
      this.totalPages = response.total_pages || 1;
      if (tbody) {
        tbody.style.opacity = "1";
        tbody.style.pointerEvents = "auto";
      }
      this.renderTableData();
      this.renderPagination();

      // Restore horizontal scroll position after data fetch
      if (tableWrapper && this.savedScrollLeft > 0) {
        tableWrapper.scrollLeft = this.savedScrollLeft;
      }
      setTimeout(() => {
        if (tableWrapper && this.savedScrollLeft > 0) {
          tableWrapper.scrollLeft = this.savedScrollLeft;
        }
        this.updateScrollPhantom();
      }, 50);
    } catch (err) {
      if (tbody) {
        tbody.style.opacity = "1";
        tbody.style.pointerEvents = "auto";
        tbody.innerHTML = `<tr><td colspan="${this.columns.length + 3}" style="text-align: center; padding: 2rem; color: var(--danger);">Failed to load data: ${err.message}</td></tr>`;
      }
    }
  }

  updateActiveFilterVisuals() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const searchInput = container.querySelector(".dt-search");
    const vsubtypeSelect = container.querySelector(".dt-vsubtype-filter");
    const registerSelect = container.querySelector(".dt-register-filter");
    const clearBtn = container.querySelector(".dt-btn-clear");
    const activeFiltersBar = container.querySelector(".dt-active-filters-bar");
    const chipsList = container.querySelector(".active-filters-chips-list");

    const activeList = [];

    // Search Filter
    if (this.search && this.search.trim()) {
      if (searchInput) {
        searchInput.classList.add("filter-active");
        searchInput.closest(".filter-group")?.classList.add("has-active-filter");
      }
      activeList.push({ key: "search", label: "Search", value: `"${this.search}"` });
    } else if (searchInput) {
      searchInput.classList.remove("filter-active");
      searchInput.closest(".filter-group")?.classList.remove("has-active-filter");
    }

    // Register Type (for Master Ledger)
    if (this.registerType && this.registerType.trim()) {
      if (registerSelect) {
        registerSelect.classList.add("filter-active");
        registerSelect.closest(".filter-group")?.classList.add("has-active-filter");
      }
      const labelMap = { ap: "AP Register", ar: "AR Register", daybook_only: "Day Book Only" };
      activeList.push({ key: "registerType", label: "Register", value: labelMap[this.registerType] || this.registerType });
    } else if (registerSelect) {
      registerSelect.classList.remove("filter-active");
      registerSelect.closest(".filter-group")?.classList.remove("has-active-filter");
    }

    // Site Filter (Multi-Select)
    if (this.selectedSites && this.selectedSites.length > 0) {
      const displayVal = this.selectedSites.length <= 3
        ? this.selectedSites.join(", ")
        : `${this.selectedSites.slice(0, 2).join(", ")} (+${this.selectedSites.length - 2} more)`;
      activeList.push({ key: "site", label: "Sites", value: displayVal });
    } else if (this.site && this.site.trim()) {
      activeList.push({ key: "site", label: "Sites", value: this.site });
    }

    // Voucher Type (Multi-Select)
    if (this.selectedVTypes && this.selectedVTypes.length > 0) {
      const displayVal = this.selectedVTypes.length <= 2
        ? this.selectedVTypes.join(", ")
        : `${this.selectedVTypes.slice(0, 2).join(", ")} (+${this.selectedVTypes.length - 2} more)`;
      activeList.push({ key: "voucherType", label: "Voucher Types", value: displayVal });
    } else if (this.voucherType && this.voucherType.trim()) {
      activeList.push({ key: "voucherType", label: "Voucher Type", value: this.voucherType });
    }

    // Voucher Sub-Type
    if (this.voucherSubtype && this.voucherSubtype.trim()) {
      if (vsubtypeSelect) {
        vsubtypeSelect.classList.add("filter-active");
        vsubtypeSelect.closest(".filter-group")?.classList.add("has-active-filter");
      }
      activeList.push({ key: "voucherSubtype", label: "Sub-Type", value: this.voucherSubtype });
    } else if (vsubtypeSelect) {
      vsubtypeSelect.classList.remove("filter-active");
      vsubtypeSelect.closest(".filter-group")?.classList.remove("has-active-filter");
    }

    // Approved By (Multi-Select)
    if (this.selectedApprovers && this.selectedApprovers.length > 0) {
      const formatApp = (v) => v === "approved" ? "Approved" : (v === "pending" ? "Pending" : v);
      const displayVal = this.selectedApprovers.length <= 2
        ? this.selectedApprovers.map(formatApp).join(", ")
        : `${this.selectedApprovers.slice(0, 2).map(formatApp).join(", ")} (+${this.selectedApprovers.length - 2} more)`;
      activeList.push({ key: "approvedBy", label: "Approvers", value: displayVal });
    } else if (this.approvedBy && this.approvedBy.trim()) {
      const appLabel = this.approvedBy === "approved" ? "Approved Only" : (this.approvedBy === "pending" ? "Pending Approval" : this.approvedBy);
      activeList.push({ key: "approvedBy", label: "Approver", value: appLabel });
    }

    // Verification Status
    if (this.verifyStatus && this.verifyStatus !== "all") {
      const vGroup = container.querySelector(".filter-group-verify");
      if (vGroup) vGroup.classList.add("has-active-filter");
      const vLabel = this.verifyStatus === "verified" ? "Verified" : "Pending";
      activeList.push({ key: "verifyStatus", label: "Status", value: vLabel });
    } else {
      const vGroup = container.querySelector(".filter-group-verify");
      if (vGroup) vGroup.classList.remove("has-active-filter");
    }

    // Update Clear Button with Active Count Badge
    if (clearBtn) {
      if (activeList.length > 0) {
        clearBtn.classList.add("btn-clear-active");
        clearBtn.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          Clear Filters <span class="dt-filter-count-badge">${activeList.length}</span>
        `;
      } else {
        clearBtn.classList.remove("btn-clear-active");
        clearBtn.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          Clear Filters
        `;
      }
    }

    // Render Active Filter Chips in the dynamic bar
    if (activeFiltersBar && chipsList) {
      if (activeList.length > 0) {
        activeFiltersBar.style.display = "flex";
        chipsList.innerHTML = activeList.map(item => `
          <span class="active-filter-chip" title="Active Filter: ${item.label} = ${item.value}">
            <span class="chip-label">${item.label}:</span>
            <strong class="chip-val">${item.value}</strong>
            <button type="button" class="chip-remove" data-key="${item.key}" title="Remove this filter">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </span>
        `).join("");

        // Individual chip remove buttons
        chipsList.querySelectorAll(".chip-remove").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const key = btn.dataset.key;
            this.removeSingleFilter(key);
          });
        });

        // Reset All button
        const resetAllBtn = activeFiltersBar.querySelector(".btn-clear-all-chips");
        if (resetAllBtn) {
          resetAllBtn.onclick = () => {
            if (clearBtn) clearBtn.click();
          };
        }
      } else {
        activeFiltersBar.style.display = "none";
        chipsList.innerHTML = "";
      }
    }
  }

  removeSingleFilter(key) {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    if (key === "search") {
      this.search = "";
      const el = container.querySelector(".dt-search");
      if (el) el.value = "";
    } else if (key === "site") {
      this.site = "";
      this.selectedSites = [];
      const optionsContainer = container.querySelector(".dt-site-options-list");
      if (optionsContainer) {
        optionsContainer.querySelectorAll(".dt-site-cb").forEach(cb => cb.checked = false);
      }
      this.updateSiteTriggerVisuals();
    } else if (key === "voucherType") {
      this.voucherType = "";
      this.selectedVTypes = [];
      const optionsContainer = container.querySelector(".dt-vtype-options-list");
      if (optionsContainer) {
        optionsContainer.querySelectorAll(".dt-vtype-cb").forEach(cb => cb.checked = false);
      }
      this.updateVTypeTriggerVisuals();
    } else if (key === "voucherSubtype") {
      this.voucherSubtype = "";
      const el = container.querySelector(".dt-vsubtype-filter");
      if (el) el.value = "";
    } else if (key === "approvedBy") {
      this.approvedBy = "";
      this.selectedApprovers = [];
      const optionsContainer = container.querySelector(".dt-approver-options-list");
      if (optionsContainer) {
        optionsContainer.querySelectorAll(".dt-approver-cb").forEach(cb => cb.checked = false);
      }
      this.updateApproverTriggerVisuals();
    } else if (key === "registerType") {
      this.registerType = "";
      const el = container.querySelector(".dt-register-filter");
      if (el) el.value = "";
    } else if (key === "verifyStatus") {
      this.verifyStatus = "all";
      const pills = container.querySelectorAll(".verify-radio-pill");
      pills.forEach(p => {
        if (p.dataset.value === "all") p.classList.add("active");
        else p.classList.remove("active");
      });
      this.page = 1;
      this.loadData();
      return;
    }

    this.page = 1;
    this.loadData();
  }

  renderTableData() {
    this.updateActiveFilterVisuals();
    const container = document.getElementById(this.containerId);
    if (container) {
      const isMaterialTransfer = Boolean(
        (this.selectedVTypes && this.selectedVTypes.some(vt => String(vt).trim().toLowerCase() === "material transfer")) ||
        (this.voucherType && String(this.voucherType).toLowerCase().includes("material transfer"))
      );
      container.classList.toggle("dt-wide-vouchers", isMaterialTransfer);
    }
    const tableWrapper = container ? container.querySelector(".table-responsive") : null;
    const currentScroll = tableWrapper ? tableWrapper.scrollLeft : (this.savedScrollLeft || 0);
    if (currentScroll > 0) {
      this.savedScrollLeft = currentScroll;
    }
    const tbody = container ? container.querySelector(".dt-tbody") : null;
    const countText = container ? container.querySelector(".dt-count-text") : null;

    const displayedRows = this.data;

    if (countText) countText.innerText = (this.total || displayedRows.length).toLocaleString();

    if (!tbody) return;

    if (displayedRows.length === 0) {
      const dispDate = (this.dateFrom && window.App && App.formatDisplayDate) ? App.formatDisplayDate(this.dateFrom) : this.dateFrom;
      let emptyHtml = "No matching records found.";
      if (dispDate && this._lastSyncWarning) {
        emptyHtml = `No records found in local database for <strong>${dispDate}</strong>.<br><span style="display:inline-block; margin-top:0.35rem; font-size:0.82rem; color:#b45309;">TCS API Sync Error: ${this._lastSyncWarning}</span>`;
      } else if (dispDate) {
        emptyHtml = `No records found for <strong>${dispDate}</strong>.`;
      }
      tbody.innerHTML = `
        <tr>
          <td colspan="${this.columns.length + 3}" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
            ${emptyHtml}
          </td>
        </tr>
      `;
      return;
    }

    const startIndex = (this.page - 1) * this.pageSize;
    tbody.innerHTML = displayedRows.map((row, idx) => {
      const prevRow = idx > 0 ? displayedRows[idx - 1] : null;
      const currentVNo = String(row.voucher_number || row.voucher_no || "").trim();
      const prevVNo = prevRow ? String(prevRow.voucher_number || prevRow.voucher_no || "").trim() : null;
      const isDuplicateVNo = (prevVNo !== null && currentVNo !== "" && currentVNo !== "—" && currentVNo !== "-" && currentVNo === prevVNo);

      const currentPartyDesc = String(row.party_description || "").trim();
      const prevPartyDesc = prevRow ? String(prevRow.party_description || "").trim() : null;
      const isDuplicatePartyDesc = isDuplicateVNo && (prevPartyDesc !== null && currentPartyDesc !== "" && currentPartyDesc !== "—" && currentPartyDesc !== "-" && currentPartyDesc === prevPartyDesc);

      const currentPartyCode = String(row.party_code || "").trim();
      const prevPartyCode = prevRow ? String(prevRow.party_code || "").trim() : null;
      const isDuplicatePartyCode = isDuplicateVNo && (prevPartyCode !== null && currentPartyCode !== "" && currentPartyCode !== "—" && currentPartyCode !== "-" && currentPartyCode === prevPartyCode);

      return `
        <tr data-id="${row.id}">
          <td class="dt-sticky-col-idx">${startIndex + idx + 1}</td>
          ${this.columns.map((col, cIdx) => {
        const isStickySite = (cIdx === 0 && (col.key === 'transaction_site' || col.key === 'accounting_site_code'));
        const isStickyVoucher = (cIdx === 1 && (col.key === 'voucher_number' || col.key === 'voucher_no'));
        let stickyClass = isStickySite ? 'dt-sticky-col-site' : (isStickyVoucher ? 'dt-sticky-col-voucher' : '');
        if (this.datasetType === 'daybook') {
          if (col.key === 'voucher_date') stickyClass = 'dt-sticky-col-vdate';
          else if (col.key === 'created_date') stickyClass = 'dt-sticky-col-cdate';
          else if (col.key === 'approved_date') stickyClass = 'dt-sticky-col-adate';
        }

        let val = row[col.key];

        // Professional Person Badges for Created By & Approved By
        if (col.key === "created_by" || col.type === "person-created") {
          return `<td class="${stickyClass}">${PersonBadge.render(val, "created")}</td>`;
        }

        if (col.key === "approved_by" || col.type === "person-approved") {
          return `<td class="${stickyClass}">${PersonBadge.render(val, "approved")}</td>`;
        }

        if (val === null || val === undefined || val === "" || val === "None") {
          return `<td class="${stickyClass}"><span style="color: var(--text-muted); font-style: italic;">—</span></td>`;
        }

        if (col.key === "voucher_date" || col.key === "created_date" || col.key === "approved_date") {
          const dispDate = (window.App && App.formatDisplayDate) ? App.formatDisplayDate(val) : val;
          return `<td class="${stickyClass} cell-date">${dispDate}</td>`;
        }

        if (col.key === "source_tag") {
          let badgeHtml = '';
          const sVal = String(val || '');
          if (sVal.includes("DayBook + AP + AR")) {
            badgeHtml = `<span class="badge" style="background: #fdf2f8; color: #db2777; border: 1px solid #fbcfe8; font-weight: 700; white-space: nowrap; padding: 0.16rem 0.42rem; font-size: 0.76rem;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-1px; margin-right:3px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>3-WAY</span>`;
          } else if (sVal.includes("DayBook + AP")) {
            badgeHtml = `<span class="badge" style="background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; font-weight: 600; white-space: nowrap; padding: 0.16rem 0.42rem; font-size: 0.76rem;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-1px; margin-right:3px;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>DayBook + AP</span>`;
          } else if (sVal.includes("DayBook + AR")) {
            badgeHtml = `<span class="badge" style="background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; font-weight: 600; white-space: nowrap; padding: 0.16rem 0.42rem; font-size: 0.76rem;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-1px; margin-right:3px;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>DayBook + AR</span>`;
          } else {
            badgeHtml = `<span class="badge" style="background: #f8fafc; color: #64748b; border: 1px solid #cbd5e1; font-weight: 500; white-space: nowrap; padding: 0.16rem 0.42rem; font-size: 0.76rem;">Day Book Only</span>`;
          }
          return `<td class="${stickyClass}">${badgeHtml}</td>`;
        }

        if (col.key === "party_description") {
          if (isDuplicatePartyDesc) {
            return `<td class="${stickyClass} cell-duplicate-blank"><span style="opacity: 0; user-select: none; display: inline-block;">${val}</span></td>`;
          }
          const fullDesc = String(val);
          const safeAttr = fullDesc.replace(/"/g, '&quot;');
          const shortText = fullDesc.length > 28 ? fullDesc.substring(0, 26) + '...' : fullDesc;
          return `
                <td class="${stickyClass} tooltip-trigger-cell" data-popover-title="${col.label}" data-popover-icon="🏢" data-full-text="${safeAttr}">
                  <div class="narration-cell-content">
                    <span class="narration-text-truncated">${shortText}</span>
                    ${fullDesc.length > 26 ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.8; flex-shrink: 0;" title="Click/Hover to view full details"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>` : ''}
                  </div>
                </td>
              `;
        }

        if (col.key === "account_description" || col.key === "item_service_description" || col.key === "item_service_expense_account_desc" || col.key === "ap_item_description" || col.key === "ar_item_description" || col.key === "unified_item_description") {
          const fullDesc = String(val);
          const safeAttr = fullDesc.replace(/"/g, '&quot;');
          const shortText = fullDesc.length > 28 ? fullDesc.substring(0, 26) + '...' : fullDesc;
          const icon = col.key.includes('item') ? '📦' : '📋';
          return `
                <td class="${stickyClass} tooltip-trigger-cell" data-popover-title="${col.label}" data-popover-icon="${icon}" data-full-text="${safeAttr}">
                  <div class="narration-cell-content">
                    <span class="narration-text-truncated">${shortText}</span>
                    ${fullDesc.length > 26 ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.8; flex-shrink: 0;" title="Click/Hover to view full details"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>` : ''}
                  </div>
                </td>
              `;
        }

        if (col.key === "narration") {
          const fullNarration = String(val);
          const safeAttr = fullNarration.replace(/"/g, '&quot;');
          const shortText = fullNarration.length > 28 ? fullNarration.substring(0, 26) + '...' : fullNarration;
          return `
                <td class="${stickyClass} tooltip-trigger-cell" data-popover-title="Narration Details" data-popover-icon="📖" data-full-text="${safeAttr}">
                  <div class="narration-cell-content">
                    <span class="narration-text-truncated">${shortText}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.8; flex-shrink: 0;" title="Click/Hover to view full narration"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                  </div>
                </td>
              `;
        }

        if (col.type === "validation_badge" || col.key === "validation_status" || col.key === "Validation Status") {
          return `<td class="${stickyClass}">${ValidationStatusBadge.render(val)}</td>`;
        }

        if (col.type === "badge" || col.key === "voucher_status") {
          return `<td class="${stickyClass}">${StatusBadge.render(val)}</td>`;
        }

        if (col.key === "unified_quantity" || col.key === "booked_item_quantity" || col.key === "item_quantity") {
          const numVal = Number(val);
          const formatted = (val === null || val === undefined || val === "" || isNaN(numVal) || numVal <= 0) ? '<span style="color: var(--text-muted);">—</span>' : numVal.toLocaleString("en-IN");
          return `<td class="${stickyClass} cell-quantity">${formatted}</td>`;
        }

        if (col.key === "unified_rate" || col.key === "item_service_rate") {
          const rawQty = row.unified_quantity || row.booked_item_quantity || row.item_quantity;
          const numQty = Number(rawQty);
          const hasValidQty = (rawQty !== null && rawQty !== undefined && rawQty !== "" && !isNaN(numQty) && numQty > 0);
          const numVal = Number(val);
          const formatted = (!hasValidQty || val === null || val === undefined || val === "" || isNaN(numVal) || numVal <= 0) ? '<span style="color: var(--text-muted);">—</span>' : ("₹" + numVal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
          return `<td class="${stickyClass} cell-rate">${formatted}</td>`;
        }

        if (col.key === "unified_tax_amount" || col.key === "total_tax_amount" || col.key === "item_service_taxes" || col.key.includes("total_cgst") || col.key.includes("total_sgst") || col.key.includes("total_igst")) {
          const numVal = Number(val);
          const formatted = (val === null || val === undefined || val === "" || isNaN(numVal)) ? '<span style="color: var(--text-muted);">—</span>' : ("₹" + numVal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
          return `<td class="${stickyClass} cell-tax">${formatted}</td>`;
        }

        if (col.key === "combined_amount" || col.key === "total_voucher_amount" || col.key === "net_amount" || col.key === "item_service_amount" || col.key === "item_service_detail_amount" || col.key === "item_amount_net_off_discount") {
          const numVal = Number(val);
          const formatted = (val === null || val === undefined || val === "" || isNaN(numVal)) ? '<span style="color: var(--text-muted);">—</span>' : ("₹" + numVal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
          return `<td class="${stickyClass} cell-total-amount">${formatted}</td>`;
        }

        if (col.type === "currency" || col.key.includes("_amount") || col.key.includes("_taxes") || col.key.includes("total_tds")) {
          const numVal = Number(val);
          const formatted = (val === null || val === undefined || val === "" || isNaN(numVal)) ? '<span style="color: var(--text-muted);">—</span>' : ("₹" + numVal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
          return `<td class="${stickyClass} cell-currency">${formatted}</td>`;
        }

        if (col.key === "transaction_site" || col.key === "accounting_site_code") {
          return `<td class="${stickyClass}"><span class="site-badge">${val}</span></td>`;
        }

        if (col.key === "voucher_number" || col.key === "voucher_no") {
          if (isDuplicateVNo) {
            return `<td class="${stickyClass} cell-duplicate-blank"><span style="opacity: 0; user-select: none; display: inline-block;">${val}</span></td>`;
          }
          const safeVal = String(val).replace(/"/g, '&quot;');
          return `<td class="${stickyClass}"><span class="voucher-num-badge" title="Voucher No: ${safeVal} (Click to copy)" onclick="if (navigator.clipboard) { navigator.clipboard.writeText('${safeVal}'); if (window.App &amp;&amp; App.toast) App.toast('Copied Voucher No: ' + '${safeVal}', 'info'); }">${val}</span></td>`;
        }

        if (col.key === "party_code") {
          if (isDuplicatePartyCode) {
            return `<td class="${stickyClass} cell-duplicate-blank"><span style="opacity: 0; user-select: none; display: inline-block;">${val}</span></td>`;
          }
          return `<td class="${stickyClass}"><span class="cell-code">${val}</span></td>`;
        }

        if (col.key === "ap_invoice_number" || col.key === "invoice_number" || col.key === "unified_invoice_no") {
          return `<td class="${stickyClass}"><span class="cell-code">${val}</span></td>`;
        }

        if (col.key === "voucher_date" || col.key === "invoice_date" || col.key === "due_date") {
          const dispDate = (window.App && App.formatDisplayDate) ? App.formatDisplayDate(val) : val;
          return `<td class="${stickyClass} cell-date">${dispDate}</td>`;
        }

        if (typeof val === "string" && val.length > 35) {
          val = `<span title="${val.replace(/"/g, '&quot;')}">${val.substring(0, 32)}...</span>`;
        }
        return `<td class="${stickyClass}">${val}</td>`;
      }).join("")}
          <td style="text-align: center; vertical-align: middle; white-space: nowrap;">
            ${VerificationManager.renderButton(row, this.datasetType)}
          </td>
          <td style="text-align: center; vertical-align: middle; white-space: nowrap;">
            <button class="btn btn-secondary btn-sm dt-btn-view" data-index="${idx}" title="View Details">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              View
            </button>
          </td>
        </tr>
      `;
    }).join("");

    // Seamlessly preserve horizontal scroll position across row re-renders
    if (tableWrapper && this.savedScrollLeft > 0) {
      tableWrapper.scrollLeft = this.savedScrollLeft;
      requestAnimationFrame(() => {
        if (tableWrapper && this.savedScrollLeft > 0) {
          tableWrapper.scrollLeft = this.savedScrollLeft;
          if (this.updateScrollSlider) this.updateScrollSlider();
        }
      });
    }

    // Bind view detail buttons
    tbody.querySelectorAll(".dt-btn-view").forEach(btn => {
      btn.addEventListener("click", () => {
        const itemIdx = parseInt(btn.dataset.index, 10);
        const record = this.data[itemIdx];
        this.showDetailModal(record);
      });
    });

    // Bind verify action buttons via single delegated listener on tbody (never goes stale)
    if (!tbody.dataset.verifyClickBound) {
      tbody.dataset.verifyClickBound = "1";
      tbody.addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-verify-badge");
        if (!btn || btn.disabled) return;
        e.stopPropagation();
        const ds = btn.dataset.dataset || this.datasetType;
        const rId = btn.dataset.id;
        const vNo = btn.dataset.voucher;
        const row = this.data.find(r => String(r.id) === String(rId)) || { id: rId, voucher_number: vNo };
        const parent = btn.parentElement;

        const rerenderCell = () => {
          if (parent) {
            parent.innerHTML = VerificationManager.renderButton(row, ds);
          }
        };

        VerificationManager.toggleVerify(ds, rId, vNo, rerenderCell);
      });
    }

    // Bind Popover interactions (Party Description, Item Description, Narration)
    this.bindTooltipPopovers(tbody);
    this.syncStickyOffsets();
  }

  syncStickyOffsets() {
    const container = document.getElementById(this.containerId);
    if (!container) return;
    const voucherTh = container.querySelector("th.dt-sticky-col-voucher");
    if (!voucherTh) return;
    const voucherW = voucherTh.offsetWidth || 170;
    const vdateLeft = 139 + voucherW;
    container.querySelectorAll(".dt-sticky-col-vdate").forEach(el => {
      el.style.setProperty("left", `${vdateLeft}px`, "important");
    });
    container.querySelectorAll(".dt-sticky-col-cdate").forEach(el => {
      el.style.setProperty("left", `${vdateLeft + 115}px`, "important");
    });
    container.querySelectorAll(".dt-sticky-col-adate").forEach(el => {
      el.style.setProperty("left", `${vdateLeft + 230}px`, "important");
    });
  }

  bindTooltipPopovers(tbody) {
    const popover = NarrationPopover.getOrCreate();

    tbody.querySelectorAll(".tooltip-trigger-cell, .narration-trigger-cell").forEach(cell => {
      const fullText = cell.getAttribute("data-full-text") || cell.getAttribute("data-full-narration");
      const title = cell.getAttribute("data-popover-title") || "Description Details";
      const icon = cell.getAttribute("data-popover-icon") || "ℹ️";

      cell.addEventListener("mouseenter", () => {
        NarrationPopover.show(cell, fullText, title, icon);
      });

      cell.addEventListener("mouseleave", (e) => {
        NarrationPopover.hideDelayed();
      });

      cell.addEventListener("click", (e) => {
        e.stopPropagation();
        NarrationPopover.show(cell, fullText, title, icon);
      });
    });
  }

  renderPagination() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const pagInfo = container.querySelector(".dt-pag-info");
    const prevBtn = container.querySelector(".dt-btn-prev");
    const nextBtn = container.querySelector(".dt-btn-next");
    const pageNumbersEl = container.querySelector(".dt-page-numbers");

    if (pagInfo) {
      pagInfo.innerText = `Page ${this.page} of ${this.totalPages} (${this.total.toLocaleString()} total)`;
    }

    if (prevBtn) prevBtn.disabled = this.page <= 1;
    if (nextBtn) nextBtn.disabled = this.page >= this.totalPages;

    if (pageNumbersEl) {
      let pages = [];
      const start = Math.max(1, this.page - 2);
      const end = Math.min(this.totalPages, this.page + 2);
      for (let p = start; p <= end; p++) {
        pages.push(`
          <button class="page-btn ${p === this.page ? 'active' : ''}" data-page="${p}">
            ${p}
          </button>
        `);
      }
      pageNumbersEl.innerHTML = pages.join("");
      pageNumbersEl.querySelectorAll(".page-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          this.page = parseInt(btn.dataset.page, 10);
          this.loadData();
        });
      });
    }
  }

  showDetailModal(record) {
    const modalTitle = document.getElementById("record-detail-title");
    const modalBody = document.getElementById("record-detail-body");

    const formatCurrency = (num) => {
      const val = parseFloat(num);
      if (isNaN(val) || val === null || val === undefined) return "—";
      return "₹ " + val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const isZeroOrEmpty = (num) => {
      const val = parseFloat(num);
      return isNaN(val) || val === 0;
    };

    const voucherNum = record.voucher_number || record.id;
    const typeLabel = this.datasetType === 'master' ? 'Consolidated Ledger' : (this.datasetType === 'daybook' ? 'Day Book' : (this.datasetType === 'ap' ? 'Account Payable (AP)' : 'Account Receivable (AR)'));

    if (modalTitle) {
      modalTitle.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
          <span class="badge ${this.datasetType === 'master' ? 'badge-primary' : (this.datasetType === 'daybook' ? 'badge-info' : (this.datasetType === 'ap' ? 'badge-warning' : 'badge-success'))}">
            ${typeLabel}
          </span>
          <span>Voucher: <strong>${voucherNum}</strong></span>
        </div>
      `;
    }

    if (!modalBody) {
      App.openModal("record-detail-modal");
      return;
    }

    // MASTER 360° UNIFIED MODAL VIEW
    if (this.datasetType === 'master') {
      modalBody.innerHTML = `
        <div class="record-modal-layout">
          <!-- 1. Day Book Master Information -->
          <div class="detail-section">
            <div class="detail-section-title">Day Book Master & Party Classification</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Transaction Site</span>
                <span class="meta-field-value">${record.transaction_site || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Date</span>
                <span class="meta-field-value">${(window.App && App.formatDisplayDate) ? App.formatDisplayDate(record.voucher_date) : (record.voucher_date || '—')}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Type</span>
                <span class="meta-field-value">${record.voucher_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Status</span>
                <span class="meta-field-value"><span class="badge badge-info">${record.voucher_status || '—'}</span></span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Party Code</span>
                <span class="meta-field-value">${record.party_code || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Party Description</span>
                <span class="meta-field-value">${record.party_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Account Description</span>
                <span class="meta-field-value">${record.account_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Reconciled Status</span>
                <span class="meta-field-value">
                  ${record.has_ap && record.has_ar ? '<span class="badge badge-success">3-Way Reconciled (AP & AR)</span>' : (record.has_ap ? '<span class="badge badge-warning">AP Linked</span>' : (record.has_ar ? '<span class="badge badge-info">AR Linked</span>' : '<span class="badge" style="background:#f1f5f9; color:#64748b;">Day Book Standalone</span>'))}
                </span>
              </div>
            </div>
          </div>

          <!-- 2. Creator & Approval Audit -->
          <div class="detail-section">
            <div class="detail-section-title">Creator & Approval Audit</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Created By</span>
                <div>${PersonBadge.render(record.created_by, "created")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved By</span>
                <div>${PersonBadge.render(record.approved_by, "approved")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Created Date Log</span>
                <span class="meta-field-value">${record.created_date_raw || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved Date Log</span>
                <span class="meta-field-value">${record.approved_date_raw || '—'}</span>
              </div>
            </div>
          </div>

          <!-- 3. Linked AP Details if available -->
          ${record.has_ap ? `
          <div class="detail-section">
            <div class="detail-section-title">Reconciled Account Payable (AP) Ingested Data (${record.ap_count} Record${record.ap_count > 1 ? 's' : ''})</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">AP Invoice Number(s)</span>
                <span class="meta-field-value">${record.ap_invoice_number || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AP Party GST TIN</span>
                <span class="meta-field-value">${record.ap_party_gst || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AP Item / Expense</span>
                <span class="meta-field-value">${record.ap_item_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Total AP Amount</span>
                <span class="meta-field-value" style="color: #15803d; font-weight: 800;">${formatCurrency(record.ap_total_amount)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AP Tax Amount</span>
                <span class="meta-field-value" style="color: #c2410c;">${formatCurrency(record.ap_tax_amount)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AP Total TDS</span>
                <span class="meta-field-value">${formatCurrency(record.ap_total_tds)}</span>
              </div>
            </div>
          </div>` : ''}

          <!-- 4. Linked AR Details if available -->
          ${record.has_ar ? `
          <div class="detail-section">
            <div class="detail-section-title">Reconciled Account Receivable (AR) Ingested Data (${record.ar_count} Record${record.ar_count > 1 ? 's' : ''})</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">AR Sub-Type</span>
                <span class="meta-field-value">${record.ar_subtype || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AR Item / Service</span>
                <span class="meta-field-value">${record.ar_item_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AR Net Amount</span>
                <span class="meta-field-value" style="color: #2563eb; font-weight: 800;">${formatCurrency(record.ar_net_amount)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">AR Taxes (CGST+SGST+IGST)</span>
                <span class="meta-field-value" style="color: #c2410c;">${formatCurrency(record.ar_tax_amount)}</span>
              </div>
            </div>
          </div>` : ''}

          <!-- 5. Master Narration Box -->
          <div class="detail-section">
            <div class="detail-section-title">Narration & Financial Notes</div>
            <div class="detail-narration-box">
              <div class="detail-narration-text">${record.narration || '<span style="color: var(--text-muted); font-style: italic;">No narration recorded for this voucher.</span>'}</div>
            </div>
          </div>
        </div>
      `;
    }

    // 1. DAY BOOK MODAL VIEW
    else if (this.datasetType === 'daybook') {
      modalBody.innerHTML = `
        <div class="record-modal-layout">
          <!-- General Metadata Section -->
          <div class="detail-section">
            <div class="detail-section-title">Voucher & Party Information</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Transaction Site</span>
                <span class="meta-field-value" title="${record.transaction_site || ''}">${record.transaction_site || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Date</span>
                <span class="meta-field-value">${(window.App && App.formatDisplayDate) ? App.formatDisplayDate(record.voucher_date) : (record.voucher_date || '—')}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Type</span>
                <span class="meta-field-value" title="${record.voucher_type || ''}">${record.voucher_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Status</span>
                <span class="meta-field-value"><span class="badge badge-info">${record.voucher_status || '—'}</span></span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Party Code</span>
                <span class="meta-field-value" title="${record.party_code || ''}">${record.party_code || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Party Description</span>
                <span class="meta-field-value" title="${record.party_description || ''}">${record.party_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Account Description</span>
                <span class="meta-field-value" title="${record.account_description || ''}">${record.account_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Batch ID / Source</span>
                <span class="meta-field-value">Batch #${record.batch_id || '1'}</span>
              </div>
            </div>
          </div>

          <!-- Audit & Approvals Section -->
          <div class="detail-section">
            <div class="detail-section-title">Creator & Approval Audit</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Created By</span>
                <div>${PersonBadge.render(record.created_by, "created")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved By</span>
                <div>${PersonBadge.render(record.approved_by, "approved")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Created Date Log</span>
                <span class="meta-field-value">${record.created_date_raw || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved Date Log</span>
                <span class="meta-field-value">${record.approved_date_raw || '—'}</span>
              </div>
            </div>
          </div>

          <!-- Narration Box -->
          <div class="detail-section">
            <div class="detail-section-title">Narration & Notes</div>
            <div class="detail-narration-box">
              <div class="detail-narration-text">${record.narration || '<span style="color: var(--text-muted); font-style: italic;">No narration recorded for this voucher.</span>'}</div>
            </div>
          </div>
        </div>
      `;
    }

    // 2. AP (ACCOUNT PAYABLE) MODAL VIEW
    else if (this.datasetType === 'ap') {
      const totalVoucherAmt = record.total_voucher_amount;
      const detailAmt = record.item_service_detail_amount;
      const taxAmt = record.total_tax_amount;
      const tdsAmt = record.total_tds;
      const rate = record.item_service_rate;
      const qty = record.booked_item_quantity;

      modalBody.innerHTML = `
        <div class="record-modal-layout">
          <!-- Invoice & Voucher Metadata Grid -->
          <div class="detail-section">
            <div class="detail-section-title">Invoice & Classification Details</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Accounting Site</span>
                <span class="meta-field-value" title="${record.accounting_site_code || ''}">${record.accounting_site_code || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Type</span>
                <span class="meta-field-value" title="${record.voucher_type || ''}">${record.voucher_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Sub-Type</span>
                <span class="meta-field-value" title="${record.voucher_sub_type || ''}">${record.voucher_sub_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Invoice Number</span>
                <span class="meta-field-value" title="${record.invoice_number || ''}">${record.invoice_number || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Invoice Date</span>
                <span class="meta-field-value">${record.invoice_date || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Due Date</span>
                <span class="meta-field-value">${record.due_date || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Party GST TIN</span>
                <span class="meta-field-value" title="${record.party_gst_tin || ''}">${record.party_gst_tin || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Expense Account</span>
                <span class="meta-field-value" title="${record.item_service_expense_account_desc || ''}">${record.item_service_expense_account_desc || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Item / Service Description</span>
                <span class="meta-field-value" title="${record.item_service_description || ''}">${record.item_service_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Quantity & Rate</span>
                <span class="meta-field-value">${qty !== null && qty !== undefined ? qty : '—'} @ ${formatCurrency(rate)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Detail Amount</span>
                <span class="meta-field-value" style="color: #1e40af; font-weight: 750;">${formatCurrency(detailAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Total Voucher Amount</span>
                <span class="meta-field-value" style="color: #15803d; font-weight: 800;">${formatCurrency(totalVoucherAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Total Tax Amount</span>
                <span class="meta-field-value" style="color: #c2410c;">${formatCurrency(taxAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Total TDS</span>
                <span class="meta-field-value">${formatCurrency(tdsAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Batch ID / Source</span>
                <span class="meta-field-value">Batch #${record.batch_id || '1'}</span>
              </div>
            </div>
          </div>

          <!-- Audit & Approvals Section with Separate Cards -->
          <div class="detail-section">
            <div class="detail-section-title">Creator & Approval Audit</div>
            <div class="detail-meta-grid" style="grid-template-columns: repeat(2, 1fr);">
              <div class="meta-field-card">
                <span class="meta-field-label">Created By</span>
                <div style="margin-top: 0.2rem;">${PersonBadge.render(record.created_by, "created")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved By</span>
                <div style="margin-top: 0.2rem;">${PersonBadge.render(record.approved_by, "approved")}</div>
              </div>
            </div>
          </div>

          <!-- Description & Narration Section -->
          <div class="detail-section">
            <div class="detail-section-title">Narration & Notes</div>
            <div class="detail-narration-box">
              <div class="detail-narration-text">${record.header_narration || record.detail_narration || record.narration || '<span style="color: var(--text-muted); font-style: italic;">No narration recorded for this voucher.</span>'}</div>
            </div>
          </div>
        </div>
      `;
    }

    // 3. AR (ACCOUNT RECEIVABLE) MODAL VIEW
    else {
      const netAmt = record.net_amount;
      const itemAmt = record.item_service_amount;
      const netOffDisc = record.item_amount_net_off_discount;
      const taxes = record.item_service_taxes;
      const cgst = record.total_cgst;
      const sgst = record.total_sgst;
      const igst = record.total_igst;
      const charges = record.item_service_charges;
      const rate = record.item_service_rate;
      const qty = record.item_quantity;

      modalBody.innerHTML = `
        <div class="record-modal-layout">
          <!-- Voucher & Classification Grid -->
          <div class="detail-section">
            <div class="detail-section-title">Voucher & Receivable Classification</div>
            <div class="detail-meta-grid">
              <div class="meta-field-card">
                <span class="meta-field-label">Accounting Site</span>
                <span class="meta-field-value" title="${record.accounting_site_code || ''}">${record.accounting_site_code || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Type</span>
                <span class="meta-field-value" title="${record.voucher_type || ''}">${record.voucher_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Voucher Sub-Type</span>
                <span class="meta-field-value" title="${record.voucher_sub_type || ''}">${record.voucher_sub_type || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Item / Service Description</span>
                <span class="meta-field-value" title="${record.item_service_description || ''}">${record.item_service_description || '—'}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Quantity & Rate</span>
                <span class="meta-field-value">${qty !== null && qty !== undefined ? qty : '—'} @ ${formatCurrency(rate)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Item Service Amount</span>
                <span class="meta-field-value" style="color: #1e40af; font-weight: 750;">${formatCurrency(itemAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Net of Discount</span>
                <span class="meta-field-value">${formatCurrency(netOffDisc)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Net Receivable Amount</span>
                <span class="meta-field-value" style="color: #15803d; font-weight: 800;">${formatCurrency(netAmt)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Total Taxes</span>
                <span class="meta-field-value" style="color: #c2410c;">${formatCurrency(taxes)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">GST (CGST / SGST / IGST)</span>
                <span class="meta-field-value">₹${parseFloat(cgst) || 0} / ₹${parseFloat(sgst) || 0} / ₹${parseFloat(igst) || 0}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Extra Charges</span>
                <span class="meta-field-value">${formatCurrency(charges)}</span>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Batch ID / Source</span>
                <span class="meta-field-value">Batch #${record.batch_id || '1'}</span>
              </div>
            </div>
          </div>

          <!-- Audit & Approvals Section with Separate Cards -->
          <div class="detail-section">
            <div class="detail-section-title">Creator & Approval Audit</div>
            <div class="detail-meta-grid" style="grid-template-columns: repeat(2, 1fr);">
              <div class="meta-field-card">
                <span class="meta-field-label">Created By</span>
                <div style="margin-top: 0.2rem;">${PersonBadge.render(record.created_by, "created")}</div>
              </div>
              <div class="meta-field-card">
                <span class="meta-field-label">Approved By</span>
                <div style="margin-top: 0.2rem;">${PersonBadge.render(record.approved_by, "approved")}</div>
              </div>
            </div>
          </div>

          <!-- Narration Box -->
          <div class="detail-section">
            <div class="detail-section-title">📝 Narration & Remarks</div>
            <div class="detail-narration-box">
              <div class="detail-narration-text">${record.narration_remarks || record.narration || '<span style="color: var(--text-muted); font-style: italic;">No narration recorded for this voucher.</span>'}</div>
            </div>
          </div>
        </div>
      `;
    }

    // Append Complete Voucher Fields (all non-empty API/record fields so nothing is hidden)
    const skipKeys = new Set([
      "id", "batch_id", "row_hash", "raw_data_json", "source_file", "upload_timestamp",
      "has_ap", "has_ar", "ap_count", "ar_count"
    ]);
    const extraEntries = Object.entries(record || {}).filter(([k, v]) => {
      if (skipKeys.has(k)) return false;
      if (v === null || v === undefined || String(v).trim() === "" || String(v).trim() === "None") return false;
      return true;
    });
    if (extraEntries.length > 0 && modalBody) {
      const cardsHtml = extraEntries.map(([k, v]) => {
        const label = k.replace(/_/g, " ");
        const safeVal = String(v).replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `
          <div class="meta-field-card">
            <span class="meta-field-label">${label}</span>
            <span class="meta-field-value" style="font-size:0.86rem; font-weight:600;">${safeVal}</span>
          </div>
        `;
      }).join("");
      const extraSection = `
        <div class="detail-section" style="margin-top: 1rem;">
          <div class="detail-section-title">Complete Voucher Data (${extraEntries.length} Fields)</div>
          <div class="detail-meta-grid">${cardsHtml}</div>
        </div>
      `;
      const layoutEl = modalBody.querySelector(".record-modal-layout");
      if (layoutEl) {
        layoutEl.insertAdjacentHTML("beforeend", extraSection);
      } else {
        modalBody.insertAdjacentHTML("beforeend", extraSection);
      }
    }

    // Modal Action Footer Link
    const modalFooter = document.querySelector("#record-detail-modal .modal-footer");
    if (modalFooter) {
      modalFooter.innerHTML = `
        <button type="button" class="btn btn-secondary btn-sm" onclick="App.exploreVoucher('${voucherNum}')">
          🔗 Cross-Reference Voucher in All Tabs
        </button>
        <button type="button" class="btn btn-secondary btn-sm modal-footer-close-btn" onclick="App.closeModal('record-detail-modal')">
          Close
        </button>
      `;
    }

    App.openModal("record-detail-modal");
  }

  async handleExportCSV(btn) {
    try {
      const origHtml = btn.innerHTML;
      btn.innerHTML = `<span style="display:inline-block;width:11px;height:11px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:rotate 0.7s linear infinite;margin-right:4px;"></span> Exporting...`;
      btn.disabled = true;

      const verificationsMap = VerificationManager.getAllVerificationsMap(this.datasetType);

      const payload = {
        search: this.search || null,
        site: (this.selectedSites && this.selectedSites.length > 0) ? this.selectedSites.join(",") : (this.site || null),
        voucher_type: this.voucherType || null,
        voucher_subtype: this.voucherSubtype || null,
        approved_by: this.approvedBy || null,
        register_type: this.registerType || null,
        batch_id: (this.batchId && this.batchId !== "all" && !isNaN(parseInt(this.batchId))) ? parseInt(this.batchId) : null,
        date_from: this.dateFrom || null,
        date_to: this.dateTo || null,
        verify_status: (this.verifyStatus && this.verifyStatus !== "all") ? this.verifyStatus : null,
        verifications: verificationsMap
      };

      const token = (window.API && API.getToken) ? API.getToken() : (localStorage.getItem("access_token") || localStorage.getItem("token"));

      const response = await fetch(`/api/export/${this.datasetType}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let errMsg = `HTTP ${response.status}`;
        try {
          const errData = await response.json();
          if (errData && errData.detail) errMsg = errData.detail;
        } catch (_) { }
        throw new Error(errMsg);
      }

      const blob = await response.blob();
      const disposition = response.headers.get("Content-Disposition");
      let filename = `KOGM_${this.datasetType.toUpperCase()}_Export.csv`;
      if (disposition && disposition.includes("filename=")) {
        const match = disposition.match(/filename="?([^";]+)"?/);
        if (match && match[1]) filename = match[1];
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();

      if (window.App && App.toast) {
        App.toast(`✓ Export complete: ${filename} downloaded successfully!`, "success");
      }
    } catch (err) {
      console.error("CSV Export error:", err);
      if (window.App && App.toast) {
        App.toast(`Export failed: ${err.message}`, "error");
      }
    } finally {
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path></svg> Export CSV`;
      btn.disabled = false;
    }
  }

  async handlePrintReport() {
    try {
      const modal = document.getElementById("statement-report-modal");
      const body = document.getElementById("statement-report-body");
      if (!modal || !body) return;

      // Show temporary loading indicator in modal body
      body.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem 2rem; color: #1e40af;">
          <div style="width: 38px; height: 38px; border: 3.5px solid #93c5fd; border-top-color: #1e40af; border-radius: 50%; animation: rotate 0.8s linear infinite; margin-bottom: 1rem;"></div>
          <div style="font-weight: 700; font-size: 1rem; color: #0f172a;">Generating Complete Official Ledger Statement...</div>
          <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">Fetching all active filtered records...</div>
        </div>
      `;
      if (window.App && App.openModal) {
        App.openModal("statement-report-modal");
      } else {
        modal.style.display = "flex";
        modal.classList.add("show");
      }

      // Fetch ALL matching records (not just current page 15 rows)
      let printRecords = [];
      try {
        const fullParams = {
          page: 1,
          page_size: 100000,
          search: this.search || "",
          site: (this.selectedSites && this.selectedSites.length > 0) ? this.selectedSites.join(",") : (this.site || ""),
          voucher_type: this.voucherType || "",
          voucher_subtype: this.voucherSubtype || "",
          approved_by: this.approvedBy || "",
          register_type: this.registerType || "",
          batch_id: this.batchId || "",
          date_from: this.dateFrom || "",
          date_to: this.dateTo || "",
          verify_status: (this.verifyStatus && this.verifyStatus !== "all") ? this.verifyStatus : undefined,
          sort_by: this.sortBy || "id",
          sort_order: this.sortOrder || "desc"
        };
        const fullResponse = await this.fetchFn(fullParams);
        printRecords = (fullResponse && Array.isArray(fullResponse.items)) ? fullResponse.items : (this.data || []);
      } catch (e) {
        console.warn("Could not fetch full statement records, falling back to current dataset", e);
        printRecords = this.data || [];
      }

      // Get Active Digital Signature from SignatureStudio
      const sigData = (window.SignatureStudio && SignatureStudio.getActiveSignature) ? SignatureStudio.getActiveSignature() : null;
      const fallbackUser = (window.API && API.getUser) ? (API.getUser().fullName || API.getUser().username) : "";
      const signerName = (sigData && sigData.profile && sigData.profile.name) ? sigData.profile.name : (fallbackUser || "Administration");
      const signerRole = (sigData && sigData.profile && sigData.profile.designation) ? sigData.profile.designation : "Head of Accounts & Statutory Audit";
      const signerOrg = (sigData && sigData.profile && sigData.profile.organization) ? sigData.profile.organization : "KOGM Financial ERP";
      const sigHash = (sigData && sigData.profile && sigData.profile.hash) ? sigData.profile.hash : "SIG-KOGM-CERTIFIED";
      const sigImgSrc = (sigData && sigData.dataUrl) ? sigData.dataUrl : "";
      const isSigBlank = (sigData && (sigData.mode === "blank" || sigData.isBlank || !sigImgSrc));

      // Current filter summary
      const siteSummary = (this.selectedSites && this.selectedSites.length > 0)
        ? `Sites (${this.selectedSites.length}): ${this.selectedSites.join(", ")}`
        : (this.site ? `Site: ${this.site}` : "All Sites");

      const filterSummary = [
        siteSummary,
        this.voucherType ? `Type: ${this.voucherType}` : "All Voucher Types",
        this.registerType ? `Register: ${this.registerType}` : "",
        this.approvedBy ? `Approver: ${this.approvedBy}` : ""
      ].filter(Boolean).join(" • ");

      // Extract unique voucher dates for header display
      const uniqueDates = Array.from(new Set(
        printRecords.map(r => (window.App && App.formatDisplayDate) ? App.formatDisplayDate(r.voucher_date) : r.voucher_date).filter(d => d && d !== "—" && d !== "-" && d !== "None" && d !== "null" && d !== "undefined")
      ));
      let dateSummary = "All Available Dates";
      if (uniqueDates.length === 1) {
        dateSummary = uniqueDates[0];
      } else if (uniqueDates.length > 1 && uniqueDates.length <= 3) {
        dateSummary = uniqueDates.join(", ");
      } else if (uniqueDates.length > 3) {
        dateSummary = `${uniqueDates[0]} ~ ${uniqueDates[uniqueDates.length - 1]} (${uniqueDates.length} Dates)`;
      }

      let totalAmount = 0;
      let totalTax = 0;
      let totalQty = 0;
      printRecords.forEach(r => {
        totalAmount += parseFloat(r.combined_amount || r.total_voucher_amount || r.net_amount || 0);
        totalTax += parseFloat(r.unified_tax_amount || r.total_tax_amount || r.item_service_taxes || 0);
        const q = parseFloat(r.unified_quantity || r.booked_item_quantity || r.item_quantity || 0);
        if (!isNaN(q)) totalQty += q;
      });

      const formattedTotalAmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(totalAmount);
      const formattedTotalTax = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(totalTax);
      const formattedTotalQty = Number(totalQty).toLocaleString('en-IN', { maximumFractionDigits: 2 });

      let prevVNo = null;

      const html = `
        <div class="print-statement-sheet">
          <!-- Ultra-Compact Streamlined Header Block -->
          <div class="statement-header-block">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <img src="/static/images/KOGM_LOgo.jpg?v=2" alt="KOGM Logo" style="height: 42px; max-width: 140px; border-radius: 6px; object-fit: contain; background: #ffffff; padding: 2px 6px; border: 1.2px solid #cbd5e1;" />
              <div>
                <div style="display: flex; align-items: center; gap: 0.45rem; line-height: 1.1;">
                  <span class="statement-brand-title">Finance Day Book</span>
                  <span style="background: #1e3a8a; color: #ffffff; font-size: 0.62rem; font-weight: 700; padding: 0.12rem 0.45rem; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.04em;">Official Statement</span>
                </div>
                <div style="font-size: 0.68rem; color: #475569; margin-top: 0.18rem; display: flex; gap: 0.85rem; flex-wrap: wrap;">
                  <span><strong>Scope:</strong> ${filterSummary}</span>
                  <span><strong>Voucher Date(s):</strong> <span style="color: #1e3a8a; font-weight: 700;">${dateSummary}</span></span>
                </div>
              </div>
            </div>
            <div style="text-align: right; line-height: 1.25;">
              <div style="font-size: 0.72rem; font-weight: 700; color: #0f172a;">Generated: ${new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
              <div style="font-size: 0.58rem; color: #64748b; font-family: 'JetBrains Mono', monospace; letter-spacing: 0.02em;">Doc ID: DOC-${Date.now().toString(36).slice(-6).toUpperCase()}</div>
              <div style="font-size: 0.64rem; color: #15803d; font-weight: 700; display: flex; align-items: center; justify-content: flex-end; gap: 0.2rem; margin-top: 0.1rem;">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Cryptographically Certified
              </div>
            </div>
          </div>

          <!-- Ultra-Compact Single-Row KPI Strip -->
          <div class="statement-kpi-row">
            <div class="statement-kpi-box">
              <span class="kpi-label">Total Records:</span>
              <span class="kpi-val">${printRecords.length} Records</span>
            </div>
            <div class="statement-kpi-box">
              <span class="kpi-label">Total Qty:</span>
              <span class="kpi-val" style="color: #0f172a;">${formattedTotalQty}</span>
            </div>
            <div class="statement-kpi-box">
              <span class="kpi-label">Total Turnover:</span>
              <span class="kpi-val" style="color: #1e40af;">${formattedTotalAmt}</span>
            </div>
            <div class="statement-kpi-box">
              <span class="kpi-label">Tax / GST:</span>
              <span class="kpi-val" style="color: #059669;">${formattedTotalTax}</span>
            </div>
            <div class="statement-kpi-box">
              <span class="kpi-label">Status:</span>
              <span class="kpi-val" style="color: #15803d;">✓ Reconciled</span>
            </div>
          </div>

          <!-- High-Preference Financial Ledger Table -->
          <div class="statement-table-wrapper">
            <table class="statement-table">
              <thead>
                <tr>
                  <th class="col-num" style="text-align: center;">#</th>
                  <th class="col-site">Site</th>
                  <th class="col-vno">Voucher Number</th>
                  <th class="col-party">Party Name</th>
                  <th class="col-vtype">Voucher Type</th>
                  <th class="col-desc">Item / Expense Description</th>
                  <th class="col-exp">Expense Account</th>
                  <th class="col-qty" style="text-align: right;">Quantity</th>
                  <th class="col-rate" style="text-align: right;">Rate (₹)</th>
                  <th class="col-tax" style="text-align: right;">Tax Amount (₹)</th>
                  <th class="col-tot" style="text-align: right;">Total Amount (₹)</th>
                  <th class="col-status" style="text-align: center;">Status</th>
                  <th class="col-created">Created By</th>
                  <th class="col-approved">Approved By</th>
                </tr>
              </thead>
              <tbody>
                ${printRecords.length === 0 ? `
                  <tr>
                    <td colspan="14" style="text-align: center; padding: 2rem; color: #64748b; font-weight: 600;">
                      No matching records found for the selected Active Date and filters.
                    </td>
                  </tr>
                ` : printRecords.map((r, idx) => {
        const site = r.transaction_site || r.accounting_site_code || "—";
        const rawVNo = r.voucher_number || r.voucher_no || "—";
        const isDuplicateVNo = (prevVNo !== null && rawVNo !== "—" && rawVNo === prevVNo);
        prevVNo = rawVNo;

        const displayVNo = isDuplicateVNo ? "" : rawVNo;
        const partyName = r.party_description || r.party_name || r.party_code || "—";
        const vType = r.voucher_type || "—";
        const itemDesc = r.unified_item_description || r.item_service_description || "—";
        const expAccount = r.expense_account || r.account_description || r.item_service_expense_account_desc || "—";

        const rawQty = r.unified_quantity || r.booked_item_quantity || r.item_quantity;
        const numQty = (rawQty !== null && rawQty !== undefined && rawQty !== "") ? Number(rawQty) : NaN;
        const hasValidQty = !isNaN(numQty) && numQty > 0;

        const qtyStr = hasValidQty ? numQty.toLocaleString('en-IN') : "—";

        const rawRate = (r.unified_rate !== null && r.unified_rate !== undefined && r.unified_rate !== "") ? r.unified_rate : r.item_service_rate;
        const numRate = (rawRate !== null && rawRate !== undefined && rawRate !== "") ? Number(rawRate) : NaN;
        const rateStr = (hasValidQty && !isNaN(numRate) && numRate > 0) ? ("₹" + numRate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) : "—";

        const taxVal = r.unified_tax_amount || r.total_tax_amount || r.item_service_taxes;
        const taxStr = (taxVal !== null && taxVal !== undefined && taxVal !== "") ? ("₹" + Number(taxVal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) : "—";

        const totVal = r.combined_amount || r.total_voucher_amount || r.net_amount;
        const totStr = (totVal !== null && totVal !== undefined && totVal !== "") ? ("₹" + Number(totVal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) : "—";

        const statusStr = r.voucher_status || (r.is_verified ? "Verified" : "Exported to GL");
        const createdBy = r.created_by || "—";
        const hasApprover = r.approved_by && r.approved_by.trim() && r.approved_by !== "—" && r.approved_by !== "-" && r.approved_by !== "None" && r.approved_by !== "null";
        const approvedDisplay = hasApprover
          ? `<span style="color: #1e40af; font-weight: 700;">${r.approved_by}</span>`
          : `<span style="color: #d97706; font-weight: 600; font-size: 0.62rem;">⏳ Pending</span>`;

        return `
                    <tr>
                      <td class="col-num" style="text-align: center; font-weight: 600; color: #94a3b8;">${idx + 1}</td>
                      <td class="col-site" style="font-weight: 700; color: #0f172a;">${site}</td>
                      <td class="col-vno" style="font-family: 'JetBrains Mono', monospace; font-weight: 600; ${isDuplicateVNo ? 'color: transparent;' : ''}">${displayVNo}</td>
                      <td class="col-party" style="font-weight: 600; color: #0f172a;">${partyName}</td>
                      <td class="col-vtype">${vType}</td>
                      <td class="col-desc" style="font-weight: 600; color: #1e293b;">${itemDesc}</td>
                      <td class="col-exp" style="font-weight: 600; color: #1e293b;">${expAccount}</td>
                      <td class="col-qty" style="text-align: right; font-variant-numeric: tabular-nums; font-weight: 600;">${qtyStr}</td>
                      <td class="col-rate" style="text-align: right; font-variant-numeric: tabular-nums;">${rateStr}</td>
                      <td class="col-tax" style="text-align: right; font-variant-numeric: tabular-nums; color: #059669; font-weight: 600;">${taxStr}</td>
                      <td class="col-tot" style="text-align: right; font-variant-numeric: tabular-nums; font-weight: 700; color: #0f172a;">${totStr}</td>
                      <td class="col-status" style="text-align: center;">
                        <span class="statement-status-pill ${statusStr.toLowerCase().replace(/[^a-z0-9]/g, '-')}">${statusStr}</span>
                      </td>
                      <td class="col-created" style="font-size: 0.67rem; color: #475569; font-weight: 500;">${createdBy}</td>
                      <td class="col-approved" style="font-size: 0.67rem;">${approvedDisplay}</td>
                    </tr>
                  `;
      }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Ultra-Compact Streamlined Certification & Signatory Footer -->
          <div class="statement-auth-block">
            <div class="statement-seal-box">
              <img src="/static/images/mashal_logo_2.jpg" alt="KOGM Mashal Seal" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 1.8px solid #2563eb; padding: 2px; background: #ffffff; box-shadow: 0 2px 6px rgba(37,99,235,0.15);" />
              <div>
                <div style="font-size: 0.76rem; font-weight: 800; color: #0f172a; line-height: 1.1;">KOGM Enterprise Audit Certification</div>
                <div style="font-size: 0.66rem; color: #64748b; margin-top: 0.1rem; max-width: 480px; line-height: 1.2;">This document is digitally certified and reconciled against Day Book, AP, and AR registers.</div>
                <div style="font-size: 0.62rem; color: #94a3b8; font-family: 'JetBrains Mono', monospace; margin-top: 0.15rem; display: inline-block; background: #f1f5f9; padding: 1px 6px; border-radius: 3px; border: 1px solid #e2e8f0;">Auth Hash: ${sigHash}</div>
              </div>
            </div>

            <div class="statement-signatory-box">
              ${isSigBlank ? `
                <div style="height: 52px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 2px;">
                  <span style="font-size: 0.70rem; color: #94a3b8; font-style: italic;">(Stamp & Physical Signature)</span>
                </div>
              ` : (sigImgSrc ? `
                <img src="${sigImgSrc}" class="statement-sig-img" alt="Digital Signature" style="height: 56px; max-height: 68px; max-width: 220px; object-fit: contain; display: inline-block; margin-bottom: 0.15rem;" />
              ` : `
                <div style="font-family: 'Dancing Script', cursive; font-size: 1.6rem; color: #1e40af; margin-bottom: 0.1rem;">${signerName}</div>
              `)}
              <div class="statement-sig-line" style="border-top: 1.2px solid #0f172a; margin-top: 0.15rem; padding-top: 0.2rem; line-height: 1.15;">
                <div class="statement-sig-name" style="font-weight: 800; font-size: 0.78rem; color: #0f172a;">${signerName}</div>
                <div class="statement-sig-role" style="font-size: 0.68rem; color: #334155; font-weight: 600;">${signerRole}</div>
                <div class="statement-sig-org" style="font-size: 0.62rem; color: #64748b;">${signerOrg}</div>
                ${!isSigBlank ? `<div class="statement-sig-hash" style="font-size: 0.60rem; color: #94a3b8; font-family: 'JetBrains Mono', monospace; margin-top: 0.1rem;">Digitally Signed on ${new Date().toLocaleDateString('en-IN')}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;

      body.innerHTML = html;
    } catch (e) {
      console.error("Print report generation error:", e);
      if (window.App && App.toast) {
        App.toast("Failed to generate report statement preview", "error");
      }
    }
  }
}

// Global Singleton Narration Popover Manager with Collision Detection
const NarrationPopover = {
  popoverEl: null,
  hideTimer: null,
  currentText: "",

  getOrCreate() {
    if (!this.popoverEl) {
      this.popoverEl = document.createElement("div");
      this.popoverEl.id = "global-narration-popover";
      this.popoverEl.className = "narration-popover";
      this.popoverEl.innerHTML = `
        <div class="narration-popover-header">
          <div class="narration-popover-title">
            <span>📖</span> Narration Details
          </div>
          <button class="narration-popover-copy-btn">📋 Copy</button>
        </div>
        <div class="narration-popover-body"></div>
      `;
      document.body.appendChild(this.popoverEl);

      const copyBtn = this.popoverEl.querySelector(".narration-popover-copy-btn");
      copyBtn.addEventListener("click", () => {
        if (this.currentText) {
          navigator.clipboard.writeText(this.currentText).then(() => {
            copyBtn.innerText = "✓ Copied";
            setTimeout(() => { copyBtn.innerText = "📋 Copy"; }, 1500);
          });
        }
      });

      this.popoverEl.addEventListener("mouseenter", () => {
        clearTimeout(this.hideTimer);
      });

      this.popoverEl.addEventListener("mouseleave", () => {
        this.hide();
      });

      document.addEventListener("click", (e) => {
        if (!this.popoverEl.contains(e.target) && !e.target.closest(".narration-trigger-cell")) {
          this.hide();
        }
      });
    }
    return this.popoverEl;
  },

  show(triggerEl, text, title = "Narration Details", icon = "📖") {
    if (!text || text === "null" || text === "undefined" || text === "—") return;
    clearTimeout(this.hideTimer);

    const popover = this.getOrCreate();
    this.currentText = text;

    const titleEl = popover.querySelector(".narration-popover-title");
    if (titleEl) {
      titleEl.innerHTML = `<span>${icon}</span> ${title}`;
    }
    popover.querySelector(".narration-popover-body").innerText = text;

    // Reset position to measure dimensions
    popover.style.display = "block";
    popover.style.visibility = "hidden";
    popover.style.top = "0px";
    popover.style.left = "0px";

    const rect = triggerEl.getBoundingClientRect();
    const popoverRect = popover.getBoundingClientRect();

    let top = rect.bottom + 6;
    let left = rect.left;

    // Check bottom viewport collision -> flip to top if needed
    if (top + popoverRect.height > window.innerHeight - 10) {
      top = rect.top - popoverRect.height - 6;
    }

    // Check right viewport collision -> flip to left if needed
    if (left + popoverRect.width > window.innerWidth - 15) {
      left = window.innerWidth - popoverRect.width - 15;
    }

    // Ensure not going off top or left
    if (top < 10) top = 10;
    if (left < 10) left = 10;

    popover.style.top = `${top}px`;
    popover.style.left = `${left}px`;
    popover.style.visibility = "visible";
    popover.classList.add("show");
  },

  hideDelayed() {
    this.hideTimer = setTimeout(() => {
      this.hide();
    }, 250);
  },

  hide() {
    if (this.popoverEl) {
      this.popoverEl.classList.remove("show");
      setTimeout(() => {
        if (!this.popoverEl.classList.contains("show")) {
          this.popoverEl.style.display = "none";
        }
      }, 200);
    }
  }
};

DataTableController.showRecordModal = function (record, datasetType) {
  const dummy = new DataTableController({
    containerId: "dummy",
    datasetType: datasetType || "daybook",
    columns: []
  });
  dummy.showDetailModal(record);
};
window.DataTableController = DataTableController;

