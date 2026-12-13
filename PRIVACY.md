# Privacy Policy — Redirect Checker

**Last updated:** 2026-12-13

## Overview

Redirect Checker is a Chrome extension that follows and displays HTTP redirect chains. It does not collect, transmit, or store any user data outside of your browser.

## Data collection

This extension collects **no personal data**. It does not track browsing activity, record page content, or send any information to external servers.

## Local storage

This extension does not use local storage, cookies, or any other persistence mechanism. No data is saved between sessions. Redirect chain results exist only in memory while the popup is open and are discarded when it closes.

## Permissions

| Permission | Purpose |
|---|---|
| `activeTab` | Read the current tab's URL when the user opens the popup. Only the tab you interact with is accessed. |
| `webRequest` | Observes the redirect chain when the tab navigates. Read-only in Manifest V3 - cannot modify any requests. |
| Optional host permissions | Requested per-origin at runtime when you check a URL. You are prompted before any new origin is accessed. Grants permission to observe redirects for that domain. No blanket access is granted at install time. |

## Network requests

When you click **Check Redirects**, the extension navigates the active tab to the domain or URL you entered and observes the redirect chain via the webRequest API. Navigation only happens after you explicitly initiate a check. No additional network requests are made beyond the normal browser navigation. No data is logged, cached, or transmitted to any third party.

## Third parties

This extension has no third-party dependencies, no analytics, no advertising, and no external service integrations.

## Contact

If you have questions about this privacy policy, open an issue at [github.com/mikepage/chrome-extension-redirect-checker](https://github.com/mikepage/chrome-extension-redirect-checker/issues).
