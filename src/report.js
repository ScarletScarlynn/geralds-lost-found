import { getSummary, formatSummary } from './jar.js';

export function mountReport(root = document.body) {
  const overlay = document.createElement('div');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Round report');
  overlay.hidden = true;
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.display = 'none';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.background = 'rgba(29,23,34,0.85)';
  overlay.style.zIndex = '10';
  overlay.style.pointerEvents = 'auto';

  overlay.innerHTML = `
    <div style="background:#2a1f2a; color:#e8d7c4; padding:2rem; border-radius:1rem; box-shadow:0 10px 30px rgba(0,0,0,0.5); max-width:min(90vw,420px); text-align:center; font-family:sans-serif;">
      <h2 style="margin-top:0;">End of Round Report</h2>
      <p id="gerald-report-summary" style="font-size:1.1rem; margin:0.5rem 0;"></p>
      <button id="gerald-report-close" style="margin-top:1rem; padding:0.5rem 1.2rem; background:#5b8c9c; color:#1b2f3a; border:none; border-radius:2rem; cursor:pointer; font-weight:bold;">Close</button>
    </div>
  `;

  root.appendChild(overlay);

  const summaryEl = overlay.querySelector('#gerald-report-summary');
  const closeBtn = overlay.querySelector('#gerald-report-close');

  function show() {
    summaryEl.textContent = formatSummary(getSummary());
    overlay.hidden = false;
    overlay.style.display = 'flex';
  }

  function hide() {
    overlay.hidden = true;
    overlay.style.display = 'none';
  }

  closeBtn.addEventListener('click', hide);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) hide();
  });

  window.addEventListener('gerald:round-over', show);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) hide();
  });

  return { show, hide, overlay };
}
