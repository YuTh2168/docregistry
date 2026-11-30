DocRegistry v8.0.1 — IndexedDB connection recovery hotfix

Before updating, preserve any unsaved form manually (copy text or screenshots and retain original attachments). Verify existing saved documents and back up on both devices. Do not clear website data or remove the installed app.

Upload ONLY index.html, app.js and sw.js together to the existing repository root. Keep cloud.js, manifest and icons unchanged. No new Supabase SQL, key, schema or account changes. Once deployment succeeds, reopen both devices online and confirm V8.0.1. Test saving a dummy record, switching apps, returning and saving again, then verify sync.

Fix: open a new IndexedDB connection for each read/write operation; close it after the transaction completes or fails; retry once if transaction creation fails with InvalidStateError (no transaction began). Wait for commit before reporting saved. Existing database name, version, object store, key and payload are unchanged. No database deletion or reset. Other errors are still reported; an unsuccessful save retains the form while the app remains open. Use one app window per device.

Tests: JavaScript syntax and simulated IndexedDB transaction lifecycle checks. Actual iPhone Safari, installed PWA and live Supabase not tested.
