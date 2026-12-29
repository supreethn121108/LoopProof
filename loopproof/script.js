/* ==========================================================================
   LoopProof Interactive Marketplace Script
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    listings: "loopproof_listings_v1",
    requests: "loopproof_requests_v1",
  };

  const DEFAULT_LISTINGS = [
    {
      id: "lp-1",
      name: "Greenfield Meadows RWA",
      area: "Koramangala",
      volume: 28000,
      price: 45,
      grade: "Tertiary (UF) Treated",
      ph: 7.1,
      useCases: ["Construction", "Landscaping", "Industrial"],
      contactPerson: "Suresh Nair",
      contactPhone: "+91 98450 22104",
      verified: true,
    },
    {
      id: "lp-2",
      name: "Silver Oak Residency",
      area: "Whitefield",
      volume: 22000,
      price: 40,
      grade: "Secondary Treated",
      ph: 7.3,
      useCases: ["Construction", "Landscaping"],
      contactPerson: "Ananya Rao",
      contactPhone: "+91 99001 44562",
      verified: true,
    },
    {
      id: "lp-3",
      name: "Bluebell Heights Apartments",
      area: "HSR Layout",
      volume: 18000,
      price: 50,
      grade: "MBR High-Purity",
      ph: 7.0,
      useCases: ["Industrial", "Landscaping"],
      contactPerson: "Vikram Kulkarni",
      contactPhone: "+91 97412 88321",
      verified: true,
    },
    {
      id: "lp-4",
      name: "Lakeview Park Enclave",
      area: "Bellandur",
      volume: 30000,
      price: 38,
      grade: "Secondary Treated",
      ph: 7.4,
      useCases: ["Construction"],
      contactPerson: "Meera Krishnan",
      contactPhone: "+91 98860 33190",
      verified: true,
    },
    {
      id: "lp-5",
      name: "Canopy Grove Towers",
      area: "Indiranagar",
      volume: 12000,
      price: 48,
      grade: "Tertiary (UF) Treated",
      ph: 7.2,
      useCases: ["Landscaping", "Construction"],
      contactPerson: "Karthik Iyer",
      contactPhone: "+91 96115 70244",
      verified: true,
    },
    {
      id: "lp-6",
      name: "Verbena Eco Homes",
      area: "Electronic City",
      volume: 8000,
      price: 42,
      grade: "Secondary Treated",
      ph: 7.5,
      useCases: ["Industrial", "Construction"],
      contactPerson: "Deepa Menon",
      contactPhone: "+91 98440 61905",
      verified: true,
    },
  ];

  const WORKFLOW_STEPS = {
    apartments: [
      {
        num: "01",
        tone: "blue",
        title: "Verify STP Quality",
        body: "Upload your latest pH, BOD, and TSS lab report so buyers can confirm the treated water meets non-potable standards.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
      },
      {
        num: "02",
        tone: "green",
        title: "List Surplus Volume",
        body: "Post daily available litres, pickup location, tanker access, and your preferred price per 1,000 litres in under a minute.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
      },
      {
        num: "03",
        tone: "blue",
        title: "Match & Dispatch",
        body: "Nearby construction, industry, and landscaping buyers book tankers directly from your listing with scheduled pickup slots.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
      },
      {
        num: "04",
        tone: "green",
        title: "Earn & Get LoopProof",
        body: "Receive fast payouts and downloadable reuse certificates that prove freshwater saved for society compliance and ESG reports.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      },
    ],
    buyers: [
      {
        num: "01",
        tone: "blue",
        title: "Filter By Use Case",
        body: "Search nearby apartments by treatment grade, daily volume, and suitability for curing, cooling, or landscaping.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
      },
      {
        num: "02",
        tone: "green",
        title: "Check Lab Proof",
        body: "Review verified pH and treatment tier metrics upfront so your site engineers always receive consistent water quality.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/></svg>`,
      },
      {
        num: "03",
        tone: "blue",
        title: "Book Tanker Pickup",
        body: "Submit the exact litres and preferred pickup date in seconds — transparent pricing per 1,000 L with zero hidden fees.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
      },
      {
        num: "04",
        tone: "green",
        title: "Track Green Savings",
        body: "Cut water bills by up to 38% and log verified freshwater offset numbers for green-building and sustainability audits.",
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>`,
      },
    ],
  };

  // Safe localStorage helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(n) {
    return Number(n).toLocaleString("en-IN");
  }

  // App state
  let listings = loadJSON(STORAGE_KEYS.listings, DEFAULT_LISTINGS);
  let requests = loadJSON(STORAGE_KEYS.requests, []);
  let activeFilter = "all";
  let searchQuery = "";
  let newlyAddedId = null;

  // DOM references
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const heroImage = document.getElementById("heroImage");
  const floatingVolume = document.getElementById("floatingVolume");
  const statApartmentCount = document.getElementById("statApartmentCount");

  const roleTabs = document.querySelectorAll(".role-tab");
  const stepsGrid = document.getElementById("stepsGrid");

  const searchInput = document.getElementById("searchInput");
  const filterChips = document.querySelectorAll(".chip");
  const listingsGrid = document.getElementById("listingsGrid");
  const resultsSummary = document.getElementById("resultsSummary");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  const viewRequestsBtn = document.getElementById("viewRequestsBtn");
  const requestCountBadge = document.getElementById("requestCountBadge");
  const requestsHistoryList = document.getElementById("requestsHistoryList");

  const listModal = document.getElementById("listModal");
  const requestModal = document.getElementById("requestModal");
  const requestsHistoryModal = document.getElementById("requestsHistoryModal");

  const listWaterForm = document.getElementById("listWaterForm");
  const listFormError = document.getElementById("listFormError");

  const requestWaterForm = document.getElementById("requestWaterForm");
  const requestFormError = document.getElementById("requestFormError");
  const selectedListingSummary = document.getElementById("selectedListingSummary");
  const requestListingId = document.getElementById("requestListingId");
  const buyerVolume = document.getElementById("buyerVolume");
  const pickupDate = document.getElementById("pickupDate");
  const estimatedCost = document.getElementById("estimatedCost");

  const volumeSlider = document.getElementById("volumeSlider");
  const volumeOutput = document.getElementById("volumeOutput");
  const calcFreshwater = document.getElementById("calcFreshwater");
  const calcPools = document.getElementById("calcPools");
  const calcRevenue = document.getElementById("calcRevenue");
  const calcSavings = document.getElementById("calcSavings");
  const calcTrucks = document.getElementById("calcTrucks");

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterFeedback = document.getElementById("newsletterFeedback");
  const toastRegion = document.getElementById("toastRegion");

  // Hero image fallback safeguard
  if (heroImage) {
    heroImage.addEventListener("error", () => {
      heroImage.classList.add("is-broken");
    });
  }

  // Toast helper
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>${escapeHTML(message)}</span>`;
    toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  // Header scroll shadow
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile navigation toggle
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open", !expanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });

  // Modal helpers
  function openModal(modal) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = modal.querySelector("input, select, button.modal-close");
    if (firstInput) firstInput.focus();
  }

  function closeAllModals() {
    [listModal, requestModal, requestsHistoryModal].forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [listModal, requestModal, requestsHistoryModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Primary CTA buttons: List Your Water / Find Water
  document.querySelectorAll("[data-open-list]").forEach((btn) => {
    btn.addEventListener("click", () => {
      listFormError.textContent = "";
      openModal(listModal);
    });
  });

  document.querySelectorAll("[data-open-find]").forEach((btn) => {
    btn.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
      const section = document.getElementById("marketplace");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => searchInput.focus({ preventScroll: true }), 500);
      }
    });
  });

  // Workflow role tabs
  function renderSteps(role) {
    const items = WORKFLOW_STEPS[role] || WORKFLOW_STEPS.apartments;
    stepsGrid.innerHTML = items
      .map(
        (step) => `
      <article class="step-card">
        <div class="step-number">${step.num}</div>
        <div class="step-icon ${step.tone}">${step.icon}</div>
        <h3>${escapeHTML(step.title)}</h3>
        <p>${escapeHTML(step.body)}</p>
      </article>`
      )
      .join("");
  }

  roleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      roleTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      renderSteps(tab.dataset.role);
    });
  });

  // Stats updater
  function updateHeroMetrics() {
    const totalVolume = listings.reduce((sum, item) => sum + Number(item.volume || 0), 0);
    if (floatingVolume) {
      floatingVolume.textContent = `${formatNumber(totalVolume)} L ready today`;
    }
    if (statApartmentCount) {
      statApartmentCount.textContent = String(listings.length);
    }
  }

  function updateRequestsBadge() {
    const count = requests.length;
    requestCountBadge.textContent = String(count);
    viewRequestsBtn.hidden = count === 0;
  }

  // Marketplace rendering
  function renderListings() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = listings.filter((item) => {
      const matchesFilter = activeFilter === "all" || item.useCases.includes(activeFilter);
      const haystack = `${item.name} ${item.area} ${item.grade} ${item.useCases.join(" ")}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      return matchesFilter && matchesQuery;
    });

    resultsSummary.textContent = `Showing ${filtered.length} verified ${filtered.length === 1 ? "listing" : "listings"}`;

    if (filtered.length === 0) {
      listingsGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    listingsGrid.innerHTML = filtered
      .map((item) => {
        const tags = item.useCases.map((u) => `<span class="tag">${escapeHTML(u)}</span>`).join("");
        const isNew = item.id === newlyAddedId ? " is-new" : "";
        return `
        <article class="listing-card${isNew}">
          <div class="listing-top">
            <div>
              <h3>${escapeHTML(item.name)}</h3>
              <span class="listing-area">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                ${escapeHTML(item.area)}
              </span>
            </div>
            <span class="grade-badge">${escapeHTML(item.grade)}</span>
          </div>

          <div class="listing-specs">
            <div>
              <span class="spec-label">Daily Surplus</span>
              <span class="spec-value">${formatNumber(item.volume)} L</span>
            </div>
            <div>
              <span class="spec-label">Latest pH</span>
              <span class="spec-value">${escapeHTML(item.ph)} pH</span>
            </div>
          </div>

          <div class="listing-tags">${tags}</div>

          <div class="listing-footer">
            <div class="listing-price">
              <strong>₹${escapeHTML(item.price)}</strong>
              <span>/ 1,000 L</span>
            </div>
            <button type="button" class="btn btn-green btn-sm" data-request-id="${escapeHTML(item.id)}">
              Request Water
            </button>
          </div>
        </article>`;
      })
      .join("");

    listingsGrid.querySelectorAll("[data-request-id]").forEach((btn) => {
      btn.addEventListener("click", () => openRequestModal(btn.dataset.requestId));
    });
  }

  // Search and filter events
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderListings();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderListings();
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    activeFilter = "all";
    filterChips.forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
    renderListings();
  });

  // List Your Water form submission
  listWaterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    listFormError.textContent = "";

    const name = document.getElementById("aptName").value.trim();
    const area = document.getElementById("aptArea").value.trim();
    const volume = Number(document.getElementById("waterVolume").value);
    const price = Number(document.getElementById("waterPrice").value);
    const grade = document.getElementById("waterGrade").value;
    const ph = Number(document.getElementById("waterPh").value);
    const contactPerson = document.getElementById("contactPerson").value.trim();
    const contactPhone = document.getElementById("contactPhone").value.trim();
    const useCases = Array.from(listWaterForm.querySelectorAll('input[name="useCase"]:checked')).map((i) => i.value);

    if (!name || !area || !contactPerson || !contactPhone) {
      listFormError.textContent = "Please fill in all required apartment and contact details.";
      return;
    }
    if (!Number.isFinite(volume) || volume < 1000) {
      listFormError.textContent = "Daily surplus volume should be at least 1,000 litres.";
      return;
    }
    if (!Number.isFinite(price) || price < 10 || price > 200) {
      listFormError.textContent = "Please enter a fair price between ₹10 and ₹200 per 1,000 L.";
      return;
    }
    if (!Number.isFinite(ph) || ph < 6 || ph > 9) {
      listFormError.textContent = "pH reading must be between 6.0 and 9.0 for treated water reuse.";
      return;
    }
    if (useCases.length === 0) {
      listFormError.textContent = "Select at least one ideal buyer use case.";
      return;
    }

    const newListing = {
      id: `lp-${Date.now()}`,
      name,
      area,
      volume,
      price,
      grade,
      ph: Number(ph.toFixed(1)),
      useCases,
      contactPerson,
      contactPhone,
      verified: true,
    };

    listings = [newListing, ...listings];
    newlyAddedId = newListing.id;
    saveJSON(STORAGE_KEYS.listings, listings);

    // Reset filters so the user immediately sees their new listing
    activeFilter = "all";
    searchQuery = "";
    searchInput.value = "";
    filterChips.forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));

    updateHeroMetrics();
    renderListings();
    listWaterForm.reset();
    document.getElementById("waterPrice").value = "45";
    document.getElementById("waterPh").value = "7.2";
    closeAllModals();
    showToast(`${name} is now live on the LoopProof marketplace!`);

    document.getElementById("marketplace").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Request Water Modal
  let activeListing = null;

  function updateEstimatedCost() {
    if (!activeListing) return;
    const vol = Math.max(0, Number(buyerVolume.value) || 0);
    const total = Math.round((vol / 1000) * activeListing.price);
    estimatedCost.textContent = `₹${formatNumber(total)}`;
  }

  function openRequestModal(id) {
    const listing = listings.find((item) => item.id === id);
    if (!listing) return;
    activeListing = listing;
    requestFormError.textContent = "";
    requestListingId.value = listing.id;

    // Default pickup date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    pickupDate.min = new Date().toISOString().split("T")[0];
    pickupDate.value = tomorrow.toISOString().split("T")[0];

    buyerVolume.value = String(Math.min(10000, listing.volume));
    buyerVolume.max = String(listing.volume);

    selectedListingSummary.innerHTML = `
      <strong>${escapeHTML(listing.name)}</strong>
      <span>${escapeHTML(listing.area)} · ${formatNumber(listing.volume)} L/day available · ₹${escapeHTML(listing.price)} / 1,000 L · ${escapeHTML(listing.grade)}</span>
    `;

    updateEstimatedCost();
    openModal(requestModal);
  }

  buyerVolume.addEventListener("input", updateEstimatedCost);

  requestWaterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    requestFormError.textContent = "";
    if (!activeListing) return;

    const company = document.getElementById("buyerCompany").value.trim();
    const vol = Number(buyerVolume.value);
    const date = pickupDate.value;
    const useCase = document.getElementById("buyerUseCase").value;
    const contact = document.getElementById("buyerContact").value.trim();

    if (!company || !date || !contact) {
      requestFormError.textContent = "Please fill in your organization, pickup date, and contact details.";
      return;
    }
    if (!Number.isFinite(vol) || vol < 1000) {
      requestFormError.textContent = "Minimum request volume is 1,000 litres.";
      return;
    }
    if (vol > activeListing.volume) {
      requestFormError.textContent = `Maximum daily available volume from this listing is ${formatNumber(activeListing.volume)} L.`;
      return;
    }

    const totalCost = Math.round((vol / 1000) * activeListing.price);
    const reqRecord = {
      id: `req-${Date.now()}`,
      listingName: activeListing.name,
      area: activeListing.area,
      company,
      volume: vol,
      date,
      useCase,
      contact,
      totalCost,
    };

    requests = [reqRecord, ...requests];
    saveJSON(STORAGE_KEYS.requests, requests);
    updateRequestsBadge();

    requestWaterForm.reset();
    closeAllModals();
    showToast(`Pickup request sent to ${activeListing.name} for ${formatNumber(vol)} L!`);
  });

  // View saved requests modal
  viewRequestsBtn.addEventListener("click", () => {
    if (requests.length === 0) {
      requestsHistoryList.innerHTML = `<p>No requests submitted yet.</p>`;
    } else {
      requestsHistoryList.innerHTML = requests
        .map(
          (r) => `
        <div class="history-item">
          <strong>${escapeHTML(r.listingName)} — ${formatNumber(r.volume)} L</strong>
          <span>${escapeHTML(r.company)} · ${escapeHTML(r.useCase)}</span>
          <div class="history-meta">
            <span>Pickup: ${escapeHTML(r.date)}</span>
            <span>Est. ₹${formatNumber(r.totalCost)}</span>
          </div>
        </div>`
        )
        .join("");
    }
    openModal(requestsHistoryModal);
  });

  // Impact Calculator
  function updateCalculator() {
    const daily = Number(volumeSlider.value);
    const yearlyLitres = daily * 365;
    const yearlyMillions = yearlyLitres / 1_000_000;
    const olympicPools = yearlyLitres / 2_500_000;
    const monthlyLitres = daily * 30;
    const monthlyRevenue = (monthlyLitres / 1000) * 45; // ₹45 per kL
    const monthlySavings = (monthlyLitres / 1000) * (75 - 45); // ₹30 saved per kL vs ₹75 freshwater
    const monthlyTrips = Math.round(monthlyLitres / 10000);

    volumeOutput.textContent = `${formatNumber(daily)} L / day`;
    calcFreshwater.textContent = `${yearlyMillions.toFixed(2)}M L`;
    if (calcPools) {
      calcPools.textContent = `Equivalent to ~${olympicPools.toFixed(1)} Olympic ${olympicPools < 1.05 ? "pool" : "pools"}`;
    }
    calcRevenue.textContent = `₹${formatNumber(monthlyRevenue)}`;
    calcSavings.textContent = `₹${formatNumber(monthlySavings)}`;
    calcTrucks.textContent = `${formatNumber(monthlyTrips)} / mo`;
  }

  volumeSlider.addEventListener("input", updateCalculator);

  // Newsletter form
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValid) {
      newsletterFeedback.textContent = "Please enter a valid email address.";
      newsletterFeedback.classList.add("error");
      return;
    }

    newsletterFeedback.classList.remove("error");
    newsletterFeedback.textContent = "Thanks! You are subscribed to LoopProof updates.";
    newsletterEmail.value = "";
    showToast("Subscribed to LoopProof pilot updates.");
  });

  // Scroll Reveal Observer
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Initial render
  renderSteps("apartments");
  updateHeroMetrics();
  updateRequestsBadge();
  renderListings();
  updateCalculator();
})();
