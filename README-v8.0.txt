DocRegistry / បញ្ជីចេញ-ចូល — v8.0 Smart Document System (first consolidated release)

UPDATE EXISTING v7.3
1. Verify sync on both devices and export a separate JSON + files backup from each. Keep backups private. Do not edit records during deployment.
2. Extract ZIP. Upload ONLY index.html, app.js, cloud.js and sw.js to root of existing GitHub repository. Commit all four together. Keep existing manifest and icons. No Supabase SQL or API key changes.
3. Open both devices online after deployment and close/reopen. Check that BOTH show V8.0 BEFORE using new features. Old versions can display trashed records as active; do not use mixed versions for editing.
4. On the existing connected account, run Sync now on both devices to establish a common baseline. Test with disposable data before using real records.
5. Do not clear site data. In case of issue, stop edits and keep backups. Do not choose force replacement unless you have checked both copies.

NEW FEATURES
- Optional category, priority, confidentiality label, favorite, follow-up date and searchable text. Duplicate reference warning within direction and calendar year. Search/filter and CSV include new metadata. Due items shown on dashboard; no push notifications.
- Trash with recover and explicit permanent deletion. Trashed documents are excluded from ordinary lists, charts, and CSV but included in backup and cloud sync. Purge removes unreferenced local linked blobs, not immutable cloud objects.
- Last 100 activity entries per record (not a tamper-proof audit log). History begins with v8 actions.
- Optional device-local privacy screen PIN, salted PBKDF2. Locks on full reload or manual lock, not on every app backgrounding. Not encryption, not an authentication boundary. Remember PIN; does not sync.
- Local attachment storage totals and optional cleanup of unreferenced local blobs. Cloud account object count/size via private Storage list API when authenticated. Cloud object deletion intentionally not enabled: prior immutable objects remain, and removing them without safe concurrency control could break other devices. Check actual quota in Supabase dashboard.
- Three-way merge for non-overlapping record changes after a common baseline has been saved. Same-record conflicts, concurrent ID reuse and differing attachment bytes remain manual. Existing revision check and file hash verification retained. No silent overwrite on detected conflict.
- Camera image capture when supported by device/browser. Not a multipage scanner. Paste text extracted by iPhone Live Text or other trusted OCR tool into searchable text. No built-in automatic OCR or remote OCR upload.

TESTS
JavaScript syntax checks and 25 isolated tests with synthetic data passed (filters, reports, trash, merge, PIN hashing, duplicate detection, mutations). Browser execution did not complete within available runtime; no live Supabase, Brave or iPhone test. Use test documents first.
