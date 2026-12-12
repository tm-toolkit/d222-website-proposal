// District 222 — shared header and footer.
// Every page has <div id="site-header"></div> and <div id="site-footer"></div>;
// this file fills them, so the menu and footer are edited in ONE place.
// <body data-page="..."> marks the current menu item.
(function () {
  "use strict";

  var NAV = [
    { page: "about", href: "about.html", key: "nav.about", label: "About" },
    { page: "clubs", href: "clubs.html", key: "nav.clubs", label: "Clubs" },
    { page: "leadership", href: "leadership.html", key: "nav.leadership", label: "Leadership" },
    { page: "events", href: "events.html", key: "nav.events", label: "Events" },
    { page: "education", href: "education.html", key: "nav.education", label: "Education" },
    { page: "contests", href: "contests.html", key: "nav.contests", label: "Contests" },
    { page: "news", href: "news.html", key: "nav.news", label: "News &amp; Resources" },
    { page: "contact", href: "contact.html", key: "nav.contact", label: "Contact" }
  ];

  var ICONS = {
    facebook: '<svg viewBox="0 0 24 24" stroke-width="1.8"><path d="M15 8h2V5h-2c-2 0-3.5 1.3-3.5 3.3V11H9v3h2.5v6h3v-6H17l.5-3h-3V8.6c0-.4.3-.6.5-.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" stroke-width="1.8"><rect x="4" y="9" width="3" height="10"/><circle cx="5.5" cy="5.5" r="1.5"/><path d="M11 19v-6c0-2 1.2-3 3-3s3 1 3 3v6M11 11v8"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r="0.6"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" stroke-width="1.8"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M11 9.5l4 2.5-4 2.5z" fill="#dfe6ea" stroke="none"/></svg>'
  };

  var current = document.body.getAttribute("data-page") || "";

  function navLinks() {
    return NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.page === current ? ' class="current"' : "") +
        ' data-i18n="' + n.key + '">' + n.label + "</a>";
    }).join("\n      ");
  }

  function socialLinks() {
    var cfg = (window.D222_CONFIG && window.D222_CONFIG.social) || {};
    return Object.keys(ICONS).filter(function (k) { return cfg[k]; }).map(function (k) {
      return '<a href="' + cfg[k] + '" target="_blank" rel="noopener" aria-label="' + k + '">' + ICONS[k] + "</a>";
    }).join("");
  }

  var header =
    '<div class="utility-bar"><div class="wrap">' +
      '<span data-i18n="util.disclaimer">For the use of Toastmasters members only — District business.</span>' +
      '<div class="utility-links">' +
        '<a href="contact.html" data-i18n="util.contact">Contact Us</a>' +
        '<span class="lang-switch"><button data-lang="en">EN</button><button data-lang="es">ES</button><button data-lang="pt">PT</button></span>' +
      "</div>" +
    "</div></div>" +
    '<header class="masthead"><div class="wrap">' +
      '<a class="brand" href="index.html">' +
        '<img class="logo" src="assets/img/toastmasters-logo.png" alt="Toastmasters International">' +
        '<span class="brand-text"><span class="name">District 222</span></span>' +
      "</a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
      '<nav class="primary-nav">' + navLinks() + "</nav>" +
    "</div></header>";

  var footer =
    '<footer id="footer"><div class="wrap">' +
      '<div class="footer-top">' +
        '<div class="footer-brand">' +
          '<a class="footer-name" href="index.html">District 222<span>Toastmasters International</span></a>' +
          '<p data-i18n="footer.blurb">Connecting Toastmasters clubs across the Caribbean, Central and South America.</p>' +
        "</div>" +
        '<div class="social-row">' + socialLinks() + "</div>" +
      "</div>" +
      '<div class="footer-grid">' +
        '<div><h5 data-i18n="footer.about">About</h5><ul>' +
          '<li><a href="about.html" data-i18n="footer.aboutDistrict">About District 222</a></li>' +
          '<li><a href="https://www.toastmasters.org" target="_blank" rel="noopener" data-i18n="footer.aboutTI">Toastmasters International</a></li>' +
          '<li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>' +
        "</ul></div>" +
        '<div><h5 data-i18n="nav.clubs">Clubs</h5><ul>' +
          '<li><a href="clubs.html" data-i18n="footer.findClub">Find a club</a></li>' +
          '<li><a href="contact.html" data-i18n="footer.startClub">Start a club</a></li>' +
        "</ul></div>" +
        '<div><h5 data-i18n="nav.leadership">Leadership</h5><ul>' +
          '<li><a href="leadership.html" data-i18n="footer.leadershipTeam">Leadership team</a></li>' +
          '<li><a href="leadership.html" data-i18n="footer.leadershipOpportunities">Get involved</a></li>' +
        "</ul></div>" +
        '<div><h5 data-i18n="nav.events">Events</h5><ul>' +
          '<li><a href="events.html" data-i18n="footer.calendar">Event calendar</a></li>' +
          '<li><a href="contests.html" data-i18n="nav.contests">Contests</a></li>' +
        "</ul></div>" +
        '<div><h5 data-i18n="footer.learn">Learn</h5><ul>' +
          '<li><a href="education.html" data-i18n="footer.pathways">Pathways</a></li>' +
          '<li><a href="news.html" data-i18n="footer.allNews">News &amp; resources</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<div class="disclaimer">' +
        '<p data-i18n="footer.legal">The information on this website is for the sole use of Toastmasters\' members, for Toastmasters business only.</p>' +
        "<p>© " + new Date().getFullYear() + " District 222 · Toastmasters International · <a class=\"footer-admin\" href=\"admin.html\">Web team</a></p>" +
      "</div>" +
    "</div></footer>" +
    '<div class="proposal-badge" data-i18n="util.badge">Working draft · sample content</div>';

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;
})();
