// District 222 — site settings. The only file the web team needs to touch
// to connect the content sheet, the contact email and the social links.
window.D222_CONFIG = {
  // Google Sheet that holds News, Events and Clubs (one tab each).
  // Paste the ID from the sheet URL: docs.google.com/spreadsheets/d/<THIS PART>/edit
  // Leave empty to show the sample content in data/sample-content.js.
  sheetId: "",
  sheetTabs: { news: "News", events: "Events", clubs: "Clubs" },

  // Optional Google Forms for the admin page (admin.html). Each form writes
  // into its tab of the sheet. Empty = the admin page uses its built-in row helper.
  forms: { news: "", events: "", clubs: "" },

  // Where the contact form sends messages (opens the visitor's email app).
  // Leave empty until the district has an official address.
  contactEmail: "",

  // Official social media pages. Empty = icon hidden.
  social: {
    facebook: "",
    linkedin: "",
    instagram: "",
    youtube: ""
  }
};
