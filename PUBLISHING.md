# How to publish news, events and clubs

The website reads three tabs of one Google Sheet: **News**, **Events** and **Clubs**.
To publish, add a row. The site shows it within a few minutes. No code and no GitHub account
are needed.

**Start here:** the site's **Web team** page (`admin.html`, link in the footer) opens the sheet
and has a row helper: fill in a form, press *Copy row*, paste it into the sheet.

## Add a news post, article or resource (tab "News")

| Column | What to write | Example |
|---|---|---|
| `date` | Publication date, as `YYYY-MM-DD` | `2027-01-15` |
| `type` | `News`, `Article` or `Resource` | `News` |
| `category` | A short topic. Visitors can filter by it. | `Contests` |
| `title` | The headline | `Division A contest results` |
| `author` | Person or team | `District PR Team` |
| `summary` | One or two sentences | `Congratulations to all…` |
| `image` | Optional. A public image link (`https://…`). Empty = placeholder. | |
| `link` | Optional. Where "Read more" goes (`https://…`). | |

The home page shows the newest News post large, plus the next four. The Articles and Resources
tabs on the home page show the latest four of each.

## Add an event (tab "Events")

| Column | What to write | Example |
|---|---|---|
| `date` | `YYYY-MM-DD` | `2027-02-06` |
| `start`, `end` | Optional. Times like `18:30` | `18:30`, `20:00` |
| `category` | `Club`, `District`, `Training` or `Contests` | `Training` |
| `title` | Event name | `Club Officer Training — Round 2` |
| `location` | Place or `Online` | `Online` |
| `link` | Optional. Registration or Zoom info page (`https://…`) | |

Only future events are shown. `Contests` events also appear on the Contests page.

## Add or update a club (tab "Clubs")

Columns: `name`, `number`, `division`, `format` (`In person`, `Hybrid` or `Online`), `day`,
`frequency`, `time`, `address`, `link` (optional, e.g. the club's page on toastmasters.org).

## Rules for the sheet

- **Do not rename the tabs or the column titles** in row 1. The site uses them to read the data.
- **Dates**: format the `date` column as *Plain text* (Format → Number → Plain text), then type
  `YYYY-MM-DD`. Other date formats are not read correctly.
- **Images**: use a link that opens the image directly. Google Drive preview links do not work.
- **Delete a row** to remove an item from the site.
- **Only invited editors** can change the sheet. Visitors can only read it.

## One-time setup (web team)

1. Create a Google Sheet with three tabs named `News`, `Events` and `Clubs`.
2. Import the starter files from `data/templates/` (File → Import → Upload → "Replace current
   sheet"), one per tab. Then delete the sample rows.
3. Share → General access → **Anyone with the link → Viewer**. The site needs this to read it.
4. Copy the sheet ID from its URL: `docs.google.com/spreadsheets/d/`**`THIS-PART`**`/edit`.
5. Paste it in `js/config.js` → `sheetId: "THIS-PART"`, and publish the change.
6. Invite the people who will publish as **Editors** of the sheet.

When the sheet is connected, the "Working draft · sample content" badge and the "Sample" tags
disappear.
