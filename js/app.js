// District 222 visual proposal — shared interactivity.
// Static demo only: language switching, tab panels, mobile nav toggle.
// No backend, no real search/filter logic — this illustrates the UI pattern.
(function () {
  "use strict";

  var STORAGE_KEY = "d222-lang";

  function getDict(lang) {
    return (window.D222_I18N && window.D222_I18N[lang]) || window.D222_I18N.en;
  }

  function applyLanguage(lang) {
    var dict = getDict(lang);
    document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria-label");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  function setLanguage(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyLanguage(lang);
  }

  function initLanguage() {
    var saved = "en";
    try { saved = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) {}
    applyLanguage(saved);
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var buttons = group.querySelectorAll("button[data-tab]");
      var panelWrap = document.querySelector(group.getAttribute("data-tabs"));
      if (!panelWrap) return;
      var panels = panelWrap.querySelectorAll("[data-tab-panel]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          var target = btn.getAttribute("data-tab");
          panels.forEach(function (p) {
            p.style.display = p.getAttribute("data-tab-panel") === target ? "" : "none";
          });
        });
      });
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector("nav.primary-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initEventFilters() {
    document.querySelectorAll("[data-event-filters]").forEach(function (row) {
      var chips = row.querySelectorAll(".chip");
      var listSel = row.getAttribute("data-event-filters");
      var list = document.querySelector(listSel);
      if (!list) return;
      var cards = list.querySelectorAll("[data-category]");
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          chips.forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          var cat = chip.getAttribute("data-category");
          cards.forEach(function (card) {
            var show = cat === "all" || card.getAttribute("data-category") === cat;
            card.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  function initTableFilter() {
    document.querySelectorAll("table.club-table").forEach(function (table) {
      var inputs = table.querySelectorAll("th .filter-input");
      var rows = table.querySelectorAll("tbody tr");
      function applyFilters() {
        var values = Array.prototype.map.call(inputs, function (i) {
          return i.value.trim().toLowerCase();
        });
        rows.forEach(function (row) {
          var cells = row.querySelectorAll("td");
          var visible = true;
          values.forEach(function (val, idx) {
            if (!val) return;
            var text = (cells[idx] ? cells[idx].textContent : "").toLowerCase();
            if (text.indexOf(val) === -1) visible = false;
          });
          row.style.display = visible ? "" : "none";
        });
      }
      inputs.forEach(function (input) {
        input.addEventListener("input", applyFilters);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initTabs();
    initMobileNav();
    initEventFilters();
    initTableFilter();
  });
})();
