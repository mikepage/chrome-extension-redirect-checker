# Redirect Checker

A lightweight Chrome extension that follows and displays redirect chains for any URL. Built for developers and SEO professionals who need to quickly inspect how URLs resolve without leaving the browser.

## Why

Browser DevTools can show redirects in the Network tab, but you need to open DevTools first, navigate to the URL, then filter through all the requests. This extension does it in one click — open the popup, and the redirect chain for the current page is already there.

## Features

- **Auto-check** — navigates the current domain from bare http:// and captures the full redirect chain on open
- **URL input** — type or paste any URL to check its redirect chain
- **Redirect classification** — labels each hop: http→https, www, path, query, or external
- **Same-domain enforcement** — follows redirects within the same domain, flags and stops at external domains
- **Status codes** — color-coded status badges (green for 2xx, yellow for 3xx, red for errors)
- **No permissions abuse** — uses only `activeTab`, requests host access per-origin on demand, no storage, no background data collection

## Usage

1. Click the extension icon in the toolbar
2. The tab navigates to `http://current-domain` automatically and the redirect chain is captured
3. View each redirect hop with status codes and type labels
4. Type a different domain and click **Check Redirects** to test another site

| Hop type | Meaning |
|---|---|
| http→https | Protocol upgrade |
| www | www/non-www hostname change |
| path | URL path changed (e.g. `/` → `/nl`) |
| query | Query string changed |
| external | Redirect leaves the original domain (chain stops) |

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
