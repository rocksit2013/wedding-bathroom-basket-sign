import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { buildSignModel, renderStandalonePrintHtml, THEMES, SIZES } = require('./sign-studio.js');

assert.ok(THEMES.emerald && THEMES.travertine && THEMES.blacktie && THEMES.blush);
assert.equal(SIZES['5x7'].widthIn, 5);
assert.equal(SIZES['4x6'].widthIn, 4);

const m = buildSignModel({
  theme: 'emerald',
  size: '5x7',
  preset: 'flashphotos',
  couple: 'Claire & Marcus',
  dateLine: 'June 14, 2027 · Austin, TX',
  lounge: 'all'
});
assert.equal(m.couple, 'Claire & Marcus');
assert.ok(m.checklist.length >= 10);
assert.ok(m.checklist[0].item.includes('Unscented Oil Blotting Dispenser Wallets'));

// XSS escaping test
const xssHtml = renderStandalonePrintHtml({ couple: '<script>alert(1)</script>' });
assert.ok(!xssHtml.includes('<script>alert(1)</script>'));
assert.ok(xssHtml.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
assert.ok(xssHtml.includes('width: 5in; height: 7in;'));

console.log('ALL wedding-bathroom-basket-sign unit tests PASSED!');
