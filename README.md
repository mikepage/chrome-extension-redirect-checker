# Redirect Checker

A lightweight Chrome extension that follows and displays redirect chains for any URL. Built for developers and SEO professionals who need to quickly inspect how URLs resolve without leaving the browser.

## Why

Browser DevTools can show redirects in the Network tab, but you need to open DevTools first, navigate to the URL, then filter through all the requests. This extension makes it faster — open the popup, click **Check Redirects**, and the full chain is right there.

## Features

- **One-click check** — pre-fills the current domain, click **Check Redirects** to capture the full chain from bare `http://`
- **URL input** — type or paste any URL to check its redirect chain; path and query are kept
- **Redirect classification** — labels each hop: http>https, www, path, query, or external
- **Status codes** — color-coded status badges (green for 2xx, yellow for 3xx, red for errors)
- **Final destination** — the last hop is highlighted, green when it loads and red when it ends in an error
- **Browser upgrades** — when Chrome itself switches `http://` to `https://` (HSTS, HTTPS-Upgrades), that hop is labelled so it isn't mistaken for a server redirect
- **Timeout recovery** — if the chain stalls (e.g. cross-domain redirect without permissions), partial results are shown after 15 seconds
- **No permissions abuse** — uses only `activeTab`, requests host access per-origin on demand, no storage, no background data collection

## Usage

1. Click the extension icon in the toolbar
2. The current domain is pre-filled in the input
3. Click **Check Redirects** — the tab navigates to `http://domain` (or the full URL you typed) and the redirect chain is captured
4. View each redirect hop with status codes and type labels
5. Type a different domain and click **Check Redirects** to test another site

| Hop type | Meaning |
|---|---|
| http>https | Protocol upgrade |
| www | www/non-www or subdomain change within the same registrable domain |
| path | URL path changed (e.g. `/` → `/nl`) |
| query | Query string changed |
| external | Redirect leaves the original domain (may require additional permissions to follow) |

## Install from source

1. Clone this repo
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select the repo root

## Project structure

```
manifest.json
images/
src/
  service-worker.js          Service worker (webRequest redirect capture)
  popup/popup.html|css|js    Popup UI
build.sh                     Build script (zip for distribution)
store/                       Chrome Web Store screenshots, promo tile and listing texts
CHANGELOG.md
PRIVACY.md
```

## Privacy

This extension **does not collect, transmit, or store any user data**. Redirect checks work by navigating the active tab and observing the redirect chain via the webRequest API - no data is saved locally or sent to third parties. There are no analytics, no tracking, and no third-party dependencies.

### Chrome Web Store privacy disclosures

| Question | Answer |
|---|---|
| Does the extension collect user data? | No |
| Does the extension transmit data to remote servers? | No |
| Does the extension use remote code? | No |
| Does the extension use third-party libraries? | No |
| Data usage categories | None |

### Permission justifications

| Permission | Justification |
|---|---|
| `activeTab` | Needed to read the current tab's URL when the user opens the popup. Access is only granted for the tab the user explicitly interacts with. |
| `webRequest` | Observes the redirect chain (301, 302, etc.) when the tab navigates. Read-only in MV3 - cannot modify requests. |
| Optional host permissions | Requested per-origin at runtime when you check a URL. Grants permission to observe redirects for that domain. You are prompted before any new origin is accessed. No blanket access is granted at install time. |

## License

MIT
