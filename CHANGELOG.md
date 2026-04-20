# Changelog

## 1.1

- Removed auto-navigation on popup open — the input is pre-filled with the current domain but the tab is no longer navigated until you click **Check Redirects**
- Added 15-second timeout with partial result recovery so the popup never hangs indefinitely
- Added permission request before every check (previously skipped on auto-check)
- Added tab cleanup — pending checks are removed when a tab is closed
- Improved domain comparison for redirect classification (handles ccTLDs like `.co.uk`)
- Added `tabId` filtering so results from other tabs are never rendered in the wrong popup
- Added `sendResponse` acknowledgment and error handling for service worker messaging
- Replaced all `innerHTML` usage with safe DOM APIs
- Final destination hop is now visually distinguished with a green border and label
- Timed-out chains show a note about potential cross-domain truncation
- Removed unnecessary `"type": "module"` from manifest
- Build script uses `jq` for version extraction when available

## 1.0

- Initial release
