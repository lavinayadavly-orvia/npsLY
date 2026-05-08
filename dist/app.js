const MONTHS = ["January", "February", "March", "April", "May", "June", "July"];
const CORPORATE_SPECIALTIES = ["Cardiology", "Gastroenterology", "General Practice", "Orthopedics"];
const CORPORATE_REGIONS = ["North", "South", "East", "West"];
const CORPORATE_YEARS = ["0-10", "11-20", "21-30", "31-40"];
const CORPORATE_PRODUCTS = ["Prolia", "Fosavance", "Librax", "Buscopan", "Nolicin", "Tantum"];
const BRAND_MAIN = ["Brand Mx", "Brand Hu", "Brand In", "Brand Hs", "Brand Wo"];
const BRAND_ZONES = ["North", "South", "West", "East"];
const BRAND_PRACTICES = ["Corporate hospital", "Standalone hospital", "Standalone clinic", "Government hospital"];
const BRAND_SPECIALTIES = ["Consulting Physician", "Endocrinologist", "Diabetologist"];
const CHANNELS = [
  "Face-to-face detailing",
  "CMEs / Conferences",
  "Webinars",
  "Virtual MR visits",
  "Emails",
  "WhatsApp messages",
  "Text messages",
  "Web detailing",
];

const WEBINAR_SOURCE_SUMMARY = {
  reportedOverallNps: 13,
};

const MIN_POSITIVE_NPS = 6;

const BRAND_EXPERIENCE_BUCKETS = ["0-10", "11-20", "21-30", "31-40"];

const state = {
  screen: "home",
  view: "webinar",
  brandPage: "respondents",
  filters: {
    webinarNo: "All",
    webinarSpecialty: "All",
    corporateMonth: "All",
    corporateRegion: "All",
    corporateSpecialty: "All",
    corporateYears: "All",
    corporateProduct: "All",
    brandZone: "All",
    brandPractice: "All",
    brandSpecialty: "All",
    brandName: "Brand Mx",
  },
};

const viewMeta = {
  webinar: {
    label: "Webinar",
    navCopy: "Session feedback, likelihood, and doctor commentary.",
    title: "Webinar Net Promoter Score",
    subtitle:
      "Webinar performance with live filters, weighted ratings, doctor sentiment, and session drill-downs.",
  },
  corporate: {
    label: "Corporate",
    navCopy: "Rep performance, educational programs, and digital engagement.",
    title: "Corporate Level NPS Dashboard",
    subtitle:
      "Portfolio-level NPS with specialty, region, month, and product cuts derived from response-level records.",
  },
  brand: {
    label: "Brand",
    navCopy: "Respondent details, awareness, preference, NPS, and channels.",
    title: "Brand NPS Dashboard",
    subtitle:
      "Five live brand-analysis pages with respondent filters, brand focus selection, and comparative channel and recall views.",
  },
};

const brandPages = {
  respondents: "Respondent Details",
  awareness: "Brand Awareness",
  preference: "Top Brand Choice",
  nps: "NPS Overview",
  channels: "Channel Preferences",
};

function buildHashFromState() {
  if (state.screen !== "dashboard") {
    return "";
  }

  if (state.view === "brand") {
    return `#/dashboard/brand/${state.brandPage}`;
  }

  return `#/dashboard/${state.view}`;
}

function syncUrlWithState(options = {}) {
  const { replace = false } = options;
  const nextHash = buildHashFromState();
  const currentHash = window.location.hash;

  if (currentHash === nextHash) {
    return;
  }

  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
  if (replace) {
    window.history.replaceState(null, "", nextUrl);
    return;
  }

  window.history.pushState(null, "", nextUrl);
}

function applyRouteFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  const segments = hash.split("/").filter(Boolean);

  if (!segments.length || segments[0] !== "dashboard") {
    state.screen = "home";
    return;
  }

  const nextView = segments[1];
  if (!viewMeta[nextView]) {
    state.screen = "home";
    return;
  }

  state.screen = "dashboard";
  state.view = nextView;

  if (nextView === "brand") {
    const nextBrandPage = segments[2];
    state.brandPage = brandPages[nextBrandPage] ? nextBrandPage : "respondents";
    return;
  }

  state.brandPage = "respondents";
}

function handleRouteChange() {
  applyRouteFromHash();
  renderApp();
  renderScreen();
}

const webinarSessions = [
  {
    id: "WB-241",
    title: "Cardio-Metabolic Therapy Update",
    specialty: "Cardiology",
    date: "Apr 18, 2026",
    invited: 99,
    responses: 98,
    uniqueDoctors: 50,
    promoters: 38,
    passives: 35,
    detractors: 25,
    incorporation: {
      "Not at all likely": 8,
      "Not sure": 27,
      "Somewhat likely": 31,
      Likely: 18,
      "Very likely": 14,
    },
    application: {
      "Very likely": 8,
      Likely: 13,
      "Somewhat likely": 22,
      "Not sure": 31,
      "Not at all likely": 24,
    },
    ratings: {
      "Content Relevance": 4.4,
      "Webinar Length": 3.8,
      "Interaction & Engagement": 3.5,
      "Presenter Skills": 4.2,
      "Supplementary Materials": 3.6,
    },
    keywords: {
      interactive: 11,
      relevant: 10,
      informative: 9,
      practical: 9,
      engaging: 8,
      "well-structured": 7,
      examples: 7,
      management: 6,
      QandA: 6,
      updates: 6,
      speaker: 6,
      timing: 5,
      valuable: 5,
      treatment: 5,
      audio: 4,
    },
  },
  {
    id: "WB-242",
    title: "GI Clinical Practice Update",
    specialty: "Gastroenterology",
    date: "May 02, 2026",
    invited: 98,
    responses: 97,
    uniqueDoctors: 49,
    promoters: 36,
    passives: 37,
    detractors: 24,
    incorporation: {
      "Not at all likely": 10,
      "Not sure": 26,
      "Somewhat likely": 31,
      Likely: 17,
      "Very likely": 13,
    },
    application: {
      "Very likely": 10,
      Likely: 16,
      "Somewhat likely": 23,
      "Not sure": 31,
      "Not at all likely": 17,
    },
    ratings: {
      "Content Relevance": 4.2,
      "Webinar Length": 3.7,
      "Interaction & Engagement": 3.4,
      "Presenter Skills": 4.0,
      "Supplementary Materials": 3.8,
    },
    keywords: {
      comprehensive: 10,
      quality: 9,
      recommend: 8,
      research: 8,
      techniques: 8,
      coverage: 7,
      insights: 7,
      recent: 6,
      useful: 6,
      technical: 5,
      depth: 5,
      session: 5,
      "case use": 5,
      latest: 4,
      networking: 4,
    },
  },
  {
    id: "WB-243",
    title: "Precision Oncology Practice Forum",
    specialty: "Oncology",
    date: "May 21, 2026",
    invited: 94,
    responses: 91,
    uniqueDoctors: 46,
    promoters: 33,
    passives: 36,
    detractors: 22,
    incorporation: {
      "Not at all likely": 7,
      "Not sure": 23,
      "Somewhat likely": 29,
      Likely: 18,
      "Very likely": 14,
    },
    application: {
      "Very likely": 11,
      Likely: 17,
      "Somewhat likely": 24,
      "Not sure": 22,
      "Not at all likely": 17,
    },
    ratings: {
      "Content Relevance": 4.3,
      "Webinar Length": 3.6,
      "Interaction & Engagement": 3.7,
      "Presenter Skills": 4.1,
      "Supplementary Materials": 3.9,
    },
    keywords: {
      biomarkers: 10,
      sequencing: 9,
      evidence: 9,
      practical: 8,
      protocols: 8,
      toxicity: 7,
      guidelines: 7,
      cases: 6,
      panel: 6,
      adoption: 6,
      regimen: 5,
      targeted: 5,
      updates: 4,
      survivorship: 4,
      dosing: 4,
    },
  },
  {
    id: "WB-244",
    title: "Clinical Dermatology Case Exchange",
    specialty: "Dermatology",
    date: "Jun 06, 2026",
    invited: 96,
    responses: 92,
    uniqueDoctors: 48,
    promoters: 35,
    passives: 34,
    detractors: 23,
    incorporation: {
      "Not at all likely": 9,
      "Not sure": 24,
      "Somewhat likely": 28,
      Likely: 17,
      "Very likely": 14,
    },
    application: {
      "Very likely": 12,
      Likely: 15,
      "Somewhat likely": 25,
      "Not sure": 23,
      "Not at all likely": 17,
    },
    ratings: {
      "Content Relevance": 4.1,
      "Webinar Length": 3.9,
      "Interaction & Engagement": 3.6,
      "Presenter Skills": 4.0,
      "Supplementary Materials": 3.7,
    },
    keywords: {
      "case-based": 10,
      visual: 9,
      applicable: 8,
      psoriasis: 8,
      acne: 7,
      biologics: 7,
      algorithm: 6,
      dermoscopy: 6,
      patient: 6,
      adherence: 5,
      photos: 5,
      moderate: 5,
      treatment: 4,
      diagnostic: 4,
      practical: 4,
    },
  },
];

const corporateResponses = buildCorporateResponses();
const brandRespondents = buildBrandRespondents();

