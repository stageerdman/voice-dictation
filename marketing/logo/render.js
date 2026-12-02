// Renders every logo PNG from the SVGs in this folder (see README.md).
// 128 px and up use the full glyph; 64, 32 and 16 use logo-small.svg,
// recoloured for dark and placed on the app-icon tile, as design.md specifies.
const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const dir = __dirname;
const out = path.join(dir, 'png');
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');

const LARGE = [1024, 512, 256, 128];
const SMALL = [64, 32, 16];
const TILE = '<rect x="100" y="100" width="824" height="824" rx="185" fill="#4A54E8"/>';

const small = read('logo-small.svg');
const smallWhite = small.replace('fill="#4A54E8"', 'fill="#FFFFFF"');

const sources = {
  'logo-light': { large: read('logo-light.svg'), small },
  'logo-dark': { large: read('logo-dark.svg'), small: smallWhite },
  'app-icon': {
    large: read('app-icon.svg'),
    small: smallWhite.replace('<g ', `${TILE}\n  <g `),
  },
};

fs.mkdirSync(out, { recursive: true });
for (const [name, svg] of Object.entries(sources)) {
  for (const size of [...LARGE, ...SMALL]) {
    const src = LARGE.includes(size) ? svg.large : svg.small;
    const png = new Resvg(src, { fitTo: { mode: 'width', value: size } }).render().asPng();
    fs.writeFileSync(path.join(out, `${name}-${size}.png`), png);
  }
}
console.log('Wrote PNGs to', path.relative(process.cwd(), out));
