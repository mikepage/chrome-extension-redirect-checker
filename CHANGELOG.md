# Changelog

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
