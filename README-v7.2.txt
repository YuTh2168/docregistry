DocRegistry v7.2 — Annual Analytics

UPDATE EXISTING v7.0 OR v7.1
1. Back up JSON + files on both devices and verify sync before upgrading.
2. Upload only index.html, app.js and sw.js to the existing GitHub Pages repository root. Commit. Do not delete old cloud.js, manifest or icons. Do not run SQL again or change cloud keys, project, URL, login or browser storage.
3. After Pages deploys, open the existing URL while online. Reload, then close and reopen the installed app. Check V7.2. If a first open still shows an old version, reopen again. Never clear site data to update without a verified backup.
4. Reports defaults to the current calendar year, Jan–Dec. Select another year or Last 12 months (through the current month). Dates are document dates; missing months show zero. Invalid dates are excluded from statistics. Monthly average includes all twelve months.
5. Compare both types or select separate charts. Donut and monthly table summarize the selected period. Export all CSV is the original full-registry export. Export PDF opens the system Print dialog; choose Save as PDF (Windows). On iPhone, when Print preview is available, share/save the preview to Files. Print output uses selected period and chart view. No external report library needed.
6. All reports are calculated from local IndexedDB records already loaded by the app, including records pulled by Sync. Offline use is supported when the app is cached. Cloud sync and IndexedDB implementation are unchanged. Font cache is unchanged. The app still requires authorized cloud use and regular backups.

Validation: JS syntax; mocked data tests for year filter, monthly aggregation, invalid dates, zero data, chart modes, print command and no data mutation. Cloud source compared byte-for-byte. Browser testing blocked by environment policy; actual PDF output and Brave/Safari integration not verified. No new SQL, API keys, or database migration needed.
