# Changelog

## 1.2

### Changed

- A typed URL is checked as given, path and query included; a bare domain still starts at `http://` to show the full chain
- The final hop gets a red border when the chain ends in an error, instead of green

### Added

- Redirects made by Chrome itself (HSTS, HTTPS-Upgrades, reported as "307 Internal Redirect") are labelled "upgraded by Chrome, not the server" and shown in grey
- Chrome Web Store screenshots, promo tile and listing texts in `store/`

### Fixed

- The service worker no longer keeps every message channel open
- Popup HTML has a charset and title

## 1.1

### Changed

- Popup no longer auto-navigates the tab on open -- the domain is pre-filled but the tab stays put until you click **Check Redirects**
- Permissions are now requested before every check (previously skipped on auto-check)
- Domain comparison uses registrable domain instead of stripping `www.` -- handles ccTLDs like `.co.uk` correctly
- Build script uses `jq` for version extraction when available, falls back to `sed`

### Added

- 15-second timeout with partial result recovery so the popup never hangs indefinitely
- Tab cleanup -- pending checks are removed when a tab is closed
- `tabId` filtering so results from other tabs cannot render in the wrong popup
- `sendResponse` acknowledgment and error handling for service worker messaging
- Final destination hop is visually distinguished with a green left border and "final destination" label
- Timed-out chains show a warning note about potential cross-domain truncation

### Fixed

- Replaced all `innerHTML` usage with safe DOM APIs (`replaceChildren`, `textContent`)
- Added `typeof` guard in no-redirect heuristic to handle non-numeric statuses
- Removed unused `"type": "module"` from manifest service worker config

## 1.0

- Initial release
