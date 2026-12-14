# Captain's Log v0.1 — identity and persistence sandbox

Separate from the public GitHub repository. No production files modified. No credit awarded. Google is the locked primary provider. This prototype uses a standalone Apps Script HTML Service page instead of cross-origin calls from GitHub Pages, to prove identity and private spreadsheet writes first.

## Install
1. Using your DPS Google account, create a PRIVATE Google spreadsheet named `Captain's Log — Sandbox`. Copy its ID from the address (between `/d/` and `/edit`). Do not share it with participants.
2. Open https://script.google.com/ and create a standalone project `Captain's Log — Sandbox`. Copy Code.gs into Code.gs; create an HTML file named Index and copy Index.html. In Project Settings enable the manifest view and replace appsscript.json with the supplied manifest. Add a Script Property named `REGISTRY_ID` with the spreadsheet ID. Save.
3. Select `initializeRegistry_` in the editor's function menu and Run; authorize using your DPS account. Confirm that the Sandbox tab exists with four headers. If the editor does not list private functions, temporarily rename that function to `initializeRegistry` for the editor run, then restore the trailing underscore before deploying.
4. Deploy > New deployment > Web app. Execute as Me; access restricted to users in your DPS organization. Do not choose Anyone. Deploy and open the /exec URL with your district account.
5. Select Guided, record one sample event, refresh, then reopen on another browser/device with the same district account. Confirm one row and one timestamp. Upgrade to Explorer; confirm the same row and timestamp. Try a second DPS staff account; confirm that account sees only its own record. Test a non-DPS account (denied) and blank identity (no write). No participants should use this for actual credit yet.

If active-user email is unavailable, stop; do not substitute the script owner's email. Fallback: a Google Form collecting verified district email if available, or a typed professional email marked self-reported, with manual confirmation before recording official credit. Use a separate response tab; no automatic import or credit. Google identity alone is not evidence of employee eligibility; verify staff eligibility before release.

## Sources
https://developers.google.com/apps-script/reference/base/session
https://developers.google.com/apps-script/guides/web
https://developers.google.com/apps-script/guides/html/communication

## Next gate
Confirm actual DPS authentication and persistence, then audit the current optimized production ZIP and both hosted apps. Design authenticated activity reporting; never treat localStorage or ENABLE as credit. No client-only event is tamper-proof. No production integration, actual certificates or district credit claims in this version.
