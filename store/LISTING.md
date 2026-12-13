# Chrome Web Store listing — Redirect Checker 1.2

Copy each block into the matching field of the developer console.

## Package

Upload `redirect-checker-1.2.zip` (made by `./build.sh` in the repo root).

## Store listing tab

**Description**

```
Redirect Checker shows every redirect a URL goes through, hop by hop, without opening DevTools.

Open the popup, click Check Redirects, and the full chain appears:
• The status code of every hop (301, 302, 307, 308 …), color-coded
• What each redirect changes: http to https, www or subdomain, path, query, or a move to another domain
• The final destination, green when it loads and red when the chain ends in an error
• Redirects that Chrome makes itself, such as an HTTPS upgrade, are labelled so you don't mistake them for redirects from the server

The current site is filled in for you. Type a bare domain to follow the chain from http://, or paste a full URL to see where an old link ends up.

PRIVACY
The check runs in your own tab and the extension only observes the redirects. It asks for access to a site only when you check it. It stores nothing, sends no data anywhere, and has no analytics and no remote code.

Open source: https://github.com/mikepage/chrome-extension-redirect-checker
```

**Category:** Developer Tools
**Language:** English

**Graphic assets** (all in `store/` and `images/`)

| Field | File |
|---|---|
| Store icon (128×128) | `images/icon128.png` |
| Screenshots (1280×800), in this order | `screenshot-1-redirect-chain.png`, `screenshot-2-any-url.png`, `screenshot-3-broken-redirect.png` |
| Small promo tile (440×280) | `promo-small-440x280.png` |

**Homepage URL:** `https://github.com/mikepage/chrome-extension-redirect-checker`
**Support URL:** `https://github.com/mikepage/chrome-extension-redirect-checker/issues`

## Privacy practices tab

**Single purpose**

```
Show the redirect chain of a URL: every redirect with its status code, up to the final page.
```

**Permission justifications**

activeTab
```
Reads the URL of the current tab when the user opens the popup, to fill in its domain, and lets the extension navigate that tab to the URL the user asks to check.
```

webRequest
```
Observes the main-frame redirects (status code and target URL) while the tab loads the URL the user asked to check. Read-only: requests are never blocked or modified, and only the tab being checked is followed.
```

Host permissions (optional `http://*/*`, `https://*/*`)
```
Optional. Requested at runtime only for the site the user checks (its http, https, www and non-www variants), because webRequest only reports redirects for sites the extension has access to. No access is granted at install time.
```

**Remote code:** No, I am not using remote code.

**Data usage:** tick nothing. The extension stores nothing and sends nothing anywhere.

Tick all three certifications (no selling data, no unrelated use, no creditworthiness use).

**Privacy policy URL:** `https://github.com/mikepage/chrome-extension-redirect-checker/blob/main/PRIVACY.md`

## Distribution tab

**Payments:** Free
**Visibility:** Public
**Regions:** All regions
