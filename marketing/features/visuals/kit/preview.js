// Screenshots ../../showcase.html (desktop + phone) so text and pictures can be checked side by side.
// Usage: node preview.js  -> writes preview-desktop.png and preview-phone.png to the OS temp dir (or argv[2]).
const path = require('path');
const os = require('os');
const { chromium } = require('playwright');

(async () => {
  const out = process.argv[2] || os.tmpdir();
  const url = 'file://' + path.resolve(__dirname, '../../showcase.html');
  const browser = await chromium.launch();
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
    const errors = [];
    page.on('requestfailed', r => errors.push(r.url()));
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(url);
    await page.waitForTimeout(2500);
    const file = path.join(out, `preview-${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(name, file, errors.length ? 'ERRORS: ' + errors.join(', ') : 'no load errors');
  }
  await browser.close();
})();
