# Privacy Policy — Redirect Checker

**Last updated:** 2026-03-27

## Overview

Redirect Checker is a Chrome extension that follows and displays HTTP redirect chains. It does not collect, transmit, or store any user data outside of your browser.

## Data collection

This extension collects **no personal data**. It does not track browsing activity, record page content, or send any information to external servers.

## Local storage

This extension does not use local storage. No data is persisted between sessions.

## Permissions

| Permission | Purpose |
|---|---|
| `activeTab` | Read the current tab's URL when the user opens the popup. Only the tab you interact with is accessed. |
| `webRequest` | Observes the redirect chain when the tab navigates. Read-only in Manifest V3 - cannot modify any requests. |
| Optional host permissions | Requested per-origin at runtime when you check a URL. You are prompted before any new origin is accessed. Grants permission to observe redirects for that domain. No blanket access is granted at install time. |

## Network requests

This extension navigates the active tab to the domain you check and observes the redirect chain via the webRequest API. No additional network requests are made beyond the normal browser navigation. No data is logged, cached, or transmitted to any third party.

## Third parties

This extension has no third-party dependencies, no analytics, no advertising, and no external service integrations.

## Contact

If you have questions about this privacy policy, open an issue at [github.com/mikepage/chrome-extension-redirect-checker](https://github.com/mikepage/chrome-extension-redirect-checker/issues).
