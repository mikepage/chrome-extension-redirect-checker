const MAX_HOPS = 20;

function baseDomain(url) {
  return new URL(url).hostname.replace(/^www\./, '');
}

function classifyHop(from, to) {
  const a = new URL(from);
  const b = new URL(to);
  const tags = [];
  if (a.protocol === 'http:' && b.protocol === 'https:') tags.push('http→https');
  if (a.hostname !== b.hostname) {
    const stripA = a.hostname.replace(/^www\./, '');
    const stripB = b.hostname.replace(/^www\./, '');
    if (stripA === stripB) tags.push('www');
    else tags.push('external');
  }
  if (a.pathname !== b.pathname) tags.push('path');
  if (a.search !== b.search) tags.push('query');
  return tags.length ? tags.join(', ') : 'redirect';
}

export async function followRedirects(startUrl) {
  const chain = [];
  let currentUrl = startUrl;
  const originDomain = baseDomain(startUrl);

  for (let i = 0; i < MAX_HOPS; i++) {
    try {
      const response = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
      });

      const status = response.status;
      const isRedirect = status >= 300 && status < 400;
      const location = response.headers.get('location');

      chain.push({
        url: currentUrl,
        status,
        type: isRedirect && location ? classifyHop(currentUrl, new URL(location, currentUrl).href) : null,
      });

      if (!isRedirect || !location) break;

      const nextUrl = new URL(location, currentUrl).href;
      const nextDomain = baseDomain(nextUrl);

      if (nextDomain !== originDomain) {
        chain.push({ url: nextUrl, status: 'external', type: 'external domain' });
        break;
      }

      currentUrl = nextUrl;
    } catch (error) {
      chain.push({ url: currentUrl, status: 'error', type: error.message });
      break;
    }
  }

  return chain;
}
