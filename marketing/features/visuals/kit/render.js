// Renders the feature visuals from scene.html (headless Chromium, 4 px per pt = 2x retina of a 2x close-up).
//
//   node render.js          → ../*.png stills and ../*_beat.mp4 / .webm clips
//   node render.js --stills → stills only
//
// Needs ffmpeg on PATH for the clips. Deterministic: the same input always gives the same files.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const ROOT = __dirname;
const OUT = path.resolve(ROOT, '..');
const PORT = Number(process.env.PORT || 3713);
const DSF = 4;
const FPS = 60, CLIP_SECONDS = 4;

// One entry per file: [file name, view, time in s]. Times: before the beat = listening, after = landed.
const STILLS = [
  ['anywhere_01_listening_2x.png', 'anywhere', 1.0],
  ['anywhere_02_landed_2x.png', 'anywhere', 3.0],
  ['private_01_landed_2x.png', 'private', 0],
  ['handsfree_01_listening_2x.png', 'handsfree', 1.0],
  ['handsfree_02_landed_2x.png', 'handsfree', 3.0],
];
const CLIPS = [['anywhere_beat', 'anywhere'], ['handsfree_beat', 'handsfree']];

const TYPES = { '.html': 'text/html', '.png': 'image/png' };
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

async function frame(page, view, t) {
  const size = await page.evaluate(([v, tt]) => {
    window.show(v, tt);
    const s = document.getElementById(v);
    return { width: s.offsetWidth, height: s.offsetHeight };
  }, [view, t]);
  await page.setViewportSize(size);
  return page.screenshot({ type: 'png', animations: 'disabled', caret: 'initial', clip: { x: 0, y: 0, ...size } });
}

async function encode(out, args, frames) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', ...args, out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
  for (const buf of frames) if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  ff.stdin.end();
  await done;
}

async function clip(page, name, view) {
  const frames = [];
  for (let f = 0; f < FPS * CLIP_SECONDS; f++) frames.push(await frame(page, view, f / FPS));
  const tags = ['-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-an'];
  const outs = [
    [`${name}.mp4`, ['-vf', 'scale=out_color_matrix=bt709', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-profile:v', 'high', '-tag:v', 'avc1', ...tags, '-movflags', '+faststart']],
    [`${name}.webm`, ['-vf', 'scale=out_color_matrix=bt709', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '30', '-threads', '1', '-fflags', '+bitexact',
      '-pix_fmt', 'yuv420p', ...tags]],
  ];
  for (const [file, args] of outs) {
    await encode(path.join(OUT, file), args, frames);
    console.log('wrote', file);
  }
}

(async () => {
  const srv = await serve();
  const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none'] });
  try {
    const page = await browser.newPage({ viewport: { width: 400, height: 300 }, deviceScaleFactor: DSF });
    page.on('pageerror', (e) => console.error('page error:', e.message));
    await page.goto(`http://127.0.0.1:${PORT}/scene.html`);
    await page.evaluate(() => window.ready);
    for (const [file, view, t] of STILLS) {
      fs.writeFileSync(path.join(OUT, file), await frame(page, view, t));
      console.log('wrote', file);
    }
    if (!process.argv.includes('--stills')) for (const [name, view] of CLIPS) await clip(page, name, view);
  } finally {
    await browser.close();
    srv.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
