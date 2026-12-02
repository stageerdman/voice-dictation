// Pulls stills out of a rendered video and prints its stream info, so a render can be checked by eye.
//   node tools/check.js [loop.mov] 0 420 1679   → build/check_NNNN.png
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const file = path.join(ROOT, args[0] && isNaN(args[0]) ? args.shift() : 'loop.mov');
const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries',
  'stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,nb_frames,color_primaries:format=duration,size',
  '-of', 'default=nw=1', file], { encoding: 'utf8' });
console.log(probe.stdout.trim());
for (const f of args.map(Number)) {
  const out = path.join(ROOT, 'build', `check_${String(f).padStart(4, '0')}.png`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-vf', `select=eq(n\\,${f})`, '-frames:v', '1', out]);
  console.log('wrote', path.relative(ROOT, out));
}
