/**
 * TobiCodes startup loader (framework-agnostic engine).
 * mountTobiCodesLoader({ site, onReady }) -> destroy()
 *   site    the element that wraps your whole app; it is revealed through the expanding circle
 *   onReady optional callback fired when the reveal finishes (a "tobicodes:ready" window event also fires)
 */
const MARKUP = `<div id="tc-loader" role="status" aria-live="polite" aria-label="Loading TobiCodes"><canvas id="tc-cv" aria-hidden="true"></canvas><i class="tc-c tl"></i><i class="tc-c tr"></i><i class="tc-c bl"></i><i class="tc-c br"></i><pre class="tc-type" id="tc-type" aria-hidden="true"></pre><div class="tc-stack"><div id="tc-logoBox"><svg viewBox="0 0 71 99" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="M15.1 98.7C14.8 98.3 14.5 98.1 13.7 98.0C13.3 97.9 12.8 97.8 12.4 97.6C12.1 97.4 11.6 97.2 11.3 97.1C11.0 97.0 10.6 96.7 10.3 96.6C10.1 96.4 9.7 96.1 9.5 96.0C8.4 95.5 4.6 91.8 4.0 90.5C3.9 90.3 3.6 90.0 3.5 89.8C2.8 89.1 2.7 88.6 3.0 87.2C3.1 86.5 3.3 85.7 3.5 85.3C3.9 84.5 3.9 84.4 4.0 83.4C4.1 83.0 4.3 82.3 4.5 81.9C4.6 81.6 4.9 80.9 4.9 80.5C5.0 80.0 5.2 79.4 5.4 79.0C5.6 78.7 5.8 78.1 5.9 77.6C6.0 77.1 6.3 76.4 6.5 75.9C6.7 75.4 7.0 74.7 7.1 74.4C7.1 74.0 7.3 73.5 7.5 73.2C7.8 72.7 8.0 72.1 8.1 71.3C8.2 70.9 8.3 70.4 8.5 70.2C9.1 69.1 9.1 68.5 8.5 67.8C8.3 67.6 8.1 67.2 8.0 66.9C7.9 66.7 7.7 66.2 7.5 65.9C7.3 65.6 6.9 64.8 6.6 63.9C5.9 61.6 5.9 61.5 5.9 49.4C6.0 38.7 6.0 38.7 6.5 37.7C6.7 37.4 6.9 36.8 7.0 36.4C7.1 35.6 7.2 35.4 7.6 34.9C7.7 34.8 7.9 34.4 8.0 34.1C8.2 33.8 8.4 33.3 8.6 33.1C9.1 32.4 12.3 29.2 12.7 29.0C12.9 28.9 13.2 28.6 13.5 28.4C13.8 28.2 14.1 28.0 14.3 27.9C14.5 27.8 14.8 27.6 15.0 27.5C15.2 27.3 15.7 27.1 16.2 26.9C16.6 26.8 17.2 26.5 17.5 26.4C17.9 26.2 18.5 26.0 18.9 25.9C19.4 25.8 20.0 25.7 20.2 25.5C20.7 25.3 21.4 25.2 23.3 24.9C24.2 24.8 24.7 24.1 25.1 22.5C25.1 22.1 25.4 21.4 25.5 21.1C25.7 20.7 25.9 20.0 26.0 19.5C26.1 19.0 26.3 18.3 26.5 17.9C26.6 17.6 26.9 16.9 26.9 16.4C27.3 14.8 27.0 14.3 25.9 14.6C25.1 14.8 24.2 14.9 22.5 15.0C19.8 15.2 18.5 15.3 17.5 15.5C16.3 15.7 11.0 16.0 8.9 15.9C7.6 15.8 7.4 15.8 6.8 15.5C6.5 15.3 6.0 15.2 5.6 15.1C5.0 15.0 4.4 14.7 4.2 14.4C4.1 14.4 3.9 14.2 3.7 14.1C2.7 13.6 1.3 11.8 0.9 10.7C0.7 10.1 0.6 9.8 0.3 9.6L0.0 9.3L0.0 6.5L0.0 3.6L0.3 3.4C0.5 3.4 0.7 3.1 0.9 2.8C1.3 2.2 1.6 2.0 2.0 2.3C2.9 2.8 4.2 3.0 8.1 3.2C14.2 3.4 30.1 3.0 31.5 2.5C31.9 2.4 32.8 2.3 36.9 2.1C38.4 2.0 39.9 1.9 40.1 1.8C40.3 1.8 41.1 1.7 41.7 1.7C42.3 1.7 43.2 1.6 43.7 1.5C45.6 1.3 47.9 1.1 50.1 1.0C53.5 0.9 54.6 0.7 55.3 0.3L55.9 -0.0L59.8 0.0L63.8 0.0L64.0 0.4C64.1 0.6 64.4 0.8 64.8 1.0C65.7 1.4 66.7 2.3 67.0 2.9C67.2 3.1 67.4 3.5 67.6 3.7C67.8 4.0 67.9 4.2 67.9 4.3C67.9 4.3 68.1 4.8 68.3 5.2C68.6 5.7 68.8 6.1 68.8 6.2C68.9 6.4 69.1 7.1 69.3 8.0C69.8 9.6 70.2 11.2 70.1 11.5C69.9 11.9 69.7 12.0 68.9 12.0C67.4 12.0 61.5 11.7 61.0 11.6C60.5 11.5 56.7 11.5 55.3 11.6C54.7 11.7 53.3 11.7 52.0 11.8C45.8 12.1 44.2 12.2 43.6 12.6C43.4 12.7 43.2 12.9 43.0 13.4C42.8 13.7 42.6 14.2 42.4 14.3C42.3 14.5 42.1 14.9 42.0 15.2C41.9 15.6 41.7 16.1 41.5 16.3C41.3 16.5 41.2 16.8 41.1 17.2C40.9 18.1 40.8 18.4 40.5 18.8C40.3 19.0 40.1 19.4 40.0 19.8C39.9 20.2 39.7 20.7 39.5 20.9C39.3 21.2 39.1 21.7 39.0 22.0C38.9 22.7 38.8 22.9 38.4 23.3C38.3 23.5 38.2 23.8 38.1 24.0C38.1 24.2 38.0 24.6 37.9 24.8C37.7 25.4 37.7 25.7 37.9 25.9C38.3 26.3 39.5 26.9 40.0 27.0C40.4 27.1 40.8 27.3 41.0 27.5C41.2 27.6 41.6 27.8 41.9 28.0C42.2 28.1 42.6 28.4 42.8 28.5C42.9 28.7 43.2 28.9 43.5 29.0C43.7 29.1 43.9 29.3 44.0 29.4C44.1 29.5 44.4 29.7 44.6 29.8C45.3 30.2 46.7 31.7 47.0 32.5C47.1 32.7 47.4 33.0 47.5 33.2C47.7 33.4 47.9 33.8 48.0 34.1C48.1 34.4 48.3 34.8 48.5 35.0C48.8 35.4 48.9 35.7 49.1 37.0C49.4 39.0 49.5 39.5 49.5 39.9C49.5 40.3 49.0 41.7 48.7 42.2C48.4 42.7 47.0 43.9 46.5 44.0C46.3 44.0 45.8 44.1 45.4 44.2C43.5 44.5 42.2 44.1 42.3 43.2C42.5 41.8 42.5 41.2 42.2 39.6C42.0 38.3 41.8 38.0 41.6 37.6C41.4 37.4 41.2 37.0 41.1 36.7C40.8 36.1 39.3 34.3 38.8 34.0C38.6 33.9 38.3 33.7 38.0 33.5C37.8 33.3 37.4 33.1 37.1 33.0C36.8 32.9 36.4 32.6 36.2 32.5C36.0 32.3 35.7 32.1 35.2 32.0C34.8 31.9 34.2 31.7 33.9 31.5C33.4 31.3 33.0 31.2 32.0 31.1C28.6 30.6 27.1 30.6 24.2 30.9C22.5 31.1 22.4 31.2 21.6 31.6C21.2 31.7 20.7 31.9 20.5 32.0C20.2 32.1 19.8 32.3 19.5 32.5C19.2 32.7 18.8 32.9 18.6 33.0C17.4 33.3 14.4 36.5 14.0 37.8C13.9 38.1 13.7 38.6 13.5 39.0C13.0 40.1 13.0 40.4 13.0 51.1C13.1 61.8 13.0 61.4 13.6 62.6C13.8 62.8 13.9 63.2 14.0 63.5C14.1 63.7 14.2 64.0 14.4 64.3C14.6 64.5 14.8 64.9 15.0 65.1C15.5 66.2 18.6 68.7 19.7 69.0C20.0 69.1 20.5 69.3 20.9 69.5C21.6 69.8 22.0 69.9 23.9 70.2C24.2 70.3 25.0 70.4 25.5 70.5C26.8 70.8 29.2 70.8 30.6 70.5C31.1 70.4 32.2 70.2 32.9 70.1C33.9 69.9 34.4 69.8 34.8 69.5C35.1 69.4 35.7 69.1 36.1 69.0C36.6 68.9 37.0 68.7 37.2 68.6C37.3 68.4 37.7 68.2 38.0 68.1C39.5 67.4 41.8 64.8 42.1 63.4C42.2 63.1 42.4 62.6 42.5 62.2L42.9 61.6L42.9 59.5C42.9 56.9 42.8 57.0 44.4 57.0C45.8 57.0 46.3 57.1 46.8 57.5C47.1 57.6 47.5 57.9 47.7 58.0C48.3 58.3 48.9 58.9 49.4 60.0L49.9 61.0L49.9 62.4C49.8 63.7 49.8 64.0 49.5 64.8C49.3 65.2 49.1 66.0 49.0 66.4C48.8 66.9 48.6 67.3 48.5 67.5C48.3 67.7 48.1 68.1 48.0 68.3C47.9 68.5 47.6 68.9 47.4 69.1C46.3 70.3 44.7 71.9 44.6 71.9C44.5 71.9 44.3 72.1 44.0 72.4C43.6 72.7 43.3 72.9 42.9 73.1C42.6 73.1 42.2 73.4 42.0 73.5C41.8 73.7 41.4 73.9 41.0 74.0C40.6 74.1 40.2 74.3 40.0 74.5C39.6 74.8 39.2 74.9 38.5 75.0C38.3 75.1 37.9 75.2 37.7 75.3C37.1 75.6 35.8 75.9 34.3 76.0C33.6 76.1 32.7 76.3 32.4 76.3C30.5 76.8 25.7 76.8 24.2 76.4C23.8 76.3 23.0 76.2 22.5 76.2C21.2 76.1 21.2 76.2 21.0 77.4C20.9 78.1 20.8 78.5 20.6 79.0C20.3 79.6 20.2 80.0 20.0 80.8C19.9 81.5 19.8 82.1 19.5 82.6C19.3 83.1 19.1 83.8 19.0 84.2C19.0 84.7 18.7 85.6 18.5 86.2C18.3 87.0 18.0 87.9 17.9 88.7C17.9 89.3 17.7 90.2 17.5 90.7C17.3 91.3 17.2 92.1 17.0 93.5C16.9 94.8 16.7 95.7 16.5 96.2C16.4 96.5 16.3 97.0 16.2 97.2C16.1 97.8 15.5 98.9 15.3 98.9C15.3 98.9 15.1 98.8 15.1 98.7Z"/></svg></div><h1 class="tc-word" id="tc-word" aria-label="TobiCodes"></h1></div><div class="tc-hud"><div class="tc-line"><i id="tc-bar"></i></div><div class="tc-foot"><p class="tc-pct" id="tc-pctBox" aria-hidden="true"><span id="tc-pct">000</span><small>%</small></p><span class="tc-st" id="tc-status">Initializing experience</span></div></div></div><div id="tc-ring" aria-hidden="true"></div>`;

