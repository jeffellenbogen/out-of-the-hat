// Renders the PNG app icons from icons/icon.svg.
// Run from the repo root: node tools/make-icons.js   (needs Playwright: npm i -D playwright)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const svg = fs.readFileSync(path.join(root, 'icons', 'icon.svg'), 'utf8');

// [file, size, artwork scale]. The maskable icon keeps the artwork inside Android's central safe zone.
const ICONS = [
  ['apple-touch-icon.png', 180, 1],
  ['icon-192.png', 192, 1],
  ['icon-512.png', 512, 1],
  ['icon-maskable-512.png', 512, 0.8],
  ['favicon-32.png', 32, 1]
];

(async () => {
  const browser = await chromium.launch();
  for (const [file, size, scale] of ICONS) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    const inner = Math.round(size * scale);
    // The icon's own background fills the tile; for the maskable icon it is stretched behind the smaller artwork.
    const background = svg.replace(/<svg /, `<svg preserveAspectRatio="xMidYMid slice" `);
    await page.setContent(`<!doctype html><style>
      html, body { margin: 0; }
      .tile { position: relative; width: ${size}px; height: ${size}px; overflow: hidden; }
      .tile > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .art { position: absolute; left: ${(size - inner) / 2}px; top: ${(size - inner) / 2}px; width: ${inner}px; height: ${inner}px; }
      .art svg { width: 100%; height: 100%; display: block; }
    </style><div class="tile">${scale < 1 ? background : ''}<div class="art">${svg}</div></div>`);
    await page.screenshot({ path: path.join(root, 'icons', file) });
    await page.close();
    console.log('wrote icons/' + file);
  }
  await browser.close();
})();
