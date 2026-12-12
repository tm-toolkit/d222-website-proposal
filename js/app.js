// District 222 — shared interactivity: language switching, tab panels,
// mobile nav, event-category chips and the club table filter.
// Content rendered later by js/content.js calls window.D222.refresh().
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

  function currentLang() {
    var l = "en";
    try { l = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) {}
    return l;
  }

  function setLanguage(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyLanguage(lang);
    document.dispatchEvent(new CustomEvent("d222:lang", { detail: lang }));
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
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          var target = btn.getAttribute("data-tab");
          panelWrap.querySelectorAll("[data-tab-panel]").forEach(function (p) {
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
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          chips.forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          var cat = chip.getAttribute("data-category");
          list.querySelectorAll("[data-category]").forEach(function (card) {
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
      function applyFilters() {
        var rows = table.querySelectorAll("tbody tr");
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

  // Contact form: opens the visitor's email app addressed to the district.
  // Address comes from js/config.js (contactEmail). Static site, no server.
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("contact-status");
    function say(key) {
      var dict = getDict(currentLang());
      status.setAttribute("data-i18n", key);
      status.innerHTML = dict[key] || key;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.email.value.trim() || !f.message.value.trim() || !f.email.checkValidity()) {
        say("contact.missing"); return;
      }
      var to = (window.D222_CONFIG && window.D222_CONFIG.contactEmail) || "";
      if (!to) { say("contact.notSet"); return; }
      var subject = "[D222 website] " + f.topic.value;
      var body = "Name: " + f.name.value + "\nEmail: " + f.email.value + "\nClub: " + f.club.value + "\n\n" + f.message.value;
      window.location.href = "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      say("contact.opening");
    });
  }

  window.D222 = {
    refresh: function () { applyLanguage(currentLang()); }
  };

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initTabs();
    initMobileNav();
    initEventFilters();
    initTableFilter();
    initContactForm();
  });
})();
