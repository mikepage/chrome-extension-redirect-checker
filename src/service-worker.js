import { followRedirects } from './utils/redirect.js';

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action === 'checkRedirects') {
    followRedirects(message.url).then(sendResponse);
    return true; // keep channel open for async response
  }
});
