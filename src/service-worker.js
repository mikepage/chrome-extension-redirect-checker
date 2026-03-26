const pendingChecks = new Map();

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'startCheck') {
    startCheck(message.tabId, message.url);
  }
});

function baseDomain(url) {
  return new URL(url).hostname.replace(/^www\./, '');
}

function classifyHop(from, to) {
  const a = new URL(from);
  const b = new URL(to);
  const tags = [];
  if (a.protocol === 'http:' && b.protocol === 'https:') tags.push('http>https');
  if (a.hostname !== b.hostname) {
    if (baseDomain(from) === baseDomain(to)) tags.push('www');
    else tags.push('external');
  }
  if (a.pathname !== b.pathname) tags.push('path');
  if (a.search !== b.search) tags.push('query');
  return tags.length ? tags.join(', ') : 'redirect';
}

function startCheck(tabId, startUrl) {
  pendingChecks.set(tabId, {
    chain: [],
    originDomain: baseDomain(startUrl),
  });
  chrome.tabs.update(tabId, { url: startUrl });
}

chrome.webRequest.onBeforeRedirect.addListener(
  (details) => {
    if (details.type !== 'main_frame') return;
    const check = pendingChecks.get(details.tabId);
    if (!check) return;

    check.chain.push({
      url: details.url,
      status: details.statusCode,
      type: classifyHop(details.url, details.redirectUrl),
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
      chain: check.chain,
    }).catch(() => {});
    pendingChecks.delete(details.tabId);
  },
  { urls: ['http://*/*', 'https://*/*'] }
);
