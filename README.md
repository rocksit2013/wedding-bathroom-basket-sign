# Wedding Restroom Basket Sign & Hospitality Checklist Studio

Free, zero-dependency, MIT-licensed JavaScript print generator and embeddable web widget for **brides, grooms, maids of honor, and wedding planners** to create **exact `5 x 7 in` and `4 x 6 in` printable wedding bathroom hospitality frame signs** paired with a **single-touch, non-shared restroom hygiene checklist**.

1. **4 Editorial Stationery Palettes**: *Forest Emerald & Ivory*, *Warm Travertine & Espresso*, *Black Tie Minimal*, and *Soft Blush & Sage*
2. **Exact Tabletop Frame Dimensions**: Standard `5 x 7 in` frame or `4 x 6 in` compact vanity tray (`@page` Letter portrait + `print-color-adjust: exact`, zero Canva account or watermark)
3. **Lounge-Specific Single-Touch Hygiene Checklist**: Universal, Ladies Lounge, and Gentlemen Lounge single-touch essentials (pop-up `125 x 75 mm` oil blotting dispenser wallets, individually wrapped mints, pump lotion, stain wipes, collar stays)

- **Official Hosted Studio & Wedding Pack Selector**: [https://pleasingcare.com/wedding-bathroom-basket-sign/](https://pleasingcare.com/wedding-bathroom-basket-sign/)
- **Standalone GitHub Pages Demo**: [https://rocksit2013.github.io/wedding-bathroom-basket-sign/](https://rocksit2013.github.io/wedding-bathroom-basket-sign/)
- **Companion Quantity Planner**: [Wedding Blotting Kit Calculator](https://pleasingcare.com/wedding-blotting-calculator/) ([`rocksit2013/wedding-blotting-calculator`](https://github.com/rocksit2013/wedding-blotting-calculator))
- **Companion Weather Tool**: [PleasingCare Shine Index](https://pleasingcare.com/shine-index/) ([`rocksit2013/shine-index`](https://github.com/rocksit2013/shine-index))
- **Editorial Restroom & Welcome Bag Guide**: [Wedding Bathroom Basket & Welcome Bag Guide](https://pleasingcare.com/blog/wedding-bathroom-emergency-basket-and-welcome-bag-blotting-paper-guide/)

## Quick Start (Node.js / ESM / Browser)

```js
const { buildSignModel, renderStandalonePrintHtml } = require('./sign-studio.js');

const model = buildSignModel({
  theme: 'emerald',      // 'emerald' | 'travertine' | 'blacktie' | 'blush'
  size: '5x7',           // '5x7' | '4x6'
  lounge: 'all',         // 'all' | 'womens' | 'mens'
  preset: 'flashphotos', // 'dancefloor' | 'flashphotos' | 'hospitality'
  couple: 'Sarah & Michael',
  dateLine: 'October 10 · Charleston, SC'
});

const printableHtml = renderStandalonePrintHtml({
  theme: 'emerald',
  size: '5x7',
  couple: 'Sarah & Michael'
});
```

## Embed on a Wedding Blog or Venue Planning Page

```html
<iframe
  src="https://pleasingcare.com/wedding-bathroom-basket-sign/?embed=1"
  width="100%"
  height="640"
  style="border:1px solid #e2dcd0;border-radius:16px;"
  loading="lazy"
  title="PleasingCare Printable Wedding Restroom Basket Sign Studio">
</iframe>
```

## Run Tests

```bash
node sign-studio.test.mjs
```

## Methodology & Scope

See [`METHODOLOGY.md`](./METHODOLOGY.md) for exact tabletop frame print tolerances and single-touch restroom hygiene guidelines.

Maintained by **[PleasingCare](https://pleasingcare.com/)**. Cosmetic event-planning utility only—not medical advice. `Paper: FSC® C232489` and `"Our paper is designed to biodegrade."` apply strictly to PleasingCare's uncoated blotting paper sheets.

## License

[MIT](./LICENSE)
