import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

/** Anonymous first-party aggregate page views; no cookies or visitor identifiers. */
const viewerBox = document.createElement('section')
viewerBox.id = 'hp-views'
viewerBox.setAttribute('aria-label', 'Website viewer count')
viewerBox.style.cssText = 'max-width:540px;margin:24px auto;padding:16px;border:1px solid #87909a66;border-radius:12px;text-align:center;font:inherit;color:inherit'
viewerBox.innerHTML = '<h2 style="font:inherit;font-weight:700;margin:0 0 12px">Website viewer count</h2><table style="width:100%;table-layout:fixed;border-collapse:collapse"><thead><tr><th scope="col">Today</th><th scope="col">Last 7 days</th><th scope="col">All time</th></tr></thead><tbody><tr><td data-view="today">—</td><td data-view="week">—</td><td data-view="total">—</td></tr></tbody></table><small data-status>Page views since tracking began · India time</small>'
document.body.append(viewerBox)
viewerBox.querySelectorAll<HTMLElement>('[data-view]').forEach(el => { el.style.cssText = 'font-size:22px;font-weight:700;padding:10px 2px' })
const endpoint = 'https://games.halopay.in/halopay-views.php?site=' + encodeURIComponent(location.hostname.toLowerCase())
async function updateViewerCount(count: boolean) {
  try {
    const response = await fetch(endpoint, { method: count ? 'POST' : 'GET', headers: count ? { 'X-HaloPay-View': '1' } : {}, credentials: 'omit', cache: 'no-store' })
    if (!response.ok) throw new Error('Counter unavailable')
    const data = await response.json()
    for (const key of ['today', 'week', 'total']) {
      if (!Number.isSafeInteger(data[key]) || data[key] < 0) throw new Error('Invalid count')
      const cell = viewerBox.querySelector<HTMLElement>('[data-view="' + key + '"]')
      if (cell) cell.textContent = data[key].toLocaleString('en-IN')
    }
    const status = viewerBox.querySelector('[data-status]')
    if (status) status.textContent = 'Page views since tracking began · India time'
  } catch {
    const status = viewerBox.querySelector('[data-status]')
    if (status) status.textContent = 'Viewer statistics temporarily unavailable'
  }
}
void updateViewerCount(true)
window.setInterval(() => { if (!document.hidden) void updateViewerCount(false) }, 60000)
