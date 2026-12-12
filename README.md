# District 222 — Website Working Draft

**Status: working draft.** The page structure, design and publishing flow work. Most of the
content is still **sample content** (marked with a "Sample" tag on the site) until the district
provides the real material.

This draft is the reference for the District 222 website team. It follows the
[Website work plan 2026](#work-plan-alignment). The final platform (WordPress or similar) is
still to be decided, and everything here carries over to it: pages, design tokens and the
content sheet.

## What works today

- **9 pages**: Home, About, Clubs, Leadership, Events, Education (Pathways), Contests, News &
  Resources, Contact. This matches the site map in the work plan.
- **Publishing without code**: News, Events and Clubs are read from a Google Sheet. The team
  adds a row and the site shows it. See [PUBLISHING.md](PUBLISHING.md).
- **Admin page** (`admin.html`): access is controlled by Google sign-in on the sheet; only
  invited editors can publish. A real login panel comes with the final platform (WordPress).
- **English / Spanish / Portuguese** switch for all page text. Posts in the sheet appear as
  written.
- **Official brand**: Toastmasters logo, Loyal Blue `#004165`, True Maroon `#772432`, Cool Gray
  `#A9B2B1`, Happy Yellow `#F2DF74`, and the free alternates of the brand fonts (Montserrat and
  Source Sans 3).
- **Mobile-ready**: tested at phone width (menu, tables, forms).
- **Required disclaimer** from Toastmasters International in the footer.

## Still needed from the district

| Item | Where it goes |
|---|---|
| Real news, events and club list | The Google Sheet ([PUBLISHING.md](PUBLISHING.md)) |
| Photos, with consent of the people shown | `assets/img/`, or linked from the sheet |
| Official contact email | `js/config.js` → `contactEmail` |
| Social media links | `js/config.js` → `social` |
| District figures (clubs, members, countries) and history | `about.html` |
| Hall of Fame winners | `index.html` |
| Domain and hosting decision | Work plan, "Domain and hosting" |

## How the files are organized

| Path | What it is |
|---|---|
| `*.html` | One file per page |
| `admin.html` | Web team page: open the sheet, publish forms, row helper. Linked as "Web team" in the footer. |
| `js/layout.js` | Menu and footer, shared by all pages. **Edit the menu here only.** |
| `js/config.js` | Settings: Google Sheet ID, contact email, social links |
| `js/content.js` | Reads the sheet and shows News, Events and Clubs |
| `js/i18n.js`, `js/i18n-extra.js` | Page text in EN / ES / PT |
| `js/app.js` | Language switch, tabs, filters, mobile menu, contact form |
| `data/sample-content.js` | Sample content shown until the sheet is connected |
| `data/templates/*.csv` | Starter files to create the Google Sheet tabs |
| `css/styles.css` | Design system (colors, type, components) |

No build step: open `index.html` in a browser, or serve the folder with any static server.

## How to contribute

1. Make changes on a new branch, not directly on `main`.
2. Open a pull request with a short description and, for visual changes, a screenshot.
3. Content (news, events, clubs) does not need a pull request. It goes in the Google Sheet.

## Work plan alignment

| Work plan step | Status in this draft |
|---|---|
| Agree the site map | Done: all 9 pages |
| Review the Brand Manual (logo, colors, disclaimer) | Done |
| Name who updates Events and News | Ready: anyone with edit access to the sheet |
| Design the Home page first | Done, waiting for team feedback |
| Check every design in mobile view | Done |
| Collect existing material and photos | Pending: district input |
| Domain, hosting, WordPress | Pending: district decision |

---

*Borrador de trabajo del sitio del Distrito 222. La estructura, el diseño y la publicación
desde Google Sheets funcionan; el contenido marcado como "Sample" es de ejemplo hasta que el
distrito entregue el material real. Guía de publicación: [PUBLISHING.md](PUBLISHING.md).*
