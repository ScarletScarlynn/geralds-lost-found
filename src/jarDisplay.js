import { getJar } from './jar.js';
import { EVENTS } from './integration.js';

export function mountJarDisplay(root = document.body) {
  const container = document.createElement('div');
  container.setAttribute('aria-label', 'Joint jar');
  container.style.position = 'fixed';
  container.style.right = '1rem';
  container.style.bottom = '1rem';
  container.style.width = '80px';
  container.style.pointerEvents = 'none';
  container.style.zIndex = '5';
  container.style.fontFamily = 'sans-serif';
  container.style.color = '#e8d7c4';
  container.style.textAlign = 'center';

  container.innerHTML = `
    <style>
      .gerald-jar {
        position: relative;
        width: 56px;
        height: 72px;
        margin: 0 auto;
        border: 3px solid #5b8c9c;
        border-top: none;
        border-radius: 0 0 14px 14px;
        background: rgba(91,140,156,0.15);
        overflow: hidden;
      }
      .gerald-jar::before {
        content: '';
        position: absolute;
        top: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 24px;
        height: 12px;
        border: 3px solid #5b8c9c;
        border-bottom: none;
        border-radius: 8px 8px 0 0;
        background: transparent;
      }
      .gerald-jar-fill {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(to top, #b87333, #e6a756);
        transition: height 0.3s ease;
        height: 0%;
      }
      .gerald-jar-label {
        margin-top: 0.4rem;
        font-size: 0.75rem;
        text-shadow: 0 1px 2px rgba(0,0,0,0.6);
      }
    </style>
    <div class="gerald-jar" id="gerald-jar-fill-container">
      <div class="gerald-jar-fill" id="gerald-jar-fill"></div>
    </div>
    <div class="gerald-jar-label" id="gerald-jar-label">Jar: 0 mis-files</div>
  `;

  root.appendChild(container);

  const fillEl = container.querySelector('#gerald-jar-fill');
  const labelEl = container.querySelector('#gerald-jar-label');

  function update() {
    const jar = getJar();
    const misFiles = jar.filter(e => e.type === 'mis-file').length;
    const cap = 10;
    const ratio = Math.min(misFiles / cap, 1);
    fillEl.style.height = (ratio * 100) + '%';
    labelEl.textContent = `Jar: ${misFiles} mis-file${misFiles === 1 ? '' : 's'}`;
  }

  update();

  window.addEventListener(EVENTS.MATCH, update);
  window.addEventListener(EVENTS.MIS_FILE, update);
  window.addEventListener(EVENTS.RESTART, update);

  return { update, container };
}
