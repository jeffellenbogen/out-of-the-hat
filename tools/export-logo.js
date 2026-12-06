// Exports a unicorn-in-hat design from tools/icons.html into the app.
//   - icons/icon.svg: the full app icon (with background); re-render the PNGs afterwards with make-icons.js
//   - the header logo (no background) in index.html and tools/sounds.html
// Run from the repo root: node tools/export-logo.js [B1|B2|B3]   (default B2, the chosen design; needs Playwright)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const key = process.argv[2] || 'B2';
const MANES = { B1: undefined, B2: 'pastel', B3: 'rainbow' };
if (!(key in MANES)) {
  console.error('Unknown design "' + key + '". Use one of: ' + Object.keys(MANES).join(', '));
  process.exit(1);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'icons.html'));
  // REFINED, hat, sideHorse, sparkle, svg and C are globals defined by icons.html.
  const result = await page.evaluate(({ key, mane }) => {
    const icon = REFINED.find(o => o.key === key).draw();
    const h = hat(), u = sideHorse({ mane });
    const mark = svg(u.defs, sparkle(16, 24, 6, C.gold) + sparkle(88, 36, 6, C.gold) + h.back + u.body + h.front);
    return { icon, mark };
  }, { key, mane: MANES[key] });
  await browser.close();

  // Plain ids keep the files readable and stable between exports.
  const tidy = s => s.replace(/\b(rb|mrb|cl|bg)\d+\b/g, '$1').replace(/ aria-hidden="true"/, '');
  fs.writeFileSync(path.join(root, 'icons', 'icon.svg'), tidy(result.icon) + '\n');
  console.log('wrote icons/icon.svg');

  const mark = tidy(result.mark).replace(
    '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">',
    '<svg class="hat" viewBox="0 0 100 100" aria-hidden="true">'
  );
  if (!mark.startsWith('<svg class="hat"')) throw new Error('Unexpected mark markup: ' + mark.slice(0, 80));
  for (const file of ['index.html', path.join('tools', 'sounds.html')]) {
    const full = path.join(root, file);
    const before = fs.readFileSync(full, 'utf8');
    const after = before.replace(/<svg class="hat"[\s\S]*?<\/svg>/, () => mark);
    if (after === before && !before.includes(mark)) throw new Error('No header logo found in ' + file);
    fs.writeFileSync(full, after);
    console.log('updated header logo in ' + file);
  }
  console.log('Next: node tools/make-icons.js, then bump CACHE in sw.js');
})();
