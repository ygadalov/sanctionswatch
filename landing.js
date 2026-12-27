(() => {
  "use strict";

  const ruText = {};
  const ruAlt = {};
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    ruText[node.dataset.i18n] = node.textContent;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    ruAlt[node.dataset.i18nAlt] = node.getAttribute("alt") || "";
  });

  const en = {
    skip: "Skip to content",
    nav_capabilities: "Capabilities",
    nav_sources: "Sources",
    nav_method: "Methodology",
    nav_open: "Open application",
    hero_status: "Open access · 9 sources",
    hero_title_a: "International sanctions.",
    hero_title_b: "One working view.",
    hero_lead: "Entity search, batch registry screening and cross-list analytics — without manually collecting international sanctions data.",
    hero_cta: "Open SanctionsWatch",
    hero_secondary: "Explore capabilities",
    hero_note: "No registration · Russian and English · Links to primary sources",
    window_route: "Overview / sanctions geography",
    product_alt: "SanctionsWatch interface: source statistics and sanctions geography map",
    product_caption: "The working application interface, not a demonstration screen.",
    metric_total: "records in the unified register",
    metric_unique: "unique subjects",
    metric_sources: "international sources",
    metric_updated: "Data snapshot",
    capabilities_title: "From a single name to a complete risk picture",
    capabilities_lead: "Four connected workflows in one interface: search, batch screening, jurisdiction comparison and change tracking.",
    feature_screen_title: "Screen individuals, companies and vessels",
    feature_screen_text: "Search names and aliases, then refine by country, date of birth, document or IMO. Each profile shows matching records, measures and links to primary sources.",
    feature_screen_link: "Open screening →",
    feature_analytics_title: "List intersections and measures",
    feature_analytics_text: "A source-pair matrix, list combinations and subject-level drilldown. Filter by type, country, measure and period to separate meaningful results from noise.",
    feature_analytics_link: "Open analytics →",
    feature_batch_title: "Batch registry screening",
    feature_batch_text: "Upload XLSX or CSV, match rows against sanctions records and export the result. Your file is processed locally in your browser.",
    feature_batch_link: "Screen a registry →",
    feature_log_title: "Audit additions and removals",
    feature_log_text: "A compact update log shows what changed for every source. Search, grouping, record preview and CSV export of the current selection.",
    feature_log_link: "View changes →",
    local_tag: "Local processing",
    local_title: "Your registry never leaves the browser",
    local_text: "Batch screening runs on your device. SanctionsWatch does not send your uploaded XLSX or CSV to its server — important for working counterparty lists.",
    local_cta: "Upload a registry",
    process_1_label: "File",
    process_1_text: "XLSX or CSV with names and any available identifiers.",
    process_2_label: "Matching",
    process_2_text: "Screening against the normalized register with a match score.",
    process_3_label: "Result",
    process_3_text: "Review matches, verify manually and export for further work.",
    sources_tag: "Data transparency",
    sources_title: "Nine sources. One normalized register.",
    sources_text: "OFAC, UK FCDO and the UN Security Council are loaded directly from official sources. OpenSanctions normalization is used for the EU, Canada, Switzerland, Australia and Japan; the EU maritime list is additionally compiled from EUR-Lex.",
    sources_link: "Methodology and source links →",
    source_eumare: "EU vessels · Article 3s",
    method_tag: "Responsible screening",
    method_title: "A match starts the review — it is not the conclusion",
    method_text: "Check more than a name. Use available identifiers and the record context, then consult the current primary source.",
    check_1_title: "Identity",
    check_1_text: "Date of birth, registration details, address and documents.",
    check_2_title: "Asset or entity",
    check_2_text: "IMO for a vessel, wallet for a crypto address, aliases and links.",
    check_3_title: "Legal basis",
    check_3_text: "Program, measure, designation date and the official list text.",
    disclaimer_title: "Important limitation",
    disclaimer_text: "SanctionsWatch is a preliminary screening tool, not a legal opinion. A name match alone does not establish identity. Before making a decision, verify the official source and applicable requirements.",
    closing_title: "Start with one name — or screen the entire registry.",
    closing_cta: "Open SanctionsWatch",
    footer_description: "International sanctions list aggregator"
  };

  const state = {
    lang: "ru",
    stats: {
      total: 57261,
      unique_subjects: 44709,
      generated_at: "2026-12-27T06:21:19+00:00",
      by_source: { US: 1, UK: 1, UN: 1, EU: 1, EUMARE: 1, CA: 1, CH: 1, AU: 1, JP: 1 }
    }
  };

  const number = (value) => new Intl.NumberFormat(state.lang === "ru" ? "ru-RU" : "en-US").format(value);
  const sourceCount = () => Object.keys(state.stats.by_source || state.stats.sources || {}).length || 9;

  function updateStats() {
    document.getElementById("metricTotal").textContent = number(state.stats.total);
    document.getElementById("metricUnique").textContent = number(state.stats.unique_subjects);
    document.getElementById("metricSources").textContent = number(sourceCount());

    const status = document.querySelector('[data-i18n="hero_status"]');
    status.textContent = state.lang === "ru"
      ? `Открытый доступ · ${sourceCount()} источников`
      : `Open access · ${sourceCount()} sources`;

    const updated = document.getElementById("dataUpdated");
    const date = new Date(state.stats.generated_at);
    if (!Number.isNaN(date.getTime())) {
      updated.dateTime = state.stats.generated_at.slice(0, 10);
      updated.textContent = new Intl.DateTimeFormat(state.lang === "ru" ? "ru-RU" : "en-GB", {
        day: "2-digit", month: state.lang === "ru" ? "2-digit" : "short", year: "numeric"
      }).format(date);
    }
  }

  function applyLang(lang) {
    state.lang = lang;
    const dictionary = lang === "ru" ? ruText : en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = dictionary[node.dataset.i18n];
      if (typeof value === "string") node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
      const key = node.dataset.i18nAlt;
      node.setAttribute("alt", lang === "ru" ? ruAlt[key] : en[key]);
    });

    const toggle = document.getElementById("langToggle");
    toggle.textContent = lang === "ru" ? "EN" : "RU";
    toggle.setAttribute("aria-label", lang === "ru" ? "Switch to English" : "Переключить на русский");
    document.querySelector(".main-nav").setAttribute("aria-label", lang === "ru" ? "Основная навигация" : "Main navigation");
    document.querySelector(".metrics").setAttribute("aria-label", lang === "ru" ? "Статистика SanctionsWatch" : "SanctionsWatch statistics");
    document.querySelector(".source-register").setAttribute("aria-label", lang === "ru" ? "Источники данных" : "Data sources");
    document.title = lang === "ru"
      ? "SanctionsWatch — международные санкционные списки"
      : "SanctionsWatch — international sanctions lists";
    document.querySelector('meta[name="description"]').content = lang === "ru"
      ? "SanctionsWatch — поиск, пакетная проверка и аналитика международных санкционных списков в одном приложении."
      : "SanctionsWatch — search, batch screening and analytics for international sanctions lists in one application.";
    updateStats();

    try { localStorage.setItem("sw-landing-lang", lang); } catch (_) {}
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(state.lang === "ru" ? "en" : "ru");
  });

  document.getElementById("currentYear").textContent = String(new Date().getFullYear());

  try {
    const saved = localStorage.getItem("sw-landing-lang");
    if (saved === "en") applyLang("en");
    else updateStats();
  } catch (_) {
    updateStats();
  }

  fetch("data/stats.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error("Statistics unavailable");
      return response.json();
    })
    .then((stats) => {
      if (!stats || !Number.isFinite(stats.total) || !Number.isFinite(stats.unique_subjects)) return;
      state.stats = stats;
      updateStats();
    })
    .catch(() => {
      // Static values from the latest bundled snapshot remain visible.
    });
})();