function ensureFont() {
  if (document.getElementById('tc-font')) return;
  const l = document.createElement('link');
  l.id = 'tc-font'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&display=swap';
  document.head.appendChild(l);
}

export function mountTobiCodesLoader(opts) {
  if (typeof document === 'undefined' || !opts || !opts.site) return () => {};
  ensureFont();
  document.body.insertAdjacentHTML('beforeend', MARKUP);
  const html = document.documentElement, $ = id => document.getElementById('tc-' + id);
  html.classList.add('tc-loading'); opts.site.setAttribute('inert', '');
  const site = opts.site, loader = $('loader'), bar = $('bar'), pctEl = $('pct'), pctBox = $('pctBox'), statusEl = $('status'),
        ring = $('ring'), cv = $('cv'), ctx = cv.getContext('2d'), typeEl = $('type'), box = $('logoBox');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  [...'TobiCodes'].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i); s.setAttribute('aria-hidden', 'true'); if (i > 3) s.className = 'tc-dev'; $('word').appendChild(s); });

  let seen = false; try { seen = sessionStorage.getItem('tc-seen') === '1'; } catch (_) {}
  const MIN_MS = reduce ? 300 : seen ? 1400 : 4200, HOLD_MS = reduce ? 0 : seen ? 600 : 1700, HARD_MS = 9000, IMG_GIVE_UP_MS = 6500;

  // ---- real readiness ----
  const W = { dom: .15, fonts: .25, images: .3, load: .3 }, t = { dom: 0, fonts: 0, images: 0, load: 0 }, cleanups = [];
  const on = (el, ev, fn, once = true) => { el.addEventListener(ev, fn, { once }); cleanups.push(() => el.removeEventListener(ev, fn)); };
  if (document.readyState !== 'loading') t.dom = 1; else on(document, 'DOMContentLoaded', () => t.dom = 1);
  if (document.readyState === 'complete') t.load = 1; else on(window, 'load', () => t.load = 1);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => t.fonts = 1, () => t.fonts = 1);
  const imgs = [...document.images].filter(i => i.loading !== 'lazy'); let imgDone = 0;
  const imgTick = () => { imgDone++; t.images = imgs.length ? imgDone / imgs.length : 1; };
  if (!imgs.length) t.images = 1;
  imgs.forEach(img => img.complete ? imgTick() : (on(img, 'load', imgTick), on(img, 'error', imgTick)));
  const real = () => t.dom * W.dom + t.fonts * W.fonts + t.images * W.images + t.load * W.load;

  // ---- code glyph sprites ----
  const CH = '{}()<>/;=+*#$[]01&|!?:.', sprites = [];
  for (const c of CH) { const s = document.createElement('canvas'); s.width = s.height = 24; const g = s.getContext('2d'); g.fillStyle = '#fff'; g.font = '700 18px ui-monospace,Menlo,Consolas,monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 12, 13); sprites.push(s); }

  // ---- particles that become the logo ----
  const LOGO = new Path2D('M15.1 98.7C14.8 98.3 14.5 98.1 13.7 98.0C13.3 97.9 12.8 97.8 12.4 97.6C12.1 97.4 11.6 97.2 11.3 97.1C11.0 97.0 10.6 96.7 10.3 96.6C10.1 96.4 9.7 96.1 9.5 96.0C8.4 95.5 4.6 91.8 4.0 90.5C3.9 90.3 3.6 90.0 3.5 89.8C2.8 89.1 2.7 88.6 3.0 87.2C3.1 86.5 3.3 85.7 3.5 85.3C3.9 84.5 3.9 84.4 4.0 83.4C4.1 83.0 4.3 82.3 4.5 81.9C4.6 81.6 4.9 80.9 4.9 80.5C5.0 80.0 5.2 79.4 5.4 79.0C5.6 78.7 5.8 78.1 5.9 77.6C6.0 77.1 6.3 76.4 6.5 75.9C6.7 75.4 7.0 74.7 7.1 74.4C7.1 74.0 7.3 73.5 7.5 73.2C7.8 72.7 8.0 72.1 8.1 71.3C8.2 70.9 8.3 70.4 8.5 70.2C9.1 69.1 9.1 68.5 8.5 67.8C8.3 67.6 8.1 67.2 8.0 66.9C7.9 66.7 7.7 66.2 7.5 65.9C7.3 65.6 6.9 64.8 6.6 63.9C5.9 61.6 5.9 61.5 5.9 49.4C6.0 38.7 6.0 38.7 6.5 37.7C6.7 37.4 6.9 36.8 7.0 36.4C7.1 35.6 7.2 35.4 7.6 34.9C7.7 34.8 7.9 34.4 8.0 34.1C8.2 33.8 8.4 33.3 8.6 33.1C9.1 32.4 12.3 29.2 12.7 29.0C12.9 28.9 13.2 28.6 13.5 28.4C13.8 28.2 14.1 28.0 14.3 27.9C14.5 27.8 14.8 27.6 15.0 27.5C15.2 27.3 15.7 27.1 16.2 26.9C16.6 26.8 17.2 26.5 17.5 26.4C17.9 26.2 18.5 26.0 18.9 25.9C19.4 25.8 20.0 25.7 20.2 25.5C20.7 25.3 21.4 25.2 23.3 24.9C24.2 24.8 24.7 24.1 25.1 22.5C25.1 22.1 25.4 21.4 25.5 21.1C25.7 20.7 25.9 20.0 26.0 19.5C26.1 19.0 26.3 18.3 26.5 17.9C26.6 17.6 26.9 16.9 26.9 16.4C27.3 14.8 27.0 14.3 25.9 14.6C25.1 14.8 24.2 14.9 22.5 15.0C19.8 15.2 18.5 15.3 17.5 15.5C16.3 15.7 11.0 16.0 8.9 15.9C7.6 15.8 7.4 15.8 6.8 15.5C6.5 15.3 6.0 15.2 5.6 15.1C5.0 15.0 4.4 14.7 4.2 14.4C4.1 14.4 3.9 14.2 3.7 14.1C2.7 13.6 1.3 11.8 0.9 10.7C0.7 10.1 0.6 9.8 0.3 9.6L0.0 9.3L0.0 6.5L0.0 3.6L0.3 3.4C0.5 3.4 0.7 3.1 0.9 2.8C1.3 2.2 1.6 2.0 2.0 2.3C2.9 2.8 4.2 3.0 8.1 3.2C14.2 3.4 30.1 3.0 31.5 2.5C31.9 2.4 32.8 2.3 36.9 2.1C38.4 2.0 39.9 1.9 40.1 1.8C40.3 1.8 41.1 1.7 41.7 1.7C42.3 1.7 43.2 1.6 43.7 1.5C45.6 1.3 47.9 1.1 50.1 1.0C53.5 0.9 54.6 0.7 55.3 0.3L55.9 -0.0L59.8 0.0L63.8 0.0L64.0 0.4C64.1 0.6 64.4 0.8 64.8 1.0C65.7 1.4 66.7 2.3 67.0 2.9C67.2 3.1 67.4 3.5 67.6 3.7C67.8 4.0 67.9 4.2 67.9 4.3C67.9 4.3 68.1 4.8 68.3 5.2C68.6 5.7 68.8 6.1 68.8 6.2C68.9 6.4 69.1 7.1 69.3 8.0C69.8 9.6 70.2 11.2 70.1 11.5C69.9 11.9 69.7 12.0 68.9 12.0C67.4 12.0 61.5 11.7 61.0 11.6C60.5 11.5 56.7 11.5 55.3 11.6C54.7 11.7 53.3 11.7 52.0 11.8C45.8 12.1 44.2 12.2 43.6 12.6C43.4 12.7 43.2 12.9 43.0 13.4C42.8 13.7 42.6 14.2 42.4 14.3C42.3 14.5 42.1 14.9 42.0 15.2C41.9 15.6 41.7 16.1 41.5 16.3C41.3 16.5 41.2 16.8 41.1 17.2C40.9 18.1 40.8 18.4 40.5 18.8C40.3 19.0 40.1 19.4 40.0 19.8C39.9 20.2 39.7 20.7 39.5 20.9C39.3 21.2 39.1 21.7 39.0 22.0C38.9 22.7 38.8 22.9 38.4 23.3C38.3 23.5 38.2 23.8 38.1 24.0C38.1 24.2 38.0 24.6 37.9 24.8C37.7 25.4 37.7 25.7 37.9 25.9C38.3 26.3 39.5 26.9 40.0 27.0C40.4 27.1 40.8 27.3 41.0 27.5C41.2 27.6 41.6 27.8 41.9 28.0C42.2 28.1 42.6 28.4 42.8 28.5C42.9 28.7 43.2 28.9 43.5 29.0C43.7 29.1 43.9 29.3 44.0 29.4C44.1 29.5 44.4 29.7 44.6 29.8C45.3 30.2 46.7 31.7 47.0 32.5C47.1 32.7 47.4 33.0 47.5 33.2C47.7 33.4 47.9 33.8 48.0 34.1C48.1 34.4 48.3 34.8 48.5 35.0C48.8 35.4 48.9 35.7 49.1 37.0C49.4 39.0 49.5 39.5 49.5 39.9C49.5 40.3 49.0 41.7 48.7 42.2C48.4 42.7 47.0 43.9 46.5 44.0C46.3 44.0 45.8 44.1 45.4 44.2C43.5 44.5 42.2 44.1 42.3 43.2C42.5 41.8 42.5 41.2 42.2 39.6C42.0 38.3 41.8 38.0 41.6 37.6C41.4 37.4 41.2 37.0 41.1 36.7C40.8 36.1 39.3 34.3 38.8 34.0C38.6 33.9 38.3 33.7 38.0 33.5C37.8 33.3 37.4 33.1 37.1 33.0C36.8 32.9 36.4 32.6 36.2 32.5C36.0 32.3 35.7 32.1 35.2 32.0C34.8 31.9 34.2 31.7 33.9 31.5C33.4 31.3 33.0 31.2 32.0 31.1C28.6 30.6 27.1 30.6 24.2 30.9C22.5 31.1 22.4 31.2 21.6 31.6C21.2 31.7 20.7 31.9 20.5 32.0C20.2 32.1 19.8 32.3 19.5 32.5C19.2 32.7 18.8 32.9 18.6 33.0C17.4 33.3 14.4 36.5 14.0 37.8C13.9 38.1 13.7 38.6 13.5 39.0C13.0 40.1 13.0 40.4 13.0 51.1C13.1 61.8 13.0 61.4 13.6 62.6C13.8 62.8 13.9 63.2 14.0 63.5C14.1 63.7 14.2 64.0 14.4 64.3C14.6 64.5 14.8 64.9 15.0 65.1C15.5 66.2 18.6 68.7 19.7 69.0C20.0 69.1 20.5 69.3 20.9 69.5C21.6 69.8 22.0 69.9 23.9 70.2C24.2 70.3 25.0 70.4 25.5 70.5C26.8 70.8 29.2 70.8 30.6 70.5C31.1 70.4 32.2 70.2 32.9 70.1C33.9 69.9 34.4 69.8 34.8 69.5C35.1 69.4 35.7 69.1 36.1 69.0C36.6 68.9 37.0 68.7 37.2 68.6C37.3 68.4 37.7 68.2 38.0 68.1C39.5 67.4 41.8 64.8 42.1 63.4C42.2 63.1 42.4 62.6 42.5 62.2L42.9 61.6L42.9 59.5C42.9 56.9 42.8 57.0 44.4 57.0C45.8 57.0 46.3 57.1 46.8 57.5C47.1 57.6 47.5 57.9 47.7 58.0C48.3 58.3 48.9 58.9 49.4 60.0L49.9 61.0L49.9 62.4C49.8 63.7 49.8 64.0 49.5 64.8C49.3 65.2 49.1 66.0 49.0 66.4C48.8 66.9 48.6 67.3 48.5 67.5C48.3 67.7 48.1 68.1 48.0 68.3C47.9 68.5 47.6 68.9 47.4 69.1C46.3 70.3 44.7 71.9 44.6 71.9C44.5 71.9 44.3 72.1 44.0 72.4C43.6 72.7 43.3 72.9 42.9 73.1C42.6 73.1 42.2 73.4 42.0 73.5C41.8 73.7 41.4 73.9 41.0 74.0C40.6 74.1 40.2 74.3 40.0 74.5C39.6 74.8 39.2 74.9 38.5 75.0C38.3 75.1 37.9 75.2 37.7 75.3C37.1 75.6 35.8 75.9 34.3 76.0C33.6 76.1 32.7 76.3 32.4 76.3C30.5 76.8 25.7 76.8 24.2 76.4C23.8 76.3 23.0 76.2 22.5 76.2C21.2 76.1 21.2 76.2 21.0 77.4C20.9 78.1 20.8 78.5 20.6 79.0C20.3 79.6 20.2 80.0 20.0 80.8C19.9 81.5 19.8 82.1 19.5 82.6C19.3 83.1 19.1 83.8 19.0 84.2C19.0 84.7 18.7 85.6 18.5 86.2C18.3 87.0 18.0 87.9 17.9 88.7C17.9 89.3 17.7 90.2 17.5 90.7C17.3 91.3 17.2 92.1 17.0 93.5C16.9 94.8 16.7 95.7 16.5 96.2C16.4 96.5 16.3 97.0 16.2 97.2C16.1 97.8 15.5 98.9 15.3 98.9C15.3 98.9 15.1 98.8 15.1 98.7Z');
  let vw = 0, vh = 0, cx = 0, cy = 0, parts = [], N = 0, act = 0, hits = 0, shock = -1e9, ox = 0, oy = 0;
  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2); vw = innerWidth; vh = innerHeight;
    cv.width = vw * dpr; cv.height = vh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = box.getBoundingClientRect(), w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    cx = r.left + w / 2; cy = r.top + h / 2;
    const o = document.createElement('canvas'); o.width = w; o.height = h; const og = o.getContext('2d', { willReadFrequently: true });
    og.scale(w / 71, h / 99); og.fill(LOGO, 'evenodd');
    const d = og.getImageData(0, 0, w, h).data, step = w < 200 ? 4.5 : 5.5, pts = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) { const X = x | 0, Y = y | 0; if (d[(Y * w + X) * 4 + 3] > 128) pts.push([r.left + x + (Math.random() - .5) * 2, r.top + y + (Math.random() - .5) * 2]); }
    pts.sort((a, b) => (a[1] + Math.random() * 60) - (b[1] + Math.random() * 60));
    N = pts.length;
    parts = pts.map(([tx, ty], i) => ({ tx, ty, x: Math.random() * vw, y: Math.random() * vh, sx: 0, sy: 0, t0: 0, dur: 0, land: 0, st: i < act ? 2 : 0,
      c: (Math.random() * sprites.length) | 0, sp: 30 + Math.random() * 110, a: .08 + Math.random() * .22 }));
    parts.forEach(p => { if (p.st === 2) { p.x = p.tx; p.y = p.ty; } });
  }
  build(); on(window, 'resize', build, false);

  const S = 9;
  function draw(now, dt) {
    ctx.clearRect(0, 0, vw, vh);
    const sk = now - shock, amp = !reduce && sk < 380 ? 3 * (1 - sk / 380) : 0; ox = (Math.random() - .5) * amp * 2; oy = (Math.random() - .5) * amp * 2;
    if (!reduce && sk < 950) { ctx.strokeStyle = `rgba(255,255,255,${(.4 * (1 - sk / 950)).toFixed(3)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, sk * .95, 0, 6.2832); ctx.stroke(); }
    for (const p of parts) {
      let a = p.a, s = S, x = p.x, y = p.y;
      if (p.st < 2) {
        if (reduce && p.st === 0) continue;
        if (p.st === 0 || now < p.t0) { p.y += p.sp * dt; if (p.y > vh + 10) { p.y = -10; p.x = Math.random() * vw; } x = p.x; y = p.y; }
        else {
          const k = Math.min(1, (now - p.t0) / p.dur), e = 1 - Math.pow(1 - k, 3);
          x = p.sx + (p.tx - p.sx) * e; y = p.sy + (p.ty - p.sy) * e; a = p.a + (.9 - p.a) * e; p.x = x; p.y = y;
          if (k >= 1) { p.st = 2; p.land = now; }
        }
      }
      if (p.st === 2) { const f = Math.max(0, 1 - (now - p.land) / 420); x = p.tx + ox; y = p.ty + oy; a = .8 + .2 * f; s = S * (1 + f * .5); }
      ctx.globalAlpha = a; ctx.drawImage(sprites[p.c], x - s / 2, y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
  }

  // ---- typed code line ----
  const CODE = 'const tobi = new Developer();\ntobi.hit("code");\n// compiling TobiCodes…';
  let typed = -1;
  function typeTo(p) { const n = Math.round(p / 100 * CODE.length); if (n !== typed) { typed = n; typeEl.textContent = CODE.slice(0, n); } }

  // ---- loop ----
  const start = performance.now(); let shown = 0, raf = 0, last = start, finishing = false, hardTimer = 0, revealTimer = 0, solidTimer = 0, dead = false, anims = [];
  const label = p => p < 25 ? 'Initializing experience' : p < 55 ? 'Preparing interface' : p < 90 ? 'Loading components' : 'Almost ready';
  function frame(now) {
    if (dead) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!finishing) {
      const el = now - start; if (el > IMG_GIVE_UP_MS) t.images = 1;
      const target = Math.min(real() * 100, (el / MIN_MS) * 100);
      shown += (target - shown) * .1 + (target > shown ? .05 : 0); if (target - shown < .4) shown = target;
      const p = Math.min(100, shown);
      bar.style.width = p + '%'; pctBox.style.setProperty('--p', p + '%'); pctEl.textContent = String(Math.round(p)).padStart(3, '0'); statusEl.textContent = label(p); typeTo(p);
      const want = Math.min(N, Math.floor(p / 100 * N));
      while (act < want) { const q = parts[act++]; q.st = 1; q.sx = q.x; q.sy = q.y; q.t0 = reduce ? 0 : now + Math.random() * 140; q.dur = reduce ? 1 : 600 + Math.random() * 600; }
      const h = Math.floor(p / 10); if (h > hits) { hits = h; shock = now; }
      if (p >= 99.9) finish(now);
    }
    draw(now, dt); raf = requestAnimationFrame(frame);
  }
  function finish(now) {
    if (finishing) return; finishing = true; clearTimeout(hardTimer);
    bar.style.width = '100%'; pctBox.style.setProperty('--p', '100%'); pctEl.textContent = '100'; statusEl.textContent = 'Ready'; typeTo(100);
    while (act < N) { const q = parts[act++]; q.st = 1; q.sx = q.x; q.sy = q.y; q.t0 = now; q.dur = 500; }
    shock = now; try { sessionStorage.setItem('tc-seen', '1'); } catch (_) {}
    solidTimer = setTimeout(() => loader.classList.add('solid'), reduce ? 0 : 650);
    revealTimer = setTimeout(reveal, 650 + HOLD_MS);
  }
  function reveal() {
    loader.classList.add('exit');
    const done = () => { if (dead) return; destroy(); site.removeAttribute('inert'); site.style.clipPath = ''; site.classList.add('is-done'); if (opts.onReady) opts.onReady(); window.dispatchEvent(new Event('tobicodes:ready')); };
    if (reduce || !site.animate) { done(); return; }
    const opt = { duration: 1200, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' }, size = 2 * .75 * Math.hypot(innerWidth, innerHeight) / Math.SQRT2;
    ring.style.width = ring.style.height = size + 'px';
    anims.push(ring.animate([{ transform: 'translate(-50%,-50%) scale(0)' }, { transform: 'translate(-50%,-50%) scale(1)' }], opt));
    const sa = site.animate([{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], opt); anims.push(sa); sa.finished.then(done, done);
  }
  hardTimer = setTimeout(() => { t.dom = t.fonts = t.images = t.load = 1; shown = 100; finish(performance.now()); }, HARD_MS);
  raf = requestAnimationFrame(frame);
  on(window, 'pagehide', () => { cancelAnimationFrame(raf); clearTimeout(hardTimer); clearTimeout(revealTimer); });
  function destroy() {   // idempotent full cleanup (also what React StrictMode / unmount calls)
    dead = true; cancelAnimationFrame(raf); clearTimeout(hardTimer); clearTimeout(revealTimer); clearTimeout(solidTimer);
    anims.forEach(a => a.cancel()); cleanups.forEach(f => f());
    loader.remove(); ring.remove(); html.classList.remove('tc-loading');
  }
  return destroy;
}