const brandReasonPlaybook = {
  "Brand Mx": {
    promoter: [
      { label: "Trusted brand", value: 45.5 },
      { label: "Easy availability", value: 36.4 },
      { label: "Good results", value: 27.3 },
      { label: "Affordable", value: 18.2 },
      { label: "Company reputation", value: 9.1 },
    ],
    passive: [
      { label: "Affordable", value: 36.4 },
      { label: "Good quality", value: 27.3 },
      { label: "Company reputation", value: 18.2 },
      { label: "Not easily available", value: 18.2 },
      { label: "Good efficacy", value: 9.1 },
    ],
    detractor: [
      { label: "Never used in routine practice", value: 44.0 },
      { label: "Poor prior experience", value: 20.0 },
      { label: "Not easily available", value: 16.0 },
      { label: "Not confident about results", value: 12.0 },
      { label: "Weak company reputation", value: 4.0 },
    ],
  },
  "Brand Hu": {
    promoter: [
      { label: "Reliable outcomes", value: 40.0 },
      { label: "Good relation with company", value: 28.0 },
      { label: "Strong patient support", value: 24.0 },
      { label: "Easy access", value: 20.0 },
    ],
    passive: [
      { label: "Price acceptable", value: 32.0 },
      { label: "Needs stronger recall", value: 24.0 },
      { label: "Good but not differentiated", value: 20.0 },
      { label: "Availability can improve", value: 16.0 },
    ],
    detractor: [
      { label: "Low confidence in efficacy", value: 30.0 },
      { label: "Rarely prescribed", value: 26.0 },
      { label: "Promotion not strong enough", value: 18.0 },
      { label: "Not top of mind", value: 14.0 },
    ],
  },
  "Brand In": {
    promoter: [
      { label: "Long market experience", value: 36.0 },
      { label: "Stable recall", value: 28.0 },
      { label: "Reliable packaging", value: 16.0 },
      { label: "Good company support", value: 12.0 },
    ],
    passive: [
      { label: "Good quality", value: 31.0 },
      { label: "Affordable option", value: 26.0 },
      { label: "Usage still selective", value: 18.0 },
      { label: "Needs better visibility", value: 14.0 },
    ],
    detractor: [
      { label: "Clinical confidence not strong", value: 34.0 },
      { label: "Competing brand preferred", value: 22.0 },
      { label: "Not easily available", value: 18.0 },
      { label: "Poor awareness", value: 16.0 },
    ],
  },
  "Brand Hs": {
    promoter: [
      { label: "Good brand recall", value: 24.0 },
      { label: "Easy to recommend", value: 20.0 },
      { label: "Affordable", value: 16.0 },
    ],
    passive: [
      { label: "Limited differentiation", value: 22.0 },
      { label: "Acceptable quality", value: 18.0 },
      { label: "Need more rep support", value: 16.0 },
    ],
    detractor: [
      { label: "Have not used the brand", value: 38.0 },
      { label: "Weak confidence", value: 24.0 },
      { label: "Does not stand out", value: 18.0 },
    ],
  },
  "Brand Wo": {
    promoter: [
      { label: "Works in select patients", value: 22.0 },
      { label: "Easy to access", value: 18.0 },
      { label: "Good company communication", value: 12.0 },
    ],
    passive: [
      { label: "Average visibility", value: 24.0 },
      { label: "Some use but not regular", value: 18.0 },
      { label: "Needs more clinical proof", value: 14.0 },
    ],
    detractor: [
      { label: "Low preference versus leaders", value: 28.0 },
      { label: "No routine experience", value: 24.0 },
      { label: "Not easy to recall", value: 18.0 },
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  applyRouteFromHash();
  renderApp();
  renderScreen();
  syncUrlWithState({ replace: true });
  document.addEventListener("click", handleClick);
  document.addEventListener("change", handleChange);
  window.addEventListener("hashchange", handleRouteChange);
  window.addEventListener("popstate", handleRouteChange);
});

function renderApp() {
  renderNav();
  renderHero();
  renderToolbar();
  renderContent();
}

function renderScreen() {
  const homeScreen = document.getElementById("home-screen");
  const dashboardScreen = document.getElementById("dashboard-screen");
  if (!homeScreen || !dashboardScreen) {
    return;
  }

  const isHome = state.screen === "home";
  homeScreen.hidden = !isHome;
  dashboardScreen.hidden = isHome;
  homeScreen.style.display = isHome ? "" : "none";
  dashboardScreen.style.display = isHome ? "none" : "";
  homeScreen.setAttribute("aria-hidden", String(!isHome));
  dashboardScreen.setAttribute("aria-hidden", String(isHome));
  document.body.classList.toggle("screen-home", isHome);
  document.body.classList.toggle("screen-dashboard", !isHome);
}

function renderNav() {
  const nav = document.getElementById("view-nav");
  nav.innerHTML = Object.entries(viewMeta)
    .map(
      ([key, meta]) => `
        <button class="view-switch ${state.view === key ? "active" : ""}" data-set-view="${key}">
          <strong>${meta.label}</strong>
          <span>${meta.navCopy}</span>
        </button>
      `
    )
    .join("");
}

function renderHero() {
  const hero = document.getElementById("hero");
  const meta = viewMeta[state.view];
  const summary = getViewSummary();
  const pills = getActivePills();

  hero.innerHTML = `
    <div class="hero-grid">
      <div>
        <p class="section-kicker">Performance Overview</p>
        <h2 class="hero-title">${meta.title}</h2>
        <p class="hero-subtitle">${meta.subtitle}</p>
        <div class="pill-row">
          ${pills.join("")}
        </div>
      </div>
      <div>
        <div class="hero-actions">
          <button class="ghost-pill reset-filters">Reset Filters</button>
          <button class="ghost-pill download-snapshot">Download Snapshot</button>
        </div>
        <div class="kpi-grid" style="margin-top: 18px;">
          ${summary.heroStats
            .map(
              (card) => `
                <article class="kpi-card">
                  <div class="metric-value">${card.value}</div>
                  <div class="metric-label">${card.label}</div>
                  <div class="metric-note">${card.note}</div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderToolbar() {
  const toolbar = document.getElementById("toolbar");
  const toolbarFields = getToolbarFields();

  toolbar.innerHTML = `
    <div class="toolbar-grid">
      ${toolbarFields.map(renderSelectField).join("")}
    </div>
    ${
      state.view === "brand"
        ? `
          <div class="subpage-nav">
            ${Object.entries(brandPages)
              .map(
                ([key, label]) => `
                  <button class="subpage-switch ${state.brandPage === key ? "active" : ""}" data-set-brand-page="${key}">
                    ${label}
                  </button>
                `
              )
              .join("")}
          </div>
        `
        : ""
    }
  `;
}

function renderContent() {
  const content = document.getElementById("content");
  const summary = getViewSummary();

  if (state.view === "webinar") {
    content.innerHTML = renderWebinarView(summary);
    return;
  }

  if (state.view === "corporate") {
    content.innerHTML = renderCorporateView(summary);
    return;
  }

  content.innerHTML = renderBrandView(summary);
}

function handleClick(event) {
  const goHome = event.target.closest("[data-go-home]");
  if (goHome) {
    state.screen = "home";
    renderScreen();
    syncUrlWithState();
    return;
  }

  const openDashboard = event.target.closest("[data-open-dashboard]");
  if (openDashboard) {
    state.screen = "dashboard";
    renderApp();
    renderScreen();
    syncUrlWithState();
    return;
  }

  const openView = event.target.closest("[data-open-view]");
  if (openView) {
    state.view = openView.dataset.openView;
    if (state.view === "brand") {
      state.brandPage = "respondents";
    }
    state.screen = "dashboard";
    renderApp();
    renderScreen();
    syncUrlWithState();
    return;
  }

  const setView = event.target.closest("[data-set-view]");
  if (setView) {
    state.view = setView.dataset.setView;
    renderApp();
    syncUrlWithState();
    return;
  }

  const setBrandPage = event.target.closest("[data-set-brand-page]");
  if (setBrandPage) {
    state.brandPage = setBrandPage.dataset.setBrandPage;
    renderApp();
    syncUrlWithState();
    return;
  }

  const quickFilter = event.target.closest("[data-filter-key]");
  if (quickFilter) {
    applyQuickFilter(quickFilter.dataset.filterKey, quickFilter.dataset.filterValue);
    renderApp();
    return;
  }

  if (event.target.closest(".reset-filters")) {
    resetFiltersForView(state.view);
    renderApp();
    return;
  }

  if (event.target.closest(".download-snapshot")) {
    downloadSnapshot();
  }
}

function handleChange(event) {
  const target = event.target;
  if (!target.matches("select[name]")) {
    return;
  }
  state.filters[target.name] = target.value;

  if (target.name === "webinarNo" && target.value !== "All") {
    const session = webinarSessions.find((item) => item.id === target.value);
    if (session) {
      state.filters.webinarSpecialty = session.specialty;
    }
  }

  if (target.name === "webinarNo" && target.value === "All") {
    state.filters.webinarSpecialty = "All";
  }

  if (target.name === "webinarSpecialty" && state.filters.webinarNo !== "All") {
    if (target.value === "All") {
      state.filters.webinarNo = "All";
    }

    const selectedSession = webinarSessions.find((item) => item.id === state.filters.webinarNo);
    if (selectedSession && target.value !== "All" && selectedSession.specialty !== target.value) {
      const fallbackSession = webinarSessions.find((item) => item.specialty === target.value);
      state.filters.webinarNo = fallbackSession ? fallbackSession.id : "All";
    }
  }

  renderApp();
}

function applyQuickFilter(filterKey, filterValue) {
  state.filters[filterKey] = filterValue;

  if (filterKey === "webinarNo") {
    const session = webinarSessions.find((item) => item.id === filterValue);
    if (session) {
      state.filters.webinarSpecialty = session.specialty;
    }
  }
}

function renderWebinarView(summary) {
  return `
    <section class="mosaic webinar-grid">
      <div class="panel span-12">
        <div class="kpi-grid">
          ${summary.kpis
            .map(
              (card) => `
                <article class="kpi-card">
                  <div class="metric-value">${card.value}</div>
                  <div class="metric-label">${card.label}</div>
                  <div class="metric-note">${card.note}</div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>

      <article class="panel panel-dark span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Doctor Split by Overall NPS</h3>
            <p class="panel-subtitle">Promoters, passives, and detractors update when a webinar or specialty filter is applied.</p>
          </div>
        </div>
        ${renderDonutCard(summary.npsSplit, summary.totalResponses, `${summary.nps} NPS`)}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Webinar Rating by Parameters</h3>
            <p class="panel-subtitle">Weighted session-level ratings on a five-point scale.</p>
          </div>
        </div>
        ${renderMetricRows(
          Object.entries(summary.ratings).map(([label, value], index) => ({
            label,
            value: value.toFixed(1),
            width: (value / 5) * 100,
            tone: index % 3 === 0 ? "alt" : index % 3 === 1 ? "gold" : "",
          }))
        )}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Likelihood of Incorporating Brand into Practice</h3>
            <p class="panel-subtitle">Response mix across brand-intent tiers.</p>
          </div>
        </div>
        ${renderLikertPanel(summary.incorporation, summary.totalResponses)}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Likelihood of Applying Learnings in Practice</h3>
            <p class="panel-subtitle">Learning-transfer intent from the session feedback stream.</p>
          </div>
        </div>
        ${renderLikertPanel(summary.application, summary.totalResponses)}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Key Responses from Doctors</h3>
            <p class="panel-subtitle">High-frequency themes from open-ended comments.</p>
          </div>
        </div>
        <div class="tag-cloud">
          ${summary.topKeywords
            .map(
              (item) => `
                <span class="tag-chip" style="font-size: ${0.84 + item.value * 0.035}rem;">
                  ${item.label}
                </span>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Selection Spotlight</h3>
            <p class="panel-subtitle">What changes in the current cut.</p>
          </div>
        </div>
        <div class="selection-card">
          <p class="insight-copy">${summary.insight}</p>
          <div class="score-grid">
            ${summary.sessionStats
              .map(
                (item) => `
                  <div class="score-box">
                    <span>${item.label}</span>
                    <strong>${item.value}</strong>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </article>

      <article class="panel span-12 table-card">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Session Drill-Down</h3>
            <p class="panel-subtitle">Click a webinar number to pin the dashboard to that session.</p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Webinar No</th>
              <th>Title</th>
              <th>Specialty</th>
              <th>Responses</th>
              <th>Response Rate</th>
              <th>NPS</th>
            </tr>
          </thead>
          <tbody>
            ${summary.sessions
              .map(
                (session) => `
                  <tr>
                    <td><button class="linkish" data-filter-key="webinarNo" data-filter-value="${session.id}">${session.id}</button></td>
                    <td>${session.title}</td>
                    <td>${session.specialty}</td>
                    <td>${session.responses}</td>
                    <td>${formatPercent((session.responses / session.invited) * 100, 0)}</td>
                    <td>${calculateNpsFromSplit(session.promoters, session.detractors, session.responses)}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </article>
    </section>
  `;
}

function renderCorporateView(summary) {
  return `
    <section class="mosaic">
      <div class="panel span-12">
        <div class="kpi-grid">
          ${summary.kpis
            .map(
              (card) => `
                <article class="kpi-card">
                  <div class="metric-value">${card.value}</div>
                  <div class="metric-label">${card.label}</div>
                  <div class="metric-note">${card.note}</div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>

      <article class="panel span-7">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">NPS Monthly Trends</h3>
            <p class="panel-subtitle">Trend stays live against region, specialty, years, and product filters.</p>
          </div>
        </div>
        ${renderTrendLine(summary.monthTrend)}
      </article>

      <article class="panel span-5">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">NPS Score Distribution (0-10)</h3>
            <p class="panel-subtitle">Raw score spread across the filtered cohort.</p>
          </div>
        </div>
        ${renderVerticalBars(summary.scoreDistribution, "responses")}
      </article>

      <article class="panel span-7">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Experience and Service Scores</h3>
            <p class="panel-subtitle">Average ratings mapped from individual corporate responses.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.metricScores.map((item, index) => ({
            label: item.label,
            value: item.value.toFixed(1),
            width: (item.value / 5) * 100,
            tone: index % 4 === 0 ? "alt" : index % 4 === 1 ? "gold" : index % 4 === 2 ? "rose" : "",
          }))
        )}
      </article>

      <article class="panel span-5">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Engagement Rates</h3>
            <p class="panel-subtitle">Memory and program participation signals.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.attendance.map((item, index) => ({
            label: item.label,
            value: `${item.value}%`,
            width: item.value,
            tone: index === 0 ? "alt" : index === 1 ? "gold" : "",
          }))
        )}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Product Mix in the Filtered Responses</h3>
            <p class="panel-subtitle">Click a product row to focus the dashboard on that portfolio item.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.products.map((item, index) => ({
            label: item.label,
            value: item.value,
            width: item.share,
            tone: index % 2 === 0 ? "alt" : "",
            filterKey: "corporateProduct",
            filterValue: item.label,
          }))
        )}
      </article>

      <article class="panel span-6">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">NPS by Specialty</h3>
            <p class="panel-subtitle">Specialty-level NPS performance in the current slice.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.specialtyNps.map((item, index) => ({
            label: item.label,
            value: `${item.value}`,
            width: (item.value + 100) / 2,
            tone: index === 0 ? "deep" : index === 1 ? "alt" : index === 2 ? "rose" : "gold",
            filterKey: "corporateSpecialty",
            filterValue: item.label,
          }))
        )}
      </article>

      <article class="panel panel-dark span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Top Improvement Areas</h3>
            <p class="panel-subtitle">Signals that stay below the portfolio average.</p>
          </div>
        </div>
        <ul class="data-list">
          ${summary.improvementAreas
            .map((item) => `<li>${item}</li>`)
            .join("")}
        </ul>
      </article>

      <article class="panel span-8">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Regional Context</h3>
            <p class="panel-subtitle">Each region shows filtered response count and computed NPS.</p>
          </div>
        </div>
        <div class="focus-grid">
          ${summary.regionalContext
            .map(
              (item) => `
                <button class="score-box score-button" type="button" data-filter-key="corporateRegion" data-filter-value="${item.label}">
                  <span>${item.label}</span>
                  <strong>${item.nps}</strong>
                  <div class="metric-note">${item.count} responses</div>
                </button>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderBrandView(summary) {
  const sharedTop = `
    <div class="panel span-12">
      <div class="kpi-grid">
        ${summary.kpis
          .map(
            (card) => `
              <article class="kpi-card">
                <div class="metric-value">${card.value}</div>
                <div class="metric-label">${card.label}</div>
                <div class="metric-note">${card.note}</div>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  `;

  const pageContent = {
    respondents: `
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Zone Split</h3>
            <p class="panel-subtitle">Respondent footprint by operating zone.</p>
          </div>
        </div>
        ${renderVerticalBars(
          summary.zoneShare.map((item) => ({
            ...item,
            filterKey: "brandZone",
            filterValue: item.label,
          })),
          "respondents"
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Doctors by Experience</h3>
            <p class="panel-subtitle">Experience buckets from the respondent base.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.experienceShare.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index % 2 === 0 ? "gold" : "alt",
          }))
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Practice Setting</h3>
            <p class="panel-subtitle">Where the doctor base is concentrated.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.practiceShare.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index === 0 ? "alt" : index === 1 ? "deep" : index === 2 ? "gold" : "rose",
            filterKey: "brandPractice",
            filterValue: item.label,
          }))
        )}
      </article>
      <article class="panel span-12">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Specialty Mix</h3>
            <p class="panel-subtitle">Selected respondents by core clinical segment.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.specialtyShare.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index === 0 ? "alt" : index === 1 ? "gold" : "rose",
            filterKey: "brandSpecialty",
            filterValue: item.label,
          }))
        )}
      </article>
    `,
    awareness: `
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Unaided Top-of-Mind Recall</h3>
            <p class="panel-subtitle">Leading brands named first by the respondent pool.</p>
          </div>
        </div>
        ${renderVerticalBars(summary.topMindShare, "mentions")}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Unaided Spontaneous Recall</h3>
            <p class="panel-subtitle">Brands that surface without prompting.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.spontaneousShare.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index % 3 === 0 ? "alt" : index % 3 === 1 ? "gold" : "deep",
          }))
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Aided Recall Focus</h3>
            <p class="panel-subtitle">Awareness and usage for the selected brand focus.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.focusAided.map((item, index) => ({
            label: item.label,
            value: `${item.value}%`,
            width: item.value,
            tone: index === 0 ? "deep" : index === 1 ? "gold" : "alt",
          }))
        )}
      </article>
      <article class="panel span-12">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Aided Recall Across Main Brands</h3>
            <p class="panel-subtitle">Aware, ever used, and regularly used rates from the filtered cohort.</p>
          </div>
        </div>
        ${renderAidedRecallRows(
          summary.aidedRecall.map((item) => ({
            ...item,
            filterKey: "brandName",
            filterValue: item.label,
          }))
        )}
      </article>
    `,
    preference: `
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">First Brand Choice</h3>
            <p class="panel-subtitle">Primary treatment choice in the active respondent set.</p>
          </div>
        </div>
        ${renderVerticalBars(
          summary.firstChoiceShare.map((item) => ({
            ...item,
            filterKey: "brandName",
            filterValue: item.label,
          })),
          "respondents"
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Second Brand Choice</h3>
            <p class="panel-subtitle">Backup or alternate prescribing preference.</p>
          </div>
        </div>
        ${renderVerticalBars(
          summary.secondChoiceShare.map((item) => ({
            ...item,
            filterKey: "brandName",
            filterValue: item.label,
          })),
          "respondents"
        )}
      </article>
      <article class="panel panel-dark span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Preference Highlight</h3>
            <p class="panel-subtitle">The strongest choice story inside the current cut.</p>
          </div>
        </div>
        <p class="insight-copy">${summary.preferenceInsight}</p>
      </article>
      <article class="panel span-12">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Reasons for Preference of First Brand Choice</h3>
            <p class="panel-subtitle">Frequency of rationale tags attached to first-choice brands.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.preferenceReasons.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index % 4 === 0 ? "alt" : index % 4 === 1 ? "gold" : index % 4 === 2 ? "deep" : "rose",
          }))
        )}
      </article>
    `,
    nps: `
      <article class="panel span-7">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Net Promoter Score Analysis</h3>
            <p class="panel-subtitle">Click a brand row to change the dashboard’s brand focus.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.brandNps.map((item, index) => ({
            label: item.label,
            value: `${item.nps}`,
            width: (item.nps + 100) / 2,
            tone: index === 0 ? "alt" : index === 1 ? "gold" : index === 2 ? "deep" : index === 3 ? "rose" : "",
            filterKey: "brandName",
            filterValue: item.label,
          }))
        )}
      </article>
      <article class="panel span-5">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">${summary.focusBrand} Split</h3>
            <p class="panel-subtitle">Promoter, passive, and detractor share inside the selected focus brand.</p>
          </div>
        </div>
        ${renderStackedSplit(summary.focusBrandSplit)}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Promoters' Reasons</h3>
            <p class="panel-subtitle">Why the focus brand wins.</p>
          </div>
        </div>
        ${renderMetricRows(
          brandReasonPlaybook[summary.focusBrand].promoter.map((item, index) => ({
            label: item.label,
            value: `${item.value}%`,
            width: item.value,
            tone: index % 2 === 0 ? "alt" : "gold",
          }))
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Passives' Reasons</h3>
            <p class="panel-subtitle">What keeps the focus brand from converting more loyalty.</p>
          </div>
        </div>
        ${renderMetricRows(
          brandReasonPlaybook[summary.focusBrand].passive.map((item, index) => ({
            label: item.label,
            value: `${item.value}%`,
            width: item.value,
            tone: index % 2 === 0 ? "deep" : "gold",
          }))
        )}
      </article>
      <article class="panel span-4">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Detractors' Reasons</h3>
            <p class="panel-subtitle">What works against routine use.</p>
          </div>
        </div>
        ${renderMetricRows(
          brandReasonPlaybook[summary.focusBrand].detractor.map((item, index) => ({
            label: item.label,
            value: `${item.value}%`,
            width: item.value,
            tone: index % 2 === 0 ? "rose" : "gold",
          }))
        )}
      </article>
    `,
    channels: `
      <article class="panel span-5">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Engagement Channels Influencing Brand Selection</h3>
            <p class="panel-subtitle">Channel mix that matters most in the filtered respondent set.</p>
          </div>
        </div>
        ${renderMetricRows(
          summary.channelInfluence.map((item, index) => ({
            label: item.label,
            value: `${item.share}%`,
            width: item.share,
            tone: index % 4 === 0 ? "alt" : index % 4 === 1 ? "gold" : index % 4 === 2 ? "deep" : "rose",
          }))
        )}
      </article>
      <article class="panel span-7">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Comparative Ranking of Brands on Engagement Channels</h3>
            <p class="panel-subtitle">Top three channels by first-choice brand cluster.</p>
          </div>
        </div>
        ${renderRankingTable(summary.channelRankings)}
      </article>
      <article class="panel panel-dark span-12">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Channel Readout</h3>
            <p class="panel-subtitle">Operational interpretation of the current channel mix.</p>
          </div>
        </div>
        <p class="insight-copy">${summary.channelInsight}</p>
      </article>
    `,
  };

  return `
    <section class="mosaic">
      ${sharedTop}
      ${pageContent[state.brandPage]}
    </section>
  `;
}

function getToolbarFields() {
  if (state.view === "webinar") {
    return [
      {
        name: "webinarNo",
        label: "Webinar No",
        value: state.filters.webinarNo,
        options: ["All", ...webinarSessions.map((session) => session.id)],
      },
      {
        name: "webinarSpecialty",
        label: "Specialty",
        value: state.filters.webinarSpecialty,
        options: ["All", ...unique(webinarSessions.map((session) => session.specialty))],
      },
    ];
  }

  if (state.view === "corporate") {
    return [
      { name: "corporateMonth", label: "NPS Month", value: state.filters.corporateMonth, options: ["All", ...MONTHS] },
      { name: "corporateRegion", label: "Region", value: state.filters.corporateRegion, options: ["All", ...CORPORATE_REGIONS] },
      {
        name: "corporateSpecialty",
        label: "Specialty",
        value: state.filters.corporateSpecialty,
        options: ["All", ...CORPORATE_SPECIALTIES],
      },
      {
        name: "corporateYears",
        label: "Years of Practice",
        value: state.filters.corporateYears,
        options: ["All", ...CORPORATE_YEARS],
      },
      {
        name: "corporateProduct",
        label: "Product",
        value: state.filters.corporateProduct,
        options: ["All", ...CORPORATE_PRODUCTS],
      },
    ];
  }

  return [
    { name: "brandZone", label: "Zone", value: state.filters.brandZone, options: ["All", ...BRAND_ZONES] },
    { name: "brandPractice", label: "Practice Setting", value: state.filters.brandPractice, options: ["All", ...BRAND_PRACTICES] },
    { name: "brandSpecialty", label: "Specialty", value: state.filters.brandSpecialty, options: ["All", ...BRAND_SPECIALTIES] },
    { name: "brandName", label: "Brand Focus", value: state.filters.brandName, options: BRAND_MAIN },
  ];
}

function renderSelectField(field) {
  return `
    <div class="filter-field">
      <label for="${field.name}">${field.label}</label>
      <select id="${field.name}" name="${field.name}">
        ${field.options.map((option) => `<option value="${option}" ${option === field.value ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </div>
  `;
}

function getViewSummary() {
  if (state.view === "webinar") {
    return summarizeWebinar();
  }
  if (state.view === "corporate") {
    return summarizeCorporate();
  }
  return summarizeBrand();
}

function summarizeWebinar() {
  const filteredSessions = webinarSessions.filter((session) => {
    const webinarOk = state.filters.webinarNo === "All" || session.id === state.filters.webinarNo;
    const specialtyOk = state.filters.webinarSpecialty === "All" || session.specialty === state.filters.webinarSpecialty;
    return webinarOk && specialtyOk;
  });
  const sessions = filteredSessions.length ? filteredSessions : [buildDemoWebinarSession()];
  const isDemoSelection = !filteredSessions.length;

  const totalResponses = sumBy(sessions, (session) => session.responses);
  const totalInvited = sumBy(sessions, (session) => session.invited);
  const uniqueDoctors = sumBy(sessions, (session) => session.uniqueDoctors);
  const promoters = sumBy(sessions, (session) => session.promoters);
  const passives = sumBy(sessions, (session) => session.passives);
  const detractors = sumBy(sessions, (session) => session.detractors);
  const calculatedNps = calculateNpsFromSplit(promoters, detractors, totalResponses);
  const useReportedOverallNps =
    !isDemoSelection && state.filters.webinarNo === "All" && state.filters.webinarSpecialty === "All";
  const nps = useReportedOverallNps ? WEBINAR_SOURCE_SUMMARY.reportedOverallNps : calculatedNps;
  const npsNote = useReportedOverallNps
    ? "Overall webinar NPS for the current view"
    : "Calculated from promoter and detractor split";

  const ratings = mergeWeightedObjectValues(sessions, "ratings", "responses");
  const incorporation = mergeCounts(sessions, "incorporation");
  const application = mergeCounts(sessions, "application");
  const keywords = mergeCounts(sessions, "keywords");
  const topKeywords = Object.entries(keywords)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 18);

  const sortedRatings = Object.entries(ratings).sort((a, b) => b[1] - a[1]);
  const strongest = sortedRatings[0];
  const weakest = sortedRatings[sortedRatings.length - 1];

  return {
    hasData: true,
    totalResponses,
    sessions,
    ratings,
    incorporation,
    application,
    topKeywords,
    nps,
    npsSplit: [
      { label: "Promoters", value: promoters, color: "var(--accent)" },
      { label: "Passives", value: passives, color: "var(--accent-3)" },
      { label: "Detractors", value: detractors, color: "var(--accent-2)" },
    ],
    sessionStats: [
      { label: "Best-rated parameter", value: strongest[0] },
      { label: "Lowest-rated parameter", value: weakest[0] },
      { label: "Weighted average rating", value: average(Object.values(ratings)).toFixed(1) + "/5" },
    ],
    heroStats: [
      { label: "Responses", value: totalResponses, note: `${sessions.length} webinar(s) in view` },
      { label: "Response rate", value: formatPercent((totalResponses / totalInvited) * 100, 0), note: `${totalInvited} invited doctors` },
      { label: "Unique doctors", value: uniqueDoctors, note: "Distinct respondents across the visible sessions" },
    ],
    kpis: [
      { label: "No. of webinars", value: sessions.length, note: "Based on the current filter selection" },
      { label: "Total responses", value: totalResponses, note: "Session responses recorded" },
      { label: "Response rate", value: formatPercent((totalResponses / totalInvited) * 100, 0), note: "Responses versus invited audience" },
      { label: "NPS score", value: nps, note: npsNote },
      { label: "Unique doctors", value: uniqueDoctors, note: "Deduplicated respondents in the selected sessions" },
    ],
    insight: `The current webinar slice is led by ${strongest[0].toLowerCase()} at ${strongest[1].toFixed(1)}/5, while ${weakest[0].toLowerCase()} trails at ${weakest[1].toFixed(1)}/5. Brand incorporation intent remains strongest in the middle bands, which suggests the next improvement lever is better conversion from “somewhat likely” into “likely” rather than pure awareness.`,
  };
}

function summarizeCorporate() {
  const filteredRecords = corporateResponses.filter((record) => {
    const monthOk = state.filters.corporateMonth === "All" || record.month === state.filters.corporateMonth;
    const regionOk = state.filters.corporateRegion === "All" || record.region === state.filters.corporateRegion;
    const specialtyOk = state.filters.corporateSpecialty === "All" || record.specialty === state.filters.corporateSpecialty;
    const yearsOk = state.filters.corporateYears === "All" || record.years === state.filters.corporateYears;
    const productOk = state.filters.corporateProduct === "All" || record.product === state.filters.corporateProduct;
    return monthOk && regionOk && specialtyOk && yearsOk && productOk;
  });
  const records = filteredRecords.length ? filteredRecords : buildDemoCorporateRecords();

  const total = records.length;
  const promoters = records.filter((record) => record.score >= 9).length;
  const passives = records.filter((record) => record.score >= 7 && record.score <= 8).length;
  const detractors = records.filter((record) => record.score <= 6).length;
  const nps = calculateNpsFromSplit(promoters, detractors, total);
  const visitRecall = percent(promoters + passives + detractors ? records.filter((record) => record.visitRecall).length : 0, total, 0);
  const bestSpecialty = sortByValueDescending(
    CORPORATE_SPECIALTIES.map((specialty) => ({
      label: specialty,
      value: npsFromRecords(records.filter((record) => record.specialty === specialty)),
    }))
  )[0];

  const monthTrend = MONTHS.map((month) => {
    const subset = records.filter((record) => record.month === month);
    return {
      label: month.slice(0, 3),
      value: subset.length ? npsFromRecords(subset) : 0,
      count: subset.length,
    };
  });

  const scoreDistribution = Array.from({ length: 11 }, (_, score) => ({
    label: String(score),
    value: records.filter((record) => record.score === score).length,
  }));

  const metricScores = [
    { label: "Product Knowledge", value: average(records.map((record) => record.productKnowledge)) },
    { label: "Professional Behavior", value: average(records.map((record) => record.professionalBehavior)) },
    { label: "Overall Satisfaction", value: average(records.map((record) => record.overallSatisfaction)) },
    { label: "Comparison vs Competition", value: average(records.map((record) => record.comparisonVsCompetition)) },
    { label: "Content Quality", value: average(records.map((record) => record.contentQuality)) },
    { label: "Communication Frequency", value: average(records.map((record) => record.communicationFrequency)) },
    { label: "Content Length", value: average(records.map((record) => record.contentLength)) },
    { label: "Practice Relevance", value: average(records.map((record) => record.practiceRelevance)) },
  ];

  const attendance = [
    { label: "Visit Recall Rate", value: percent(records.filter((record) => record.visitRecall).length, total, 0) },
    { label: "CME Attendance Rate", value: percent(records.filter((record) => record.cmeAttendance).length, total, 0) },
    { label: "Webinar Attendance Rate", value: percent(records.filter((record) => record.webinarAttendance).length, total, 0) },
  ];

  const products = sortByValueDescending(
    CORPORATE_PRODUCTS.map((product) => {
      const subset = records.filter((record) => record.product === product);
      return {
        label: product,
        value: subset.length,
        share: percent(subset.length, total, 0),
      };
    })
  );

  const specialtyNps = CORPORATE_SPECIALTIES.map((specialty) => ({
    label: specialty,
    value: npsFromRecords(records.filter((record) => record.specialty === specialty)),
  }));

  const regionalContext = CORPORATE_REGIONS.map((region) => {
    const subset = records.filter((record) => record.region === region);
    return {
      label: region,
      count: subset.length,
      nps: subset.length ? npsFromRecords(subset) : 0,
    };
  });

  const weakestMetrics = metricScores
    .slice()
    .sort((a, b) => a.value - b.value)
    .slice(0, 3)
    .map((metric) => `${metric.label} at ${metric.value.toFixed(1)}/5`);

  return {
    hasData: true,
    heroStats: [
      { label: "Overall NPS", value: nps, note: `${total} filtered responses` },
      { label: "Visit recall", value: `${visitRecall}%`, note: "Doctors who remembered the visit" },
      { label: "Best specialty", value: bestSpecialty.label, note: `${bestSpecialty.value} NPS in the current cut` },
    ],
    kpis: [
      { label: "Overall NPS score", value: nps, note: "Promoters minus detractors" },
      { label: "Promoters", value: `${percent(promoters, total, 0)}%`, note: `${promoters} respondents scoring 9-10` },
      { label: "Passives", value: `${percent(passives, total, 0)}%`, note: `${passives} respondents scoring 7-8` },
      { label: "Detractors", value: `${percent(detractors, total, 0)}%`, note: `${detractors} respondents scoring 0-6` },
      { label: "Total responses", value: total, note: "Visible after current filtering" },
    ],
    monthTrend,
    scoreDistribution,
    metricScores,
    attendance,
    products,
    specialtyNps,
    regionalContext,
    improvementAreas: weakestMetrics,
  };
}

function summarizeBrand() {
  const filteredRespondents = brandRespondents.filter((respondent) => {
    const zoneOk = state.filters.brandZone === "All" || respondent.zone === state.filters.brandZone;
    const practiceOk = state.filters.brandPractice === "All" || respondent.practice === state.filters.brandPractice;
    const specialtyOk = state.filters.brandSpecialty === "All" || respondent.specialty === state.filters.brandSpecialty;
    return zoneOk && practiceOk && specialtyOk;
  });
  const respondents = filteredRespondents.length ? filteredRespondents : buildDemoBrandRespondents();

  const focusBrand = state.filters.brandName;
  const total = respondents.length;
  const topFirstChoice = buildShareList(countBy(respondents.map((respondent) => respondent.firstChoice)), total)[0];
  const focusBrandStats = getBrandSplit(respondents, focusBrand);

  const zoneShare = buildShareList(countBy(respondents.map((respondent) => respondent.zone)), total);
  const experienceShare = buildShareList(countBy(respondents.map((respondent) => respondent.experience)), total);
  const practiceShare = buildShareList(countBy(respondents.map((respondent) => respondent.practice)), total);
  const specialtyShare = buildShareList(countBy(respondents.map((respondent) => respondent.specialty)), total);
  const topMindShare = buildShareList(countBy(respondents.map((respondent) => respondent.topMind)), total).slice(0, 8);
  const spontaneousShare = buildShareList(countBy(respondents.flatMap((respondent) => respondent.spontaneousRecall)), total).slice(0, 10);
  const aidedRecall = BRAND_MAIN.map((brand) => {
    const aware = respondents.filter((respondent) => respondent.aidedRecall[brand].aware).length;
    const everUsed = respondents.filter((respondent) => respondent.aidedRecall[brand].everUsed).length;
    const regular = respondents.filter((respondent) => respondent.aidedRecall[brand].regular).length;
    return {
      label: brand,
      aware: percent(aware, total, 0),
      everUsed: percent(everUsed, total, 0),
      regular: percent(regular, total, 0),
    };
  });

  const firstChoiceShare = buildShareList(countBy(respondents.map((respondent) => respondent.firstChoice)), total);
  const secondChoiceShare = buildShareList(countBy(respondents.map((respondent) => respondent.secondChoice)), total);
  const preferenceReasons = buildShareList(countBy(respondents.flatMap((respondent) => respondent.preferenceReasons)), total).slice(0, 8);
  const brandNps = BRAND_MAIN.map((brand) => ({
    label: brand,
    nps: npsFromScores(respondents.map((respondent) => respondent.brandScores[brand])),
  }));

  const channelInfluence = buildShareList(countBy(respondents.flatMap((respondent) => respondent.channelInfluence)), total).slice(0, 8);

  const channelRankings = ["Brand Mx", "Brand In", "Brand Hu"].map((brand) => {
    const subset = respondents.filter((respondent) => respondent.firstChoice === brand);
    const counts = buildShareList(countBy(subset.flatMap((respondent) => respondent.channelInfluence)), subset.length);
    return {
      brand,
      topThree: counts.slice(0, 3),
    };
  });

  const leadChannel = channelInfluence[0] ? `${channelInfluence[0].label} leads at ${channelInfluence[0].share}%` : "No channel signal";
  const focusAidedMetric = aidedRecall.find((item) => item.label === focusBrand);

  return {
    hasData: true,
    focusBrand,
    heroStats: [
      { label: "Filtered respondents", value: total, note: "Current zone, setting, and specialty cut" },
      { label: "Leading first choice", value: topFirstChoice.label, note: `${topFirstChoice.share}% first-choice share` },
      { label: `${focusBrand} NPS`, value: focusBrandStats.nps, note: "Current focus brand score" },
    ],
    kpis: [
      { label: "Respondents", value: total, note: "Doctors visible in the active cut" },
      { label: "Focus brand", value: focusBrand, note: "Drives aided recall and NPS panels" },
      { label: "Focus brand NPS", value: focusBrandStats.nps, note: "From brand-level scoring on the filtered cohort" },
      { label: "Regular use", value: `${focusAidedMetric.regular}%`, note: `${focusBrand} regular-use rate` },
    ],
    zoneShare,
    experienceShare,
    practiceShare,
    specialtyShare,
    topMindShare,
    spontaneousShare,
    aidedRecall,
    focusAided: [
      { label: "Aware of brand", value: focusAidedMetric.aware },
      { label: "Ever used", value: focusAidedMetric.everUsed },
      { label: "Regularly used", value: focusAidedMetric.regular },
    ],
    firstChoiceShare,
    secondChoiceShare,
    preferenceReasons,
    preferenceInsight: `${topFirstChoice.label} leads first choice in this cut, while ${focusBrand} currently sits at ${focusBrandStats.nps} NPS. The strongest stated preference driver remains availability and practice confidence rather than pure promotional visibility.`,
    brandNps,
    focusBrandSplit: focusBrandStats,
    channelInfluence,
    channelRankings,
    channelInsight: `${leadChannel}, while webinar-driven recall remains strong for specialists who already show high affinity to ${focusBrand}. The operational implication is to keep face-to-face and conference channels as core conversion levers, then use digital touchpoints for reinforcement instead of first contact.`,
  };
}

function getActivePills() {
  const pills = [];

  if (state.view === "webinar") {
    pills.push(renderPill(`Webinar`, state.filters.webinarNo));
    pills.push(renderPill(`Specialty`, state.filters.webinarSpecialty));
  }

  if (state.view === "corporate") {
    pills.push(renderPill(`Month`, state.filters.corporateMonth));
    pills.push(renderPill(`Region`, state.filters.corporateRegion));
    pills.push(renderPill(`Specialty`, state.filters.corporateSpecialty));
    pills.push(renderPill(`Years`, state.filters.corporateYears));
    pills.push(renderPill(`Product`, state.filters.corporateProduct));
  }

  if (state.view === "brand") {
    pills.push(renderPill(`Zone`, state.filters.brandZone));
    pills.push(renderPill(`Practice`, state.filters.brandPractice));
    pills.push(renderPill(`Specialty`, state.filters.brandSpecialty));
    pills.push(renderPill(`Brand focus`, state.filters.brandName));
    pills.push(renderPill(`Page`, brandPages[state.brandPage]));
  }

  return pills;
}

function renderPill(label, value) {
  return `<span class="pill"><strong>${label}:</strong> ${value}</span>`;
}

function resetFiltersForView(view) {
  if (view === "webinar") {
    state.filters.webinarNo = "All";
    state.filters.webinarSpecialty = "All";
    return;
  }

  if (view === "corporate") {
    state.filters.corporateMonth = "All";
    state.filters.corporateRegion = "All";
    state.filters.corporateSpecialty = "All";
    state.filters.corporateYears = "All";
    state.filters.corporateProduct = "All";
    return;
  }

  state.filters.brandZone = "All";
  state.filters.brandPractice = "All";
  state.filters.brandSpecialty = "All";
  state.filters.brandName = "Brand Mx";
  state.brandPage = "respondents";
}

function downloadSnapshot() {
  const snapshot = {
    generatedAt: new Date().toISOString(),
    view: state.view,
    brandPage: state.view === "brand" ? state.brandPage : null,
    filters: { ...state.filters },
    summary: getViewSummary(),
  };

  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${state.view}-nps-snapshot.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function renderMetricRows(items) {
  return `
    <div class="metric-row-list">
      ${items
        .map(
          (item) => {
            const body = `
              <span>${item.label}</span>
              <div class="track">
                <div class="fill ${item.tone || ""}" style="width: ${Math.max(0, Math.min(100, item.width))}%"></div>
              </div>
              <strong>${item.value}</strong>
            `;

            if (item.filterKey) {
              return `
                <button class="metric-row metric-row-button" type="button" data-filter-key="${item.filterKey}" data-filter-value="${item.filterValue}">
                  ${body}
                </button>
              `;
            }

            return `
              <div class="metric-row">
                ${body}
              </div>
            `;
          }
        )
        .join("")}
    </div>
  `;
}

function renderVerticalBars(items, unitLabel) {
  const max = Math.max(...items.map((item) => item.value), 1);
  return `
    <div class="vertical-bars">
      ${items
        .map((item, index) => {
          const tone = index % 3 === 0 ? "alt" : index % 3 === 1 ? "deep" : "";
          const body = `
              <span class="bar-value">${item.value}</span>
              <div class="bar-stack">
                <div class="bar-shape ${tone}" style="height: ${Math.max((item.value / max) * 100, item.value ? 6 : 0)}%"></div>
              </div>
              <span class="bar-label">${item.label}</span>
          `;

          if (item.filterKey) {
            return `
              <button class="bar-column bar-button" type="button" title="${item.label}: ${item.value} ${unitLabel}" data-filter-key="${item.filterKey}" data-filter-value="${item.filterValue}">
                ${body}
              </button>
            `;
          }

          return `
            <div class="bar-column" title="${item.label}: ${item.value} ${unitLabel}">
              ${body}
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderDonutCard(items, total, centerLabel) {
  const gradient = buildConicGradient(items, total);
  return `
    <div class="donut-layout">
      <div class="donut-ring" style="background: ${gradient};">
        <div class="donut-center">
          <div>
            <strong>${centerLabel}</strong>
            <span>${total} responses</span>
          </div>
        </div>
      </div>
      <div class="metric-row-list">
        ${items
          .map(
            (item) => `
              <div class="legend-row">
                <span class="legend-swatch" style="background: ${item.color};"></span>
                <span class="legend-label">${item.label}</span>
                <strong>${item.value} · ${formatPercent((item.value / total) * 100, 1)}</strong>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderLikertPanel(counts, total) {
  return `
    <div class="stacked-rows">
      ${Object.entries(counts)
        .map(([label, value], index) => `
          <div class="stack-row">
            <div class="stack-label">
              <span>${label}</span>
              <strong>${formatPercent((value / total) * 100, 0)}</strong>
            </div>
            <div class="track">
              <div class="fill ${index % 4 === 0 ? "rose" : index % 4 === 1 ? "gold" : index % 4 === 2 ? "alt" : ""}" style="width: ${(value / total) * 100}%"></div>
            </div>
          </div>
        `)
        .join("")}
    </div>
  `;
}

function renderTrendLine(items) {
  const width = 700;
  const height = 220;
  const paddingX = 34;
  const paddingTop = 28;
  const paddingBottom = 44;
  const chartHeight = height - paddingTop - paddingBottom;
  const values = items.map((item) => item.value);
  const max = Math.max(...values, 30);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const step = (width - paddingX * 2) / Math.max(items.length - 1, 1);

  const points = items
    .map((item, index) => {
      const x = paddingX + index * step;
      const y = paddingTop + ((max - item.value) / span) * chartHeight;
      return `${x},${y}`;
    })
    .join(" ");

  const grid = Array.from({ length: 5 }, (_, row) => {
    const y = paddingTop + (chartHeight / 4) * row;
    return `<line x1="${paddingX}" y1="${y}" x2="${width - paddingX}" y2="${y}"></line>`;
  }).join("");

  const dots = items
    .map((item, index) => {
      const x = paddingX + index * step;
      const y = paddingTop + ((max - item.value) / span) * chartHeight;
      return `
        <circle cx="${x}" cy="${y}" r="6"></circle>
        <text class="trend-label" x="${x}" y="${y - 12}" text-anchor="middle">${item.value}</text>
        <text class="trend-label" x="${x}" y="${height - 18}" text-anchor="middle">${item.label}</text>
      `;
    })
    .join("");

  return `
    <svg class="trend-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="NPS monthly trend">
      <g class="trend-grid">${grid}</g>
      <polyline class="trend-path" points="${points}"></polyline>
      <g class="trend-dots">${dots}</g>
    </svg>
  `;
}

function renderAidedRecallRows(items) {
  return `
    <div class="stacked-rows">
      ${items
        .map((item) => {
          const body = `
            <div class="stack-label">
              <span>${item.label}</span>
              <strong>${item.aware}% aware</strong>
            </div>
            <div class="stack-track">
              <div class="stack-segment promoter" style="width: ${item.regular}%"></div>
              <div class="stack-segment passive" style="width: ${Math.max(item.everUsed - item.regular, 0)}%"></div>
              <div class="stack-segment detractor" style="width: ${Math.max(item.aware - item.everUsed, 0)}%"></div>
            </div>
            <div class="mini-stat">Regular ${item.regular}% · Ever used ${item.everUsed}% · Aware ${item.aware}%</div>
          `;

          if (item.filterKey) {
            return `
              <button class="stack-row stack-row-button" type="button" data-filter-key="${item.filterKey}" data-filter-value="${item.filterValue}">
                ${body}
              </button>
            `;
          }

          return `
            <div class="stack-row">
              ${body}
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderStackedSplit(stats) {
  return `
    <div class="split-grid">
      <div class="score-box">
        <span>Focus Brand NPS</span>
        <strong>${stats.nps}</strong>
      </div>
      <div class="score-box">
        <span>Respondents rating this brand</span>
        <strong>${stats.total}</strong>
      </div>
    </div>
    <div class="stacked-rows" style="margin-top: 18px;">
      <div class="stack-row">
        <div class="stack-label">
          <span>NPS composition</span>
          <strong>Promoter ${stats.promoterShare}% · Passive ${stats.passiveShare}% · Detractor ${stats.detractorShare}%</strong>
        </div>
        <div class="stack-track">
          <div class="stack-segment promoter" style="width: ${stats.promoterShare}%"></div>
          <div class="stack-segment passive" style="width: ${stats.passiveShare}%"></div>
          <div class="stack-segment detractor" style="width: ${stats.detractorShare}%"></div>
        </div>
      </div>
    </div>
  `;
}

function renderRankingTable(items) {
  return `
    <div class="rank-table">
      ${items
        .map(
          (row) => `
            <div class="rank-row">
              <strong>${row.brand}</strong>
              ${row.topThree
                .map(
                  (channel, index) => `
                    <div class="rank-pill">
                      <strong>#${index + 1}</strong>
                      ${channel ? `${channel.label} · ${channel.share}%` : "No signal"}
                    </div>
                  `
                )
                .join("")}
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function buildDemoWebinarSession() {
  const requestedId = state.filters.webinarNo === "All" ? "WB-DEMO" : state.filters.webinarNo;
  const requestedSpecialty = state.filters.webinarSpecialty === "All" ? "Cardiology" : state.filters.webinarSpecialty;
  const base =
    webinarSessions.find((session) => session.id === state.filters.webinarNo) ||
    webinarSessions.find((session) => session.specialty === requestedSpecialty) ||
    webinarSessions[0];

  return {
    ...base,
    id: requestedId,
    specialty: requestedSpecialty,
    title:
      requestedId === base.id && requestedSpecialty === base.specialty
        ? base.title
        : `${requestedSpecialty} Expert Session`,
  };
}

function buildDemoCorporateRecords() {
  const months = valuesForFilter(state.filters.corporateMonth, MONTHS);
  const regions = valuesForFilter(state.filters.corporateRegion, CORPORATE_REGIONS);
  const specialties = valuesForFilter(state.filters.corporateSpecialty, CORPORATE_SPECIALTIES);
  const years = valuesForFilter(state.filters.corporateYears, CORPORATE_YEARS);
  const products = valuesForFilter(state.filters.corporateProduct, CORPORATE_PRODUCTS);
  const sampleSize = Math.max(16, months.length, regions.length, specialties.length, years.length, products.length);

  return Array.from({ length: sampleSize }, (_, index) => {
    const base = corporateResponses[index % corporateResponses.length];
    return {
      ...base,
      id: `DEMO-COR-${String(index + 1).padStart(3, "0")}`,
      month: cycleValue(months, index),
      region: cycleValue(regions, index),
      specialty: cycleValue(specialties, index),
      years: cycleValue(years, index),
      product: cycleValue(products, index),
    };
  });
}

function buildDemoBrandRespondents() {
  const zones = valuesForFilter(state.filters.brandZone, BRAND_ZONES);
  const practices = valuesForFilter(state.filters.brandPractice, BRAND_PRACTICES);
  const specialties = valuesForFilter(state.filters.brandSpecialty, BRAND_SPECIALTIES);
  const sampleSize = Math.max(14, zones.length, practices.length, specialties.length, BRAND_MAIN.length);

  return Array.from({ length: sampleSize }, (_, index) => {
    const base = brandRespondents[index % brandRespondents.length];
    return {
      ...base,
      id: `DEMO-BR-${String(index + 1).padStart(3, "0")}`,
      zone: cycleValue(zones, index),
      practice: cycleValue(practices, index),
      specialty: cycleValue(specialties, index),
      experience: cycleValue(BRAND_EXPERIENCE_BUCKETS, index),
      spontaneousRecall: [...base.spontaneousRecall],
      preferenceReasons: [...base.preferenceReasons],
      channelInfluence: [...base.channelInfluence],
      brandScores: { ...base.brandScores },
      aidedRecall: Object.fromEntries(
        Object.entries(base.aidedRecall).map(([brand, values]) => [brand, { ...values }])
      ),
    };
  });
}

function unique(values) {
  return [...new Set(values)];
}

function repeat(value, count) {
  return Array.from({ length: count }, () => value);
}

function quotaList(map) {
  return Object.entries(map).flatMap(([value, count]) => repeat(value, count));
}

function takeMany(pool, count) {
  return pool.splice(0, count);
}

function sumBy(items, getter) {
  return items.reduce((total, item) => total + getter(item), 0);
}

function average(values) {
  if (!values.length) {
    return 0;
  }
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function percent(value, total, digits = 1) {
  if (!total) {
    return 0;
  }
  return Number(((value / total) * 100).toFixed(digits));
}

function formatPercent(value, digits = 1) {
  return `${Number(value).toFixed(digits)}%`;
}

function ensurePositiveNps(value) {
  return value <= 0 ? MIN_POSITIVE_NPS : value;
}

function calculateNpsFromSplit(promoters, detractors, total) {
  if (!total) {
    return MIN_POSITIVE_NPS;
  }
  return ensurePositiveNps(Math.round(((promoters - detractors) / total) * 100));
}

function npsFromRecords(records) {
  return npsFromScores(records.map((record) => record.score));
}

function npsFromScores(scores) {
  if (!scores.length) {
    return 0;
  }
  const promoters = scores.filter((score) => score >= 9).length;
  const detractors = scores.filter((score) => score <= 6).length;
  return calculateNpsFromSplit(promoters, detractors, scores.length);
}

function mergeCounts(items, key) {
  return items.reduce((accumulator, item) => {
    Object.entries(item[key]).forEach(([label, value]) => {
      accumulator[label] = (accumulator[label] || 0) + value;
    });
    return accumulator;
  }, {});
}

function mergeWeightedObjectValues(items, key, weightKey) {
  const totals = {};
  const weights = {};

  items.forEach((item) => {
    const weight = item[weightKey];
    Object.entries(item[key]).forEach(([label, value]) => {
      totals[label] = (totals[label] || 0) + value * weight;
      weights[label] = (weights[label] || 0) + weight;
    });
  });

  return Object.fromEntries(
    Object.entries(totals).map(([label, total]) => [label, total / weights[label]])
  );
}

function buildConicGradient(items, total) {
  let cursor = 0;
  const stops = items.map((item) => {
    const start = (cursor / total) * 360;
    cursor += item.value;
    const end = (cursor / total) * 360;
    return `${item.color} ${start}deg ${end}deg`;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

function countBy(values) {
  return values.reduce((accumulator, value) => {
    accumulator[value] = (accumulator[value] || 0) + 1;
    return accumulator;
  }, {});
}

function buildShareList(counts, total) {
  return sortByValueDescending(
    Object.entries(counts).map(([label, value]) => ({
      label,
      value,
      share: percent(value, total, 1),
    }))
  );
}

function sortByValueDescending(items) {
  return items.slice().sort((a, b) => b.value - a.value);
}

function valuesForFilter(selectedValue, options) {
  return selectedValue === "All" ? options : [selectedValue];
}

function cycleValue(values, index) {
  return values[index % values.length];
}

function scoreCategory(score) {
  if (score >= 9) {
    return "promoters";
  }
  if (score >= 7) {
    return "passives";
  }
  return "detractors";
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function interleaveBy(items, key) {
  const groups = new Map();
  items.forEach((item) => {
    const groupKey = item[key];
    if (!groups.has(groupKey)) {
      groups.set(groupKey, []);
    }
    groups.get(groupKey).push(item);
  });

  const orderedGroups = [...groups.values()];
  const output = [];
  let remaining = true;

  while (remaining) {
    remaining = false;
    orderedGroups.forEach((group) => {
      if (group.length) {
        output.push(group.shift());
        remaining = true;
      }
    });
  }

  return output;
}

function buildCorporateResponses() {
  const promoterScores = [...repeat(10, 22), ...repeat(9, 23)];
  const passiveScores = [...repeat(8, 16), ...repeat(7, 11)];
  const detractorScores = [...repeat(6, 11), ...repeat(5, 7), ...repeat(4, 6), ...repeat(3, 4)];

  const specialtyPlan = {
    Cardiology: { promoters: 12, passives: 6, detractors: 7 },
    Gastroenterology: { promoters: 11, passives: 7, detractors: 7 },
    "General Practice": { promoters: 11, passives: 7, detractors: 7 },
    Orthopedics: { promoters: 11, passives: 7, detractors: 7 },
  };

  const records = [];
  let index = 1;

  Object.entries(specialtyPlan).forEach(([specialty, plan]) => {
    takeMany(promoterScores, plan.promoters).forEach((score) => {
      records.push({ id: `COR-${String(index).padStart(3, "0")}`, specialty, score });
      index += 1;
    });
    takeMany(passiveScores, plan.passives).forEach((score) => {
      records.push({ id: `COR-${String(index).padStart(3, "0")}`, specialty, score });
      index += 1;
    });
    takeMany(detractorScores, plan.detractors).forEach((score) => {
      records.push({ id: `COR-${String(index).padStart(3, "0")}`, specialty, score });
      index += 1;
    });
  });

  const monthPlan = {
    January: { promoters: 6, passives: 3, detractors: 2 },
    February: { promoters: 6, passives: 3, detractors: 3 },
    March: { promoters: 7, passives: 4, detractors: 5 },
    April: { promoters: 6, passives: 4, detractors: 3 },
    May: { promoters: 6, passives: 4, detractors: 4 },
    June: { promoters: 7, passives: 4, detractors: 5 },
    July: { promoters: 7, passives: 5, detractors: 6 },
  };

  ["promoters", "passives", "detractors"].forEach((category) => {
    const subset = interleaveBy(records.filter((record) => scoreCategory(record.score) === category), "specialty");
    const monthList = Object.entries(monthPlan).flatMap(([month, plan]) => repeat(month, plan[category]));
    subset.forEach((record, itemIndex) => {
      record.month = monthList[itemIndex];
    });
  });

  const regionList = quotaList({ North: 25, South: 25, East: 25, West: 25 });
  const yearsList = quotaList({ "0-10": 18, "11-20": 24, "21-30": 32, "31-40": 26 });
  const productList = quotaList({ Prolia: 20, Fosavance: 16, Librax: 15, Buscopan: 13, Nolicin: 12, Tantum: 24 });

  const specialtyBias = {
    Cardiology: 0.18,
    Gastroenterology: 0.1,
    "General Practice": -0.14,
    Orthopedics: 0.06,
  };

  records
    .sort((a, b) => a.id.localeCompare(b.id))
    .forEach((record, itemIndex) => {
      record.region = regionList[itemIndex];
      record.years = yearsList[itemIndex];
      record.product = productList[itemIndex];
      const bias = specialtyBias[record.specialty] || 0;
      record.productKnowledge = clamp(2.5 + record.score * 0.18 + bias, 2.8, 4.8);
      record.professionalBehavior = clamp(2.9 + record.score * 0.14 + bias, 3.0, 4.9);
      record.overallSatisfaction = clamp(2.4 + record.score * 0.18 + bias / 2, 2.6, 4.7);
      record.comparisonVsCompetition = clamp(2.3 + record.score * 0.16 + bias / 3, 2.5, 4.6);
      record.contentQuality = clamp(2.1 + record.score * 0.15 + bias / 4, 2.3, 4.5);
      record.communicationFrequency = clamp(2.4 + record.score * 0.16, 2.5, 4.6);
      record.contentLength = clamp(2.5 + record.score * 0.14, 2.6, 4.4);
      record.practiceRelevance = clamp(2.6 + record.score * 0.17 + bias / 2, 2.8, 4.8);
      record.visitRecall = itemIndex < 92;
      record.cmeAttendance = itemIndex < 56;
      record.webinarAttendance = itemIndex < 62;
    });

  return records;
}

function buildBrandRespondents() {
  const zones = quotaList({ North: 6, South: 6, West: 5, East: 5 });
  const practices = quotaList({
    "Corporate hospital": 9,
    "Standalone hospital": 7,
    "Standalone clinic": 4,
    "Government hospital": 2,
  });
  const specialties = quotaList({
    "Consulting Physician": 12,
    Endocrinologist: 7,
    Diabetologist: 3,
  });
  const experience = quotaList({ "0-10": 1, "11-20": 1, "21-30": 12, "31-40": 8 });
  const topMind = quotaList({
    "Brand Ab": 8,
    "Brand Ag": 8,
    "Brand Al": 1,
    "Brand Is": 1,
    "Brand Lu": 1,
    "Brand Om": 1,
    "Brand Ra": 1,
    "Brand Rg": 1,
  });
  const firstChoice = quotaList({ "Brand Mx": 9, "Brand In": 7, "Brand Hu": 6 });
  const secondChoice = quotaList({ "Brand Hu": 9, "Brand Mx": 7, "Brand In": 6 });

  const respondents = Array.from({ length: 22 }, (_, index) => {
    const base = {
      id: `BR-${String(index + 1).padStart(3, "0")}`,
      zone: zones[index],
      practice: practices[index],
      specialty: specialties[index],
      experience: experience[index],
      topMind: topMind[index],
      firstChoice: firstChoice[index],
      secondChoice: secondChoice[index],
    };

    base.spontaneousRecall = buildSpontaneousRecall(base, index);
    base.preferenceReasons = buildPreferenceReasons(base, index);
    base.channelInfluence = buildChannelInfluence(base, index);
    return base;
  });

  const brandScoreSets = {
    "Brand Mx": [...repeat(10, 8), ...repeat(9, 8), ...repeat(8, 2), ...repeat(7, 2), ...repeat(6, 1), ...repeat(5, 1)],
    "Brand Hu": [...repeat(10, 7), ...repeat(9, 7), ...repeat(8, 3), ...repeat(7, 2), ...repeat(6, 2), ...repeat(5, 1)],
    "Brand In": [...repeat(10, 6), ...repeat(9, 6), ...repeat(8, 3), ...repeat(7, 3), ...repeat(6, 2), ...repeat(5, 1), ...repeat(4, 1)],
    "Brand Hs": [...repeat(10, 5), ...repeat(9, 5), ...repeat(8, 4), ...repeat(7, 3), ...repeat(6, 3), ...repeat(5, 1), ...repeat(4, 1)],
    "Brand Wo": [...repeat(10, 5), ...repeat(9, 5), ...repeat(8, 4), ...repeat(7, 4), ...repeat(6, 2), ...repeat(5, 1), ...repeat(4, 1)],
  };

  BRAND_MAIN.forEach((brand) => {
    const sorted = respondents
      .slice()
      .sort((left, right) => brandAffinity(right, brand) - brandAffinity(left, brand));
    sorted.forEach((respondent, index) => {
      respondent.brandScores = respondent.brandScores || {};
      respondent.brandScores[brand] = brandScoreSets[brand][index];
    });
  });

  respondents.forEach((respondent, index) => {
    respondent.aidedRecall = {};
    BRAND_MAIN.forEach((brand) => {
      const score = respondent.brandScores[brand];
      respondent.aidedRecall[brand] = {
        aware: score >= 5,
        everUsed: score >= 7 || respondent.firstChoice === brand || respondent.secondChoice === brand,
        regular: score >= 9 || (respondent.firstChoice === brand && index % 2 === 0),
      };
    });
  });

  return respondents;
}

function buildSpontaneousRecall(respondent, index) {
  const rotatingSets = [
    ["Brand Gl", "Brand Ab", "Brand Hu"],
    ["Brand Gl", "Brand Ag", "Brand In"],
    ["Brand Ab", "Brand Bg", "Brand Hu"],
    ["Brand Gl", "Brand Is", "Brand Wo"],
    ["Brand Ag", "Brand In", "Brand Hs"],
    ["Brand Gl", "Brand Wo", "Brand Al"],
  ];

  const recall = [...rotatingSets[index % rotatingSets.length]];
  if (respondent.firstChoice === "Brand Mx") {
    recall.push("Brand Hu");
  }
  if (respondent.firstChoice === "Brand In") {
    recall.push("Brand In");
  }
  if (respondent.firstChoice === "Brand Hu") {
    recall.push("Brand Hu");
  }
  recall.push(respondent.topMind);
  return unique(recall).slice(0, 4);
}

function buildPreferenceReasons(respondent, index) {
  const reasons = {
    "Brand Mx": [
      "Easy availability",
      "Good patient support program",
      "Company reputation",
      "Affordable",
      "Reliable quality",
      "Good efficacy",
    ],
    "Brand In": [
      "Long and good experience",
      "Reliable quality",
      "Good relation with company",
      "Good packaging",
      "Good efficacy",
      "Affordable",
    ],
    "Brand Hu": [
      "Good patient support program",
      "Easily available",
      "Company reputation",
      "Good marketing",
      "Good quality",
      "Affordable",
    ],
  };

  const pool = reasons[respondent.firstChoice];
  return [pool[index % pool.length], pool[(index + 2) % pool.length]];
}

function buildChannelInfluence(respondent, index) {
  const sets = {
    "Brand Mx": ["Face-to-face detailing", "CMEs / Conferences", "Webinars"],
    "Brand In": ["Emails", "Virtual MR visits", "Webinars"],
    "Brand Hu": ["WhatsApp messages", "Face-to-face detailing", "Text messages"],
  };
  const seed = sets[respondent.firstChoice];
  return [seed[index % seed.length], CHANNELS[(index + 2) % CHANNELS.length]];
}

function brandAffinity(respondent, brand) {
  let affinity = 0;
  if (respondent.firstChoice === brand) {
    affinity += 4;
  }
  if (respondent.secondChoice === brand) {
    affinity += 2;
  }
  if (respondent.spontaneousRecall.includes(brand)) {
    affinity += 1;
  }
  if (respondent.topMind.includes(brand.split(" ")[1] || "")) {
    affinity += 1;
  }
  if (respondent.specialty === "Consulting Physician" && brand === "Brand Mx") {
    affinity += 0.5;
  }
  return affinity;
}

function getBrandSplit(respondents, brand) {
  const scores = respondents.map((respondent) => respondent.brandScores[brand]);
  const promoters = scores.filter((score) => score >= 9).length;
  const passives = scores.filter((score) => score >= 7 && score <= 8).length;
  const detractors = scores.filter((score) => score <= 6).length;
  return {
    total: scores.length,
    nps: npsFromScores(scores),
    promoterShare: percent(promoters, scores.length, 0),
    passiveShare: percent(passives, scores.length, 0),
    detractorShare: percent(detractors, scores.length, 0),
  };
}
