DocRegistry v7.3 — Professional Dashboard

UPDATE EXISTING v7.2 (or v7.0/v7.1):
1. Verify both devices are synced. Back up JSON + files on both.
2. Extract ZIP and upload only index.html, app.js, sw.js to the root of the existing GitHub repository. Commit. Keep cloud.js, manifest.webmanifest and icons already deployed. Do not run SQL again or change project URL, keys, login, database, or browser storage.
3. After Pages deployment, open the existing site online, reload, close and reopen installed app. Check V7.3. Do not clear site data.

FEATURES
- Dashboard: all-time totals, current month counts, last six calendar months (including current month), five recent documents by document date, quick actions.
- Desktop defaults to table, mobile to cards. Switch mode anytime; selection is stored locally. Both views preserve year/month grouping and numeric descending reference sorting.
- Search across reference, subject, recipient, via, date, notes, status, attachment filenames; Khmer and Latin digits matched equivalently. Searches do not scan attachment contents.
- Advanced filters: year, month, status, recipient/via substring, inclusive from/to dates, type on Home. Filters combine; reset clears all.
- Export filtered CSV exports current list scope and active filters, with UTF-8 BOM for Excel. Report period CSV exports documents from selected year or last 12 months; original full CSV and Print/Save as PDF remain available.
- Cloud sync, IndexedDB, existing data schema, attachments, login, offline cache and prior document editing behavior retained. New app cache v7-3; existing font cache retained.
- No additional hosting, SQL or libraries.

VALIDATION: JavaScript syntax for app and service worker, 15 mocked checks for filter combination, inclusive dates, invalid date handling, reference ordering, Khmer digits, table/card rendering, escaping, selected CSV, reports and nonmutation. Cloud.js and the original editing/persistence/action block were compared byte-for-byte. Headless browser failed to start in this environment; real Brave/Safari UI and live Supabase sync are not independently verified.
