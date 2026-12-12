// District 222 — content loader.
// Reads News, Events and Clubs from the Google Sheet set in js/config.js.
// No sheet (or sheet unreachable) -> sample content from data/sample-content.js.
// Fills whichever containers the current page has; pages without them ignore it.
(function () {
  "use strict";

  var CFG = window.D222_CONFIG || {};

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Only http(s) links or local .html pages are allowed.
  function safeUrl(u) {
    u = String(u || "").trim();
    if (/^https?:\/\//i.test(u) || /^[a-z0-9-]+\.html(#.*)?$/i.test(u)) return u;
    return "";
  }
  function lang() {
    var l = "en";
    try { l = localStorage.getItem("d222-lang") || "en"; } catch (e) {}
    return l === "pt" ? "pt-BR" : l;
  }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmtDate(s, opts) {
    var d = parseDate(s);
    if (!d) return esc(s);
    return d.toLocaleDateString(lang(), opts || { year: "numeric", month: "short", day: "numeric" });
  }
  function slug(s) { return String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-"); }
  function sampleTag() {
    return SOURCE === "sample" ? ' <span class="sample-tag" data-i18n="content.sample">Sample</span>' : "";
  }

  // Minimal RFC-4180 CSV parser (quoted fields, commas and newlines inside quotes).
  function parseCSV(text) {
    var rows = [], row = [], field = "", i = 0, q = false;
    while (i < text.length) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i += 2; continue; }
        if (c === '"') { q = false; i++; continue; }
        field += c; i++; continue;
      }
      if (c === '"') { q = true; i++; continue; }
      if (c === ",") { row.push(field); field = ""; i++; continue; }
      if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = ""; i++; continue;
      }
      field += c; i++;
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    return rows.slice(1).filter(function (r) {
      return r.some(function (v) { return v.trim() !== ""; });
    }).map(function (r) {
      var o = {};
      head.forEach(function (h, idx) { o[h] = (r[idx] || "").trim(); });
      return o;
    });
  }

  function fetchTab(name) {
    var url = "https://docs.google.com/spreadsheets/d/" + encodeURIComponent(CFG.sheetId) +
      "/gviz/tq?tqx=out:csv&sheet=" + encodeURIComponent(name);
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).then(parseCSV);
  }

  var SOURCE = "sample";
  function load() {
    var sample = window.D222_SAMPLE || { news: [], events: [], clubs: [] };
    if (!CFG.sheetId || !window.fetch) return Promise.resolve(sample);
    var t = CFG.sheetTabs || {};
    return Promise.all([fetchTab(t.news || "News"), fetchTab(t.events || "Events"), fetchTab(t.clubs || "Clubs")])
      .then(function (res) {
        SOURCE = "sheet";
        return { news: res[0], events: res[1], clubs: res[2] };
      })
      .catch(function (err) {
        console.warn("D222: content sheet not reachable, showing sample content.", err);
        return sample;
      });
  }

  // ---------- news ----------
  function newsSorted(news) {
    return news.slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  }
  function postHref(p) { return safeUrl(p.link) || "news.html"; }
  function postImg(p) { return safeUrl(p.image); }
  // Image if the row has one; otherwise a branded tile with the type and category.
  function thumb(p, extra) {
    var img = postImg(p);
    if (img) return '<div class="thumb' + (extra || "") + '"><img src="' + esc(img) + '" alt=""></div>';
    return '<div class="thumb thumb-fallback' + (extra || "") + '"><span>' + esc(p.type || "News") + "</span><b>" + esc(p.category || "District 222") + "</b></div>";
  }
  function linkAttrs(p) { return /^https?:/i.test(postHref(p)) ? ' target="_blank" rel="noopener"' : ""; }

  function renderHomePosts(news) {
    var el = document.getElementById("home-posts");
    if (!el) return;
    var types = ["News", "Article", "Resource"];
    var html = types.map(function (type, i) {
      var items = newsSorted(news).filter(function (p) { return (p.type || "News").toLowerCase() === type.toLowerCase(); });
      var first = type === "News" ? items.shift() : null;
      var out = '<div data-tab-panel="' + type.toLowerCase() + '"' + (i ? ' style="display:none;"' : "") + ">";
      if (first) {
        out += '<div class="featured-post">' + thumb(first) + "<div>" +
          "<h3>" + esc(first.title) + sampleTag() + "</h3>" +
          '<p class="byline">' + (first.author ? '<span data-i18n="common.by">By:</span> <b>' + esc(first.author) + "</b> · " : "") + fmtDate(first.date) + "</p>" +
          '<p class="excerpt">' + esc(first.summary) + "</p>" +
          '<a class="read-more" href="' + esc(postHref(first)) + '"' + linkAttrs(first) + ' data-i18n="common.readMore">Read more →</a>' +
          "</div></div>";
      }
      var grid = items.slice(0, 4);
      if (grid.length) {
        out += '<div class="post-grid">' + grid.map(function (p) {
          return '<a class="post-card" href="' + esc(postHref(p)) + '"' + linkAttrs(p) + ">" + thumb(p) +
            "<h4>" + esc(p.title) + "</h4></a>";
        }).join("") + "</div>";
      }
      if (!first && !grid.length) out += '<p class="empty-note" data-i18n="content.empty">Nothing published here yet.</p>';
      return out + "</div>";
    }).join("");
    el.innerHTML = html;
  }

  function renderNewsFeed(news) {
    var el = document.getElementById("news-feed");
    if (!el) return;
    var typeSel = document.getElementById("news-type");
    var catSel = document.getElementById("news-category");
    var sortSel = document.getElementById("news-sort");

    // Category list comes from the data itself.
    var cats = [];
    news.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });
    cats.sort();
    if (catSel && catSel.options.length <= 1) {
      cats.forEach(function (c) { var o = document.createElement("option"); o.value = c; o.textContent = c; catSel.appendChild(o); });
    }

    function draw() {
      var t = typeSel ? typeSel.value : "all";
      var c = catSel ? catSel.value : "all";
      var items = newsSorted(news).filter(function (p) {
        return (t === "all" || (p.type || "News").toLowerCase() === t) && (c === "all" || p.category === c);
      });
      if (sortSel && sortSel.value === "asc") items.reverse();
      el.innerHTML = items.length ? items.map(function (p) {
        var href = safeUrl(p.link);
        return '<article class="news-item">' + thumb(p) + "<div>" +
          '<span class="format-tag type-' + slug(p.type || "news") + '">' + esc(p.type || "News") + "</span>" +
          (p.category ? ' <span class="cat-label">' + esc(p.category) + "</span>" : "") +
          "<h3>" + esc(p.title) + sampleTag() + "</h3>" +
          '<p class="byline">' + (p.author ? '<span data-i18n="common.by">By:</span> <b>' + esc(p.author) + "</b> · " : "") + fmtDate(p.date) + "</p>" +
          '<p class="excerpt">' + esc(p.summary) + "</p>" +
          (href ? '<a class="read-more" href="' + esc(href) + '"' + linkAttrs(p) + ' data-i18n="common.readMore">Read more →</a>' : "") +
          "</div></article>";
      }).join("") : '<p class="empty-note" data-i18n="content.empty">Nothing published here yet.</p>';
      refresh();
    }
    [typeSel, catSel, sortSel].forEach(function (s) { if (s) s.onchange = draw; });
    draw();
  }

  // ---------- events ----------
  function upcoming(events) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    return events.filter(function (e) {
      var d = parseDate(e.date); return d && d >= today;
    }).sort(function (a, b) { return (a.date || "").localeCompare(b.date || ""); });
  }
  function eventCard(e) {
    var cat = slug(e.category || "district");
    var when = fmtDate(e.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" }) +
      (e.start ? " · " + esc(e.start) + (e.end ? "–" + esc(e.end) : "") : "");
    var href = safeUrl(e.link);
    var inner = '<span class="e-cat ' + cat + '">' + esc(e.category || "District") + "</span>" +
      '<span class="e-name">' + esc(e.title) + "</span>" +
      '<span class="e-when">' + when + (e.location ? " · " + esc(e.location) : "") + "</span>";
    return href
      ? '<a class="event-card" data-category="' + cat + '" href="' + esc(href) + '"' + (/^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>"
      : '<div class="event-card" data-category="' + cat + '">' + inner + "</div>";
  }
  function renderEvents(events) {
    var hero = document.getElementById("hero-event");
    if (hero) {
      var first = upcoming(events)[0];
      hero.innerHTML = first ? eventCard(first) : '<p class="empty-note" data-i18n="content.noEvents">No upcoming events yet.</p>';
    }
    var home = document.getElementById("home-events");
    if (home) {
      var next = upcoming(events).slice(0, 4);
      home.innerHTML = next.length ? next.map(eventCard).join("") : '<p class="empty-note" data-i18n="content.noEvents">No upcoming events yet.</p>';
    }
    renderCalendar(events);
    var contests = document.getElementById("contest-events");
    if (contests) {
      var c = upcoming(events).filter(function (e) { return slug(e.category) === "contests"; });
      contests.innerHTML = c.length ? c.map(eventCard).join("") : '<p class="empty-note" data-i18n="content.noEvents">No upcoming events yet.</p>';
    }
  }


  // ---------- month calendar (events.html) ----------
  var CAL = null; // { y, m, cat }
  function sameMonth(e, y, m) { var d = parseDate(e.date); return d && d.getFullYear() === y && d.getMonth() === m; }
  function renderCalendar(events) {
    var grid = document.getElementById("events-calendar");
    if (!grid) return;
    var list = document.getElementById("events-list");
    var title = document.getElementById("cal-title");
    var today = new Date(); today.setHours(0, 0, 0, 0);

    if (!CAL) {
      // Start on this month; if it has no events, jump to the month of the next one.
      CAL = { y: today.getFullYear(), m: today.getMonth(), cat: "all" };
      if (!events.some(function (e) { return sameMonth(e, CAL.y, CAL.m); })) {
        var next = upcoming(events)[0], nd = next && parseDate(next.date);
        if (nd) { CAL.y = nd.getFullYear(); CAL.m = nd.getMonth(); }
      }
      var go = function (delta) {
        var d = new Date(CAL.y, CAL.m + delta, 1); CAL.y = d.getFullYear(); CAL.m = d.getMonth();
        renderCalendar(events); refresh();
      };
      var prev = document.getElementById("cal-prev"), nxt = document.getElementById("cal-next"), tb = document.getElementById("cal-today");
      if (prev) prev.onclick = function () { go(-1); };
      if (nxt) nxt.onclick = function () { go(1); };
      if (tb) tb.onclick = function () { CAL.y = today.getFullYear(); CAL.m = today.getMonth(); renderCalendar(events); refresh(); };
      document.querySelectorAll("#event-chips .chip").forEach(function (chip) {
        chip.onclick = function () {
          document.querySelectorAll("#event-chips .chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
          CAL.cat = chip.getAttribute("data-category");
          renderCalendar(events); refresh();
        };
      });
    }

    var inMonth = events.filter(function (e) {
      return sameMonth(e, CAL.y, CAL.m) && (CAL.cat === "all" || slug(e.category) === CAL.cat);
    }).sort(function (a, b) { return ((a.date || "") + (a.start || "")).localeCompare((b.date || "") + (b.start || "")); });

    if (title) {
      var t = new Date(CAL.y, CAL.m, 1).toLocaleDateString(lang(), { month: "long", year: "numeric" });
      title.textContent = t.charAt(0).toUpperCase() + t.slice(1);
    }

    // Week starts on Sunday, as is common across the Americas.
    var first = new Date(CAL.y, CAL.m, 1);
    var days = new Date(CAL.y, CAL.m + 1, 0).getDate();
    var html = '<div class="cal-head">';
    for (var w = 0; w < 7; w++) {
      html += "<span>" + esc(new Date(2023, 0, 1 + w).toLocaleDateString(lang(), { weekday: "short" })) + "</span>";
    }
    html += '</div><div class="cal-grid">';
    for (var pad = 0; pad < first.getDay(); pad++) html += '<div class="cal-cell empty"></div>';
    for (var day = 1; day <= days; day++) {
      var date = new Date(CAL.y, CAL.m, day);
      var evs = inMonth.filter(function (e) { return parseDate(e.date).getDate() === day; });
      var cls = "cal-cell" + (date.getTime() === today.getTime() ? " today" : "") + (date < today ? " past" : "") + (evs.length ? " has-events" : "");
      html += '<div class="' + cls + '"><span class="cal-day">' + day + "</span>" + evs.map(function (e) {
        var href = safeUrl(e.link), c = slug(e.category || "district");
        var label = (e.start ? esc(e.start) + " " : "") + esc(e.title);
        return href
          ? '<a class="cal-ev ' + c + '" href="' + esc(href) + '" title="' + esc(e.title) + '">' + label + "</a>"
          : '<span class="cal-ev ' + c + '" title="' + esc(e.title) + '">' + label + "</span>";
      }).join("") + "</div>";
    }
    var tail = (7 - (first.getDay() + days) % 7) % 7;
    for (var t2 = 0; t2 < tail; t2++) html += '<div class="cal-cell empty"></div>';
    html += "</div>";
    grid.innerHTML = html;

    if (list) {
      list.innerHTML = inMonth.length ? inMonth.map(eventCard).join("")
        : '<p class="empty-note" data-i18n="content.noEventsMonth">No events this month.</p>';
    }
  }

  // ---------- clubs ----------
  function renderClubs(clubs) {
    var tb = document.getElementById("clubs-tbody");
    if (!tb) return;
    tb.innerHTML = clubs.map(function (c) {
      var fmt = slug(c.format);
      var cls = fmt.indexOf("hybrid") > -1 ? "hybrid" : fmt.indexOf("online") > -1 ? "online" : "in-person";
      var href = safeUrl(c.link);
      var name = href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(c.name) + "</a>" : esc(c.name);
      return "<tr>" +
        '<td><span class="club-name">' + name + "</span>" + (c.number ? ' <span class="club-num">(' + esc(c.number) + ")</span>" : "") + "</td>" +
        "<td>" + esc(c.division) + "</td>" +
        '<td><span class="format-tag ' + cls + '">' + esc(c.format) + "</span></td>" +
        "<td>" + esc(c.day) + "</td><td>" + esc(c.frequency) + "</td><td>" + esc(c.time) + "</td><td>" + esc(c.address) + "</td>" +
        "</tr>";
    }).join("") || '<tr><td colspan="7" class="empty-note" data-i18n="content.empty">Nothing published here yet.</td></tr>';
  }

  function refresh() {
    if (window.D222 && window.D222.refresh) window.D222.refresh();
  }

  var DATA = null;
  function renderAll() {
    renderHomePosts(DATA.news || []);
    renderNewsFeed(DATA.news || []);
    renderEvents(DATA.events || []);
    renderClubs(DATA.clubs || []);
  }

  // Dates are localized: redraw when the visitor switches language.
  document.addEventListener("d222:lang", function () {
    if (!DATA) return;
    document.querySelectorAll("[data-tabs] button[data-tab]").forEach(function (b, i) { b.classList.toggle("active", i === 0); });
    document.querySelectorAll("[data-event-filters] .chip").forEach(function (c, i) { c.classList.toggle("active", i === 0); });
    renderAll();
    refresh();
  });

  document.addEventListener("DOMContentLoaded", function () {
    load().then(function (data) {
      DATA = data;
      renderAll();
      var badge = document.querySelector(".proposal-badge");
      if (badge && SOURCE === "sheet") badge.style.display = "none";
      refresh();
    });
  });
})();
