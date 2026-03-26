const urlInput = document.getElementById('urlInput');
const checkBtn = document.getElementById('checkBtn');
const chainContainer = document.getElementById('chain');
const emptyMsg = document.getElementById('empty');
const hopTemplate = document.getElementById('hop-template');

// Load current tab URL on open
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  if (tab?.url && /^https?:\/\//.test(tab.url)) {
    urlInput.value = tab.url;
    checkRedirects(tab.url);
  }
});

checkBtn.addEventListener('click', () => {
  const url = normalizeUrl(urlInput.value.trim());
  if (url) checkRedirects(url);
});

urlInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const url = normalizeUrl(urlInput.value.trim());
    if (url) checkRedirects(url);
  }
});

function normalizeUrl(input) {
  if (!input) return null;
  if (!/^https?:\/\//i.test(input)) input = 'http://' + input;
  try { return new URL(input).href; } catch { return null; }
}

async function checkRedirects(url) {
  checkBtn.disabled = true;
  chainContainer.innerHTML = '';
  emptyMsg.classList.add('hidden');

  const loading = document.createElement('div');
  loading.className = 'loading';
  loading.textContent = 'Following redirects…';
  chainContainer.appendChild(loading);

  const chain = await chrome.runtime.sendMessage({ action: 'checkRedirects', url });

  chainContainer.innerHTML = '';
  checkBtn.disabled = false;

  if (!chain || chain.length === 0) {
    emptyMsg.classList.remove('hidden');
    return;
  }

  if (chain.length === 1 && chain[0].status >= 200 && chain[0].status < 300) {
    emptyMsg.classList.remove('hidden');
    return;
  }

  chain.forEach((hop, i) => {
    if (i > 0) {
      const arrow = document.createElement('div');
      arrow.className = 'arrow';
      arrow.textContent = '↓';
      chainContainer.appendChild(arrow);
    }

    const el = hopTemplate.content.firstElementChild.cloneNode(true);
    const statusEl = el.querySelector('.hop-status');
    const typeEl = el.querySelector('.hop-type');
    const urlEl = el.querySelector('.hop-url');

    const status = hop.status;
    statusEl.textContent = typeof status === 'number' ? status : status;

    if (typeof status === 'number' && status >= 300 && status < 400) {
      statusEl.classList.add('redirect');
    } else if (typeof status === 'number' && status >= 200 && status < 300) {
      statusEl.classList.add('ok');
    } else {
      statusEl.classList.add('error');
    }

    typeEl.textContent = hop.type || '';
    urlEl.textContent = hop.url;

    chainContainer.appendChild(el);
  });
}
