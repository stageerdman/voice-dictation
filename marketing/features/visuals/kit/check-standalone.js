// Checks ../../showcase.standalone.html really stands alone:
//  1. copies ONLY that file into a fresh empty temp folder and opens it there (desktop + phone),
//  2. fails on any failed request, any request that is not a data: URI, or any page error,
//  3. fails if any image has not decoded or any clip has no playable frame,
//  4. compares it pixel for pixel with showcase.html (stills mode, so autoplay timing can't differ).
// Usage: node check-standalone.js [shotDir]  -> exit 0 when all good; screenshots go to shotDir (default: the temp folder).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.resolve(__dirname, '../../showcase.standalone.html');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'showcase-standalone-'));
  const copy = path.join(dir, 'showcase.html');
  fs.copyFileSync(src, copy);
  const shotDir = process.argv[2] ? path.resolve(process.argv[2]) : dir;
  fs.mkdirSync(shotDir, { recursive: true });
  console.log('Testing', copy, '(folder holds only this file:', fs.readdirSync(dir).join(', ') + ')');

  const browser = await chromium.launch();
  let failed = false;
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
    const problems = [];
    page.on('request', r => { if (!/^(data:|file:\/\/.*showcase\.html$)/.test(r.url())) problems.push('external request ' + r.url().slice(0, 80)); });
    page.on('requestfailed', r => problems.push('failed ' + r.url().slice(0, 60)));
    page.on('pageerror', e => problems.push(String(e)));
    await page.goto('file://' + copy);
    await page.waitForTimeout(2500);
    const media = await page.evaluate(() => ({
      imgs: [...document.images].map(i => ({ ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth, alt: i.alt.slice(0, 30) })),
      vids: [...document.querySelectorAll('video')].map(v => ({ ok: v.readyState >= 2 && v.videoWidth > 0, w: v.videoWidth, src: v.currentSrc.slice(0, 22), playing: !v.paused })),
    }));
    for (const i of media.imgs) if (!i.ok) problems.push('image not loaded: ' + i.alt);
    for (const v of media.vids) if (!v.ok) problems.push('clip not loaded: ' + v.src);
    await page.screenshot({ path: path.join(shotDir, `standalone-${name}.png`), fullPage: true });
    console.log(`${name}: ${media.imgs.length} images ${JSON.stringify(media.imgs.map(i => i.w))}, ${media.vids.length} clips ${JSON.stringify(media.vids.map(v => [v.src, v.w, v.playing ? 'playing' : 'paused']))}`);
    console.log(`${name}: ${problems.length ? 'PROBLEMS:\n  ' + problems.join('\n  ') : 'no failed or external requests, no errors'}`);
    if (problems.length) failed = true;
    await page.close();

    // Pixel comparison with the original page, in reduced-motion mode (shows the stills, no autoplay timing).
    const shots = [];
    for (const url of ['file://' + path.resolve(__dirname, '../../showcase.html'), 'file://' + copy]) {
      const p = await browser.newPage({ viewport: vp, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      await p.goto(url);
      await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
      shots.push(await p.screenshot({ fullPage: true }));
      await p.close();
    }
    const same = shots[0].equals(shots[1]);
    console.log(`${name}: pixel-identical to showcase.html: ${same ? 'yes' : 'NO'}`);
    if (!same) failed = true;
  }
  await browser.close();
  console.log(failed ? 'FAIL' : 'PASS', '- screenshots in', shotDir);
  process.exit(failed ? 1 : 0);
})();
