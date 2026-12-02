// Renders scene.html frame by frame (headless Chromium, 2x supersampled) and
// encodes the deliverables with ffmpeg.
//
//   node render.js --frame 0 300 1680   → build/frame_0000.png … (1920×1080 stills to check)
//   node render.js                      → loop.mov (ProRes 422 HQ master), loop.mp4, loop.webm,
//                                         poster.png, plus a seam check (frame 1680 vs frame 0)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = __dirname;
const BUILD = path.join(ROOT, 'build');
const PORT = Number(process.env.PORT || 3713);
const FRAMES = 1680, FPS = 60;
const TAGS = ['-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709'];
const SCALE = 'scale=1920:1080:flags=lanczos:out_color_matrix=bt709';

const TYPES = { '.html': 'text/html', '.png': 'image/png', '.json': 'application/json', '.js': 'text/javascript' };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(rsp);
    }).listen(PORT, '127.0.0.1', () => res(srv));
  });
}

async function openScene() {
  const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(`http://127.0.0.1:${PORT}/scene.html`);
  await page.evaluate(() => window.sceneReady);
  return { browser, page };
}

async function shot(page, f) {
  await page.evaluate((n) => window.renderFrame(n), f);
  return page.screenshot({ type: 'png', animations: 'disabled', caret: 'initial' });
}

function toStill(buf, out) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', '-', '-vf', 'scale=1920:1080:flags=lanczos', out], { input: buf });
}

function psnr(a, b) {
  const r = require('child_process').spawnSync('ffmpeg', ['-i', a, '-i', b, '-lavfi', 'psnr', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = r.stderr.match(/average:(\S+)/);
  return m ? m[1] : 'n/a';
}

async function stills(frames) {
  const { browser, page } = await openScene();
  for (const f of frames) {
    const out = path.join(BUILD, `frame_${String(f).padStart(4, '0')}.png`);
    toStill(await shot(page, f), out);
    console.log('wrote', path.relative(ROOT, out));
  }
  await browser.close();
}

async function full() {
  const { browser, page } = await openScene();
  const mov = path.join(ROOT, 'loop.mov');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-vf', SCALE, '-c:v', 'prores_ks', '-profile:v', '3', '-vendor', 'apl0', '-pix_fmt', 'yuv422p10le',
    ...TAGS, '-an', '-r', String(FPS), mov], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
  const t0 = Date.now();
  for (let f = 0; f < FRAMES; f++) {
    const buf = await shot(page, f);
    if (f === 0) toStill(buf, path.join(ROOT, 'poster.png'));
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 120 === 0) console.log(`frame ${f}/${FRAMES}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await done;
  // Seam check: virtual frame 1680 must equal frame 0.
  toStill(await shot(page, FRAMES), path.join(BUILD, 'seam_1680.png'));
  toStill(await shot(page, 0), path.join(BUILD, 'seam_0000.png'));
  await browser.close();
  console.log('seam PSNR frame1680 vs frame0:', psnr(path.join(BUILD, 'seam_1680.png'), path.join(BUILD, 'seam_0000.png')));

  console.log('encoding loop.mp4 …');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mov, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '20',
    '-pix_fmt', 'yuv420p', '-profile:v', 'high', ...TAGS, '-movflags', '+faststart', '-an', path.join(ROOT, 'loop.mp4')]);
  console.log('encoding loop.webm …');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mov, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '30',
    '-row-mt', '1', '-pix_fmt', 'yuv420p', ...TAGS, '-an', path.join(ROOT, 'loop.webm')]);
  for (const f of ['loop.mov', 'loop.mp4', 'loop.webm', 'poster.png'])
    console.log(f, (fs.statSync(path.join(ROOT, f)).size / 1e6).toFixed(2), 'MB');
}

(async () => {
  fs.mkdirSync(BUILD, { recursive: true });
  const srv = await serve();
  try {
    const i = process.argv.indexOf('--frame');
    if (i >= 0) await stills(process.argv.slice(i + 1).map(Number));
    else await full();
  } finally { srv.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
