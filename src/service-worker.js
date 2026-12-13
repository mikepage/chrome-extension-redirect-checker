const pendingChecks = new Map();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startCheck') {
    startCheck(message.tabId, message.url);
    sendResponse({ ok: true });
  } else if (message.action === 'getPartialResults') {
    const check = pendingChecks.get(message.tabId);
    sendResponse({ chain: check ? check.chain : [] });
    pendingChecks.delete(message.tabId);
  }
  return false;
});

// Clean up when tabs are closed (I1)
chrome.tabs.onRemoved.addListener((tabId) => {
  pendingChecks.delete(tabId);
});

function registrableDomain(url) {
  const parts = new URL(url).hostname.split('.');
  if (parts.length >= 3) {
    const sld = parts[parts.length - 2];
    const tld = parts[parts.length - 1];
    if (['co', 'com', 'net', 'org', 'gov', 'edu', 'ac'].includes(sld) && tld.length === 2) {
      return parts.slice(-3).join('.');
    }
  }
  return parts.slice(-2).join('.');
}

function classifyHop(from, to) {
  const a = new URL(from);
  const b = new URL(to);
  const tags = [];
  if (a.protocol === 'http:' && b.protocol === 'https:') tags.push('http>https');
  if (a.hostname !== b.hostname) {
    if (registrableDomain(from) === registrableDomain(to)) tags.push('www');
    else tags.push('external');
  }
  if (a.pathname !== b.pathname) tags.push('path');
  if (a.search !== b.search) tags.push('query');
  return tags.length ? tags.join(', ') : 'redirect';
}

function startCheck(tabId, startUrl) {
  pendingChecks.set(tabId, {
    chain: [],
    originDomain: registrableDomain(startUrl),
  });
  chrome.tabs.update(tabId, { url: startUrl });
}

chrome.webRequest.onBeforeRedirect.addListener(
  (details) => {
    if (details.type !== 'main_frame') return;
    const check = pendingChecks.get(details.tabId);
    if (!check) return;

    // Chrome itself upgrades http to https (HSTS, HTTPS-Upgrades) and reports it as a
    // "307 Internal Redirect"; the server never sent that response.
    const internal = /internal redirect/i.test(details.statusLine || '');
    check.chain.push({
      url: details.url,
      status: details.statusCode,
      type: internal ? 'upgraded by Chrome, not the server' : classifyHop(details.url, details.redirectUrl),
      internal,
    });
  },
  { urls: ['http://*/*', 'https://*/*'] }
);

chrome.webRequest.onCompleted.addListener(
  (details) => {
    if (details.type !== 'main_frame') return;
    const check = pendingChecks.get(details.tabId);
    if (!check) return;

    check.chain.push({
      url: details.url,
      status: details.statusCode,
      type: null,
    });

    chrome.runtime.sendMessage({
      action: 'redirectResults',
      tabId: details.tabId,
      chain: check.chain,
    }).catch(() => {});
    pendingChecks.delete(details.tabId);
  },
  { urls: ['http://*/*', 'https://*/*'] }
);

chrome.webRequest.onErrorOccurred.addListener(
  (details) => {
    if (details.type !== 'main_frame') return;
    const check = pendingChecks.get(details.tabId);
    if (!check) return;

    check.chain.push({
      url: details.url,
      status: 'error',
      type: details.error,
    });

    chrome.runtime.sendMessage({
      action: 'redirectResults',
      tabId: details.tabId,
      chain: check.chain,
    }).catch(() => {});
    pendingChecks.delete(details.tabId);
  },
  { urls: ['http://*/*', 'https://*/*'] }
);
