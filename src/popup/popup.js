const urlInput = document.getElementById('urlInput');
const checkBtn = document.getElementById('checkBtn');
const chainContainer = document.getElementById('chain');
const emptyMsg = document.getElementById('empty');
const hopTemplate = document.getElementById('hop-template');

let activeTabId = null;
let checkTimeout = null;

// Populate input with current tab's domain (no auto-navigation)
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  if (tab?.url && /^https?:\/\//.test(tab.url)) {
    urlInput.value = new URL(tab.url).hostname;
    activeTabId = tab.id;
  }
});

// Listen for results from service worker, filtered by tabId
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'redirectResults' && message.tabId === activeTabId) {
    clearTimeout(checkTimeout);
    renderChain(message.chain);
  }
});

checkBtn.addEventListener('click', () => {
  const input = urlInput.value.trim();
  if (input) startCheck(input);
});

urlInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const input = urlInput.value.trim();
    if (input) startCheck(input);
  }
});

async function startCheck(input) {
  // A bare domain starts at http:// to show the full chain; a typed URL is checked as given.
  let url;
  try {
    url = new URL(/^https?:\/\//i.test(input) ? input : 'http://' + input);
  } catch { return; }
  const domain = url.hostname;
  urlInput.value = /^https?:\/\//i.test(input) || url.pathname !== '/' || url.search ? url.href : domain;

  // Request permissions for all protocol/www variants of this domain
  const origins = [`http://${domain}/*`, `https://${domain}/*`];
  if (!domain.startsWith('www.')) {
    origins.push(`http://www.${domain}/*`, `https://www.${domain}/*`);
  } else {
    const bare = domain.replace(/^www\./, '');
    origins.push(`http://${bare}/*`, `https://${bare}/*`);
  }

  const granted = await chrome.permissions.request({ origins });
  if (!granted) {
    showError('Permission denied \u2014 click Check Redirects again to allow.');
    return;
  }

  if (!activeTabId) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    activeTabId = tab.id;
  }

  checkBtn.disabled = true;
  chainContainer.replaceChildren();
  emptyMsg.classList.add('hidden');

  const loading = document.createElement('div');
  loading.className = 'loading';
  loading.textContent = 'Following redirects\u2026';
  chainContainer.appendChild(loading);

  // Tell service worker to navigate the tab and capture redirects
  chrome.runtime.sendMessage({ action: 'startCheck', tabId: activeTabId, url: url.href }).catch(() => {
    showError('Failed to reach service worker. Please try again.');
  });

  // Timeout: fetch partial results after 15 seconds
  clearTimeout(checkTimeout);
  checkTimeout = setTimeout(async () => {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getPartialResults',
        tabId: activeTabId,
      });
      if (response?.chain?.length) {
        renderChain(response.chain, true);
      } else {
        showError('Request timed out \u2014 no redirect data captured.');
      }
    } catch {
      showError('Request timed out.');
    }
  }, 15000);
}

function showError(text) {
  checkBtn.disabled = false;
  chainContainer.replaceChildren();
  const hop = document.createElement('div');
  hop.className = 'hop';
  const header = document.createElement('div');
  header.className = 'hop-header';
  const status = document.createElement('span');
  status.className = 'hop-status error';
  status.textContent = 'error';
  header.appendChild(status);
  hop.appendChild(header);
  const urlEl = document.createElement('div');
  urlEl.className = 'hop-url';
  urlEl.textContent = text;
  hop.appendChild(urlEl);
  chainContainer.appendChild(hop);
}

function renderChain(chain, timedOut = false) {
  chainContainer.replaceChildren();
  checkBtn.disabled = false;

  if (!chain || chain.length === 0) {
    emptyMsg.classList.remove('hidden');
    return;
  }

  if (chain.length === 1 && typeof chain[0].status === 'number' && chain[0].status >= 200 && chain[0].status < 300) {
    emptyMsg.classList.remove('hidden');
    return;
  }

  chain.forEach((hop, i) => {
    if (i > 0) {
      const arrow = document.createElement('div');
      arrow.className = 'arrow';
      arrow.textContent = '\u2193';
      chainContainer.appendChild(arrow);
    }

    const el = hopTemplate.content.firstElementChild.cloneNode(true);
    const statusEl = el.querySelector('.hop-status');
    const typeEl = el.querySelector('.hop-type');
    const urlEl = el.querySelector('.hop-url');

    const isLast = i === chain.length - 1;
    if (isLast && !timedOut) {
      el.classList.add('final');
      if (!(typeof hop.status === 'number' && hop.status >= 200 && hop.status < 300)) el.classList.add('final-error');
    }

    const status = hop.status;
    statusEl.textContent = status;

    if (hop.internal) {
      statusEl.classList.add('internal');
    } else if (typeof status === 'number' && status >= 300 && status < 400) {
      statusEl.classList.add('redirect');
    } else if (typeof status === 'number' && status >= 200 && status < 300) {
      statusEl.classList.add('ok');
    } else {
      statusEl.classList.add('error');
    }

    typeEl.textContent = hop.type || '';
    if (isLast && !timedOut && !hop.type) {
      typeEl.textContent = 'final destination';
    }
    urlEl.textContent = hop.url;

    chainContainer.appendChild(el);
  });

  if (timedOut) {
    const note = document.createElement('div');
    note.className = 'chain-note';
    note.textContent = 'Timed out \u2014 chain may be incomplete (cross-domain redirects require additional permissions).';
    chainContainer.appendChild(note);
  }
}
