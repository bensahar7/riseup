// Records a scripted walkthrough of the RiseUp prototype to a .webm video.
// Usage: node record.mjs   (after: npx playwright install chromium)
import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const proto = f => 'file://' + path.resolve(__dirname, '..', 'prototype', f).replace(/\\/g, '/');
const wait = ms => new Promise(r => setTimeout(r, ms));

const VW = 520, VH = 920;

// Injected on every page: a soft fake cursor so taps are visible in the recording.
const cursorScript = `
(function(){
  if (window.__pwc) return; window.__pwc = true;
  const c = document.createElement('div');
  c.style.cssText='position:fixed;z-index:99999;width:24px;height:24px;border-radius:50%;'
    +'background:rgba(0,0,0,.22);border:2px solid rgba(0,0,0,.45);left:-60px;top:-60px;'
    +'pointer-events:none;transition:transform .08s ease';
  const attach=()=>document.body?document.body.appendChild(c):requestAnimationFrame(attach);
  attach();
  addEventListener('mousemove',e=>{c.style.left=(e.clientX-12)+'px';c.style.top=(e.clientY-12)+'px';},true);
  addEventListener('mousedown',()=>c.style.transform='scale(.65)',true);
  addEventListener('mouseup',()=>c.style.transform='scale(1)',true);
})();`;

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: VW, height: VH },
  recordVideo: { dir: path.resolve(__dirname, 'videos'), size: { width: VW, height: VH } }
});
const page = await context.newPage();
await page.addInitScript(cursorScript);

async function center(sel, opts = {}) {
  const el = await page.waitForSelector(sel, { state: 'visible' });
  const b = await el.boundingBox();
  return { x: b.x + (opts.dx ?? b.width / 2), y: b.y + (opts.dy ?? b.height / 2), b };
}
async function moveTo(sel, opts = {}) {
  const { x, y } = await center(sel, opts);
  await page.mouse.move(x, y, { steps: 30 });
  return { x, y };
}
async function tap(sel, opts = {}) {
  await moveTo(sel, opts);
  await wait(280);
  await page.mouse.down(); await wait(110); await page.mouse.up();
  await wait(opts.after ?? 700);
}

// ---- HOME ----
await page.goto(proto('index.html'));
await wait(1600);
await moveTo('#buyHomePromo .pcta');
await wait(450);
await Promise.all([page.waitForNavigation(), tap('#buyHomePromo .pcta', { after: 200 })]);

// ---- CALCULATOR ----
await wait(1600);
await tap('#seg button[data-s="max"]',     { after: 1300 });   // max scenario
await tap('#seg button[data-s="careful"]', { after: 1000 });   // back to careful
await tap('.item[data-id="dining"]',       { after: 900 });    // cut dining
await tap('.item[data-id="shopping"]',     { after: 1400 });   // cut shopping -> warning fires

// drag the equity slider right (RTL: starts at the right edge)
const s = await center('#eq');
await page.mouse.move(s.b.x + s.b.width - 8, s.y, { steps: 8 });
await wait(300);
for (let v = 0; v <= 700000; v += 50000) {
  const pct = v / 1200000;                 // RTL fill grows from the right
  await page.mouse.move(s.b.x + s.b.width - 8 - pct * (s.b.width - 16), s.y, { steps: 3 });
  await page.$eval('#eq', (el, val) => { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  await wait(140);
}
await wait(2000);

await context.close();   // flushes the video file
await browser.close();
console.log('✓ recording saved to recording/videos/');
