(() => {
  "use strict";

  const SITES = [
    {
      id: "effingham-ind-park",
      name: "Effingham Industrial Park",
      location: "Rincon / Hwy 21 Corridor",
      acres: 145,
      portMiles: "11 mi",
      rail: "Norfolk Southern",
      interstate: "I-95 (7 mi)",
      utilities: "Water, Sewer, 230kV nearby, Natural Gas, Fiber",
      zoning: "Heavy Industrial (I-1)",
      tags: ["rail", "port", "pad"],
      badges: ["Class I Rail", "Port 15-Min", "Pad-Ready", "FTZ #104"],
      summary: "Flagship industrial park positioned minutes from Garden City Terminal with heavy-duty road access and dual utility feeds."
    },
    {
      id: "research-forest",
      name: "Research Forest Business Park",
      location: "South Effingham / Port Corridor",
      acres: 380,
      portMiles: "10 mi",
      rail: "Norfolk Southern (adjacent)",
      interstate: "I-95 (6 mi)",
      utilities: "Industrial Water & Sewer, High-Capacity Power, Fiber",
      zoning: "Industrial / Logistics",
      tags: ["port", "interstate", "pad"],
      badges: ["Port 15-Min", "I-95 Direct", "Pad-Ready"],
      summary: "Master-planned coastal logistics and advanced manufacturing campus offering rapid drayage turns to the Port of Savannah."
    },
    {
      id: "i16-gateway",
      name: "I-16 / Old River Road Megasite",
      location: "West Effingham / I-16 Corridor",
      acres: 620,
      portMiles: "22 mi",
      rail: "CSX / Intermodal Access",
      interstate: "I-16 (2 mi)",
      utilities: "High-Capacity Water, Industrial Sewer, Dual Transmission",
      zoning: "Heavy Industrial (I-1)",
      tags: ["interstate", "rail"],
      badges: ["I-16 Direct", "Class I Rail", "Megasite"],
      summary: "Large-scale manufacturing and regional distribution tract with immediate I-16 interchange proximity for Southeast freight."
    },
    {
      id: "north-effingham-rail",
      name: "North Effingham Rail Commerce Park",
      location: "Springfield / Hwy 21 North",
      acres: 240,
      portMiles: "24 mi",
      rail: "Norfolk Southern Spur-Capable",
      interstate: "I-95 (18 mi)",
      utilities: "Municipal Water/Sewer, Natural Gas, 3-Phase Power",
      zoning: "Industrial (I-1)",
      tags: ["rail", "pad"],
      badges: ["Class I Rail", "Pad-Ready", "Discounted Land"],
      summary: "Rail-served industrial parcels ideal for bulk materials, building products, and tier-one automotive or aerospace suppliers."
    },
    {
      id: "savannah-port-drayage",
      name: "McCall Road Port Logistics Tract",
      location: "Rincon / Hwy 21 South",
      acres: 68,
      portMiles: "12 mi",
      rail: "Truck Intermodal (10 min)",
      interstate: "I-95 (8 mi)",
      utilities: "Water, Sewer, Fiber, Natural Gas",
      zoning: "Light / Medium Industrial",
      tags: ["port", "pad"],
      badges: ["Port 15-Min", "Pad-Ready", "FTZ #104"],
      summary: "Turnkey 68-acre distribution and transload site built for high-frequency container drayage and cold-chain operations."
    },
    {
      id: "central-effingham-flex",
      name: "Guyton / Central Industrial Flex Site",
      location: "Central Effingham / Hwy 119",
      acres: 42,
      portMiles: "21 mi",
      rail: "CSX Access Nearby",
      interstate: "I-16 (9 mi)",
      utilities: "Water, Industrial Sewer, Fiber, High-Voltage Power",
      zoning: "Industrial Flex",
      tags: ["interstate", "pad"],
      badges: ["I-16 Access", "Pad-Ready", "Quick Start Eligible"],
      summary: "Mid-sized manufacturing and service campus offering lower land cost, fast local permitting, and immediate labor access."
    }
  ];

  const CORRIDORS = [
    {
      id: "rincon",
      code: "CORRIDOR 01 // PORT DRAYAGE ZONE",
      label: "Rincon / Hwy 21",
      name: "Rincon / Hwy 21 Port Corridor",
      summary: "Closest Effingham industrial cluster to the Port of Savannah’s Garden City Terminal, engineered for high-turn container logistics and tier-1 manufacturing.",
      portMiles: "10–12 mi",
      drayageTime: "16–19 min",
      turns: "4–5 turns/day",
      airport: "12 mi",
      interstate: "I-95 (6 mi)",
      rail: "Norfolk Southern",
      advantage: "Cuts round-trip drayage by 50–65 minutes per container compared to 45-mile inland distribution markets, supporting extra daily turns per driver."
    },
    {
      id: "i16",
      code: "CORRIDOR 02 // SOUTHEAST INTERSTATE",
      label: "I-16 / Old River Rd",
      name: "I-16 / Old River Road Corridor",
      summary: "Direct interstate manufacturing and mega-distribution spine linking the Port of Savannah straight toward Macon, Atlanta, and the Southeast automotive corridor.",
      portMiles: "20–23 mi",
      drayageTime: "24–28 min",
      turns: "3–4 turns/day",
      airport: "18 mi",
      interstate: "I-16 (2 mi)",
      rail: "CSX / Intermodal",
      advantage: "Immediate 2-mile interstate access eliminates local arterial congestion for regional 53-foot dry-van and flatbed fleets."
    },
    {
      id: "springfield",
      code: "CORRIDOR 03 // COUNTY SEAT & RAIL",
      label: "Springfield / Central",
      name: "Springfield / Central Effingham Corridor",
      summary: "Balanced industrial and workforce hub along Highway 21 with county seat permitting proximity, rail-capable acreage, and competitive land pricing.",
      portMiles: "21–24 mi",
      drayageTime: "27–31 min",
      turns: "3 turns/day",
      airport: "22 mi",
      interstate: "I-95 (15 mi)",
      rail: "Norfolk Southern",
      advantage: "Lower land acquisition cost paired with direct rail spur capability and 15-minute access to Effingham’s central labor pool."
    },
    {
      id: "north",
      code: "CORRIDOR 04 // LARGE-TRACT RAIL",
      label: "North Effingham Rail",
      name: "North Effingham Rail Commerce Corridor",
      summary: "High-acreage heavy industrial tracts tailored for bulk manufacturing, energy-intensive operations, and rail-dependent supply chains.",
      portMiles: "24–28 mi",
      drayageTime: "30–35 min",
      turns: "2–3 turns/day",
      airport: "25 mi",
      interstate: "I-95 (18 mi)",
      rail: "CSX & Norfolk Southern",
      advantage: "Ideal for capital-intensive plants requiring 200+ contiguous acres, rail sidings, and buffer separation while staying inside the Savannah port shed."
    }
  ];

  const NEWS = [
    {
      date: "Dec 22, 2026",
      category: "growth",
      categoryLabel: "Economic Growth",
      title: "ECIDA Celebrates a Landmark Year for Economic Development and Community Partnerships",
      summary: "Effingham County recognized employers, educators, students, and local leaders behind a milestone year of industrial investment and job creation across the Savannah region."
    },
    {
      date: "Nov 19, 2026",
      category: "community",
      categoryLabel: "Community",
      title: "ECIDA Honors Local Industries at Annual Industry Appreciation Reception",
      summary: "Existing manufacturers and logistics operators gathered with county partners to celebrate workforce retention, expansion projects, and regional supply-chain resilience."
    },
    {
      date: "Oct 22, 2026",
      category: "infrastructure",
      categoryLabel: "Infrastructure",
      title: "OpenAI Commits $2 Million to Kickstart Trail System at Effingham County’s Atlas Park",
      summary: "Public-private investment accelerates quality-of-life and community trail infrastructure in Effingham County, reinforcing talent attraction for growing employers."
    }
  ];

  // Mobile Nav
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  // Sites Filtering
  let activeAccess = "all";
  const minAcresEl = document.getElementById("minAcres");
  const siteSearchEl = document.getElementById("siteSearch");
  const sitesGrid = document.getElementById("sitesGrid");
  const siteCount = document.getElementById("siteCount");
  const accessButtons = document.querySelectorAll("[data-filter-access]");
  const resetBtn = document.getElementById("resetFilters");

  function renderSites() {
    const minAcres = Number(minAcresEl.value || 0);
    const query = (siteSearchEl.value || "").trim().toLowerCase();

    const filtered = SITES.filter((site) => {
      const matchAccess = activeAccess === "all" || site.tags.includes(activeAccess);
      const matchAcres = site.acres >= minAcres;
      const haystack = [site.name, site.location, site.rail, site.utilities, site.summary, ...site.badges].join(" ").toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchAccess && matchAcres && matchQuery;
    });

    siteCount.textContent = "Showing " + filtered.length + " of " + SITES.length + " sites";

    if (filtered.length === 0) {
      sitesGrid.innerHTML =
        '<div class="empty-state"><p><strong>No sites match those filters.</strong></p><p>Try lowering the minimum acreage or clearing your search term.</p></div>';
      return;
    }

    sitesGrid.innerHTML = filtered
      .map(
        (site) => `
        <article class="site-card">
          <div class="site-card__top">
            <div>
              <h3>${site.name}</h3>
              <p class="site-card__loc">${site.location}</p>
            </div>
            <span class="site-card__acres">${site.acres} Acres</span>
          </div>
          <p class="site-card__desc">${site.summary}</p>
          <dl class="site-specs">
            <div><dt>Port of Savannah</dt><dd>${site.portMiles}</dd></div>
            <div><dt>Class I Rail</dt><dd>${site.rail}</dd></div>
            <div><dt>Interstate</dt><dd>${site.interstate}</dd></div>
            <div><dt>Zoning</dt><dd>${site.zoning}</dd></div>
          </dl>
          <div class="tag-row">
            ${site.badges.map((b) => '<span class="tag">' + b + '</span>').join("")}
          </div>
          <div class="site-card__actions">
            <button type="button" class="btn btn--ghost" data-open-site="${site.id}">View Site Brief</button>
            <button type="button" class="btn btn--primary" data-inquire-site="${site.name}">Inquire</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  accessButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeAccess = btn.getAttribute("data-filter-access");
      accessButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      renderSites();
    });
  });

  minAcresEl.addEventListener("change", renderSites);
  siteSearchEl.addEventListener("input", renderSites);
  resetBtn.addEventListener("click", () => {
    activeAccess = "all";
    minAcresEl.value = "0";
    siteSearchEl.value = "";
    accessButtons.forEach((b) => {
      const isAll = b.getAttribute("data-filter-access") === "all";
      b.classList.toggle("is-active", isAll);
      b.setAttribute("aria-pressed", String(isAll));
    });
    renderSites();
  });

  // Modal
  const siteModal = document.getElementById("siteModal");
  const modalDialog = siteModal.querySelector(".modal__dialog");
  const modalTitle = document.getElementById("modalTitle");
  const modalBadge = document.getElementById("modalBadge");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalCancelBtn = document.getElementById("modalCancelBtn");
  const modalInquireBtn = document.getElementById("modalInquireBtn");
  let activeModalSite = null;
  let lastFocusedEl = null;

  function openSiteModal(siteId) {
    const site = SITES.find((s) => s.id === siteId);
    if (!site) return;
    activeModalSite = site;
    lastFocusedEl = document.activeElement;
    modalBadge.textContent = "ILLUSTRATIVE PARCEL BRIEF";
    modalTitle.textContent = site.name;
    modalBody.innerHTML = `
      <p>${site.summary}</p>
      <dl>
        <div><dt>Location</dt><dd>${site.location}</dd></div>
        <div><dt>Available Acreage</dt><dd>${site.acres} contiguous acres</dd></div>
        <div><dt>Port of Savannah</dt><dd>${site.portMiles} to Garden City Terminal</dd></div>
        <div><dt>Class I Rail</dt><dd>${site.rail}</dd></div>
        <div><dt>Interstate Access</dt><dd>${site.interstate}</dd></div>
        <div><dt>Zoning</dt><dd>${site.zoning}</dd></div>
      </dl>
      <p><strong>Utilities &amp; Infrastructure:</strong> ${site.utilities}.</p>
    `;
    siteModal.hidden = false;
    modalDialog.focus();
  }

  function closeSiteModal() {
    siteModal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function prefillInquiry(siteName) {
    const siteInput = document.getElementById("rfiSite");
    if (siteInput) siteInput.value = siteName;
    document.getElementById("inquiry").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("rfiName").focus(), 300);
  }

  sitesGrid.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-site]");
    if (openBtn) {
      openSiteModal(openBtn.getAttribute("data-open-site"));
      return;
    }
    const inqBtn = e.target.closest("[data-inquire-site]");
    if (inqBtn) {
      prefillInquiry(inqBtn.getAttribute("data-inquire-site"));
    }
  });

  closeModalBtn.addEventListener("click", closeSiteModal);
  modalCancelBtn.addEventListener("click", closeSiteModal);
  siteModal.addEventListener("click", (e) => {
    if (e.target.getAttribute("data-close-modal") === "true") closeSiteModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !siteModal.hidden) closeSiteModal();
  });
  modalInquireBtn.addEventListener("click", () => {
    if (activeModalSite) {
      const name = activeModalSite.name;
      closeSiteModal();
      prefillInquiry(name);
    }
  });

  // Logistics Corridor Explorer
  const corridorTabs = document.getElementById("corridorTabs");
  function selectCorridor(id) {
    const c = CORRIDORS.find((item) => item.id === id) || CORRIDORS[0];
    document.getElementById("corridorCode").textContent = c.code;
    document.getElementById("corridorName").textContent = c.name;
    document.getElementById("corridorSummary").textContent = c.summary;
    document.getElementById("statPortMiles").textContent = c.portMiles;
    document.getElementById("statDrayageTime").textContent = c.drayageTime;
    document.getElementById("statTurns").textContent = c.turns;
    document.getElementById("statAirport").textContent = c.airport;
    document.getElementById("statInterstate").textContent = c.interstate;
    document.getElementById("statRail").textContent = c.rail;
    document.getElementById("statAdvantage").textContent = c.advantage;

    corridorTabs.querySelectorAll("button").forEach((btn) => {
      const selected = btn.getAttribute("data-corridor") === c.id;
      btn.setAttribute("aria-selected", String(selected));
    });

    CORRIDORS.forEach((item) => {
      const node = document.getElementById("node-" + item.id);
      if (!node) return;
      const circle = node.querySelector("circle");
      if (item.id === c.id) {
        circle.setAttribute("fill", "#FFFFFF");
        circle.setAttribute("stroke", "#E5A93C");
        circle.setAttribute("r", "9");
      } else {
        circle.setAttribute("fill", "#1A3A54");
        circle.setAttribute("stroke", "#9BC4F8");
        circle.setAttribute("r", "7");
      }
    });
  }

  corridorTabs.innerHTML = CORRIDORS.map(
    (c, idx) =>
      `<button type="button" role="tab" class="corridor-tab" data-corridor="${c.id}" aria-selected="${idx === 0 ? "true" : "false"}">${c.label}</button>`
  ).join("");
  corridorTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-corridor]");
    if (btn) selectCorridor(btn.getAttribute("data-corridor"));
  });

  // Incentive Calculator
  const jobRange = document.getElementById("jobCountRange");
  const jobOutput = document.getElementById("jobCountOutput");
  const portBonusCheck = document.getElementById("portBonusCheck");
  const freeportCheck = document.getElementById("freeportCheck");
  const creditTotal = document.getElementById("creditTotal");
  const creditBreakdown = document.getElementById("creditBreakdown");

  function updateIncentives() {
    const jobs = Number(jobRange.value || 100);
    const perJob = 1250 + (portBonusCheck.checked ? 1250 : 0);
    const fiveYearTotal = jobs * perJob * 5;
    jobOutput.textContent = jobs + " jobs";
    creditTotal.textContent = "$" + fiveYearTotal.toLocaleString("en-US");
    const label = portBonusCheck.checked ? "Base + Port Bonus" : "Base GA Job Tax Credit";
    const fpText = freeportCheck.checked ? " + 100% Freeport inventory exemption." : ".";
    creditBreakdown.textContent =
      jobs + " jobs × $" + perJob.toLocaleString("en-US") + "/job/yr (" + label + ") × 5 years" + fpText;
  }

  jobRange.addEventListener("input", updateIncentives);
  portBonusCheck.addEventListener("change", updateIncentives);
  freeportCheck.addEventListener("change", updateIncentives);

  // Newsroom
  const newsGrid = document.getElementById("newsGrid");
  const newsFilters = document.getElementById("newsFilters");
  function renderNews(cat) {
    const items = cat === "all" ? NEWS : NEWS.filter((n) => n.category === cat);
    newsGrid.innerHTML = items
      .map(
        (n) => `
      <article class="news-card">
        <div class="news-card__meta">
          <span>${n.date}</span>
          <span class="tag">${n.categoryLabel}</span>
        </div>
        <h3>${n.title}</h3>
        <p>${n.summary}</p>
      </article>
    `
      )
      .join("");
  }

  newsFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-news-cat]");
    if (!btn) return;
    const cat = btn.getAttribute("data-news-cat");
    newsFilters.querySelectorAll("button").forEach((b) => {
      const current = b === btn;
      b.classList.toggle("is-active", current);
      b.setAttribute("aria-pressed", String(current));
    });
    renderNews(cat);
  });

  // RFI Form Validation
  const rfiForm = document.getElementById("rfiForm");
  const formStatus = document.getElementById("formStatus");
  rfiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rfiName").value.trim();
    const org = document.getElementById("rfiOrg").value.trim();
    const email = document.getElementById("rfiEmail").value.trim();
    const site = document.getElementById("rfiSite").value.trim();

    if (!name || !org || !email || !email.includes("@")) {
      formStatus.className = "form-status is-error";
      formStatus.textContent = "Please complete your name, organization, and a valid work email address.";
      return;
    }

    formStatus.className = "form-status is-success";
    formStatus.textContent =
      "Prototype inquiry validated for " +
      name +
      " (" +
      org +
      ")" +
      (site ? " regarding " + site : "") +
      ". In production, this routes directly to ECIDA’s project team with automated confirmation.";
    rfiForm.reset();
  });

  // Init
  renderSites();
  selectCorridor("rincon");
  updateIncentives();
  renderNews("all");
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
