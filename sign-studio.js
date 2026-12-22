/**
 * Wedding Restroom Basket Sign & Hospitality Checklist Studio
 * MIT License · Created by PleasingCare (https://pleasingcare.com/wedding-bathroom-basket-sign/)
 *
 * Pure, zero-dependency JavaScript generator for printable 5x7" and 4x6"
 * wedding restroom hospitality frame signs and non-shared hygiene basket checklists.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WeddingSignStudio = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var THEMES = {
    emerald: {
      key: 'emerald',
      label: 'Forest Emerald & Ivory',
      bg: '#fbfaf6',
      border: '#1c5b43',
      innerRule: '#c7d8cf',
      eyebrow: '#1c5b43',
      title: '#143326',
      body: '#3c4943',
      accent: '#8a6f3e'
    },
    travertine: {
      key: 'travertine',
      label: 'Warm Travertine & Espresso',
      bg: '#f7f3eb',
      border: '#6d5c49',
      innerRule: '#dfd5c5',
      eyebrow: '#7a654e',
      title: '#2b231c',
      body: '#4e443a',
      accent: '#8c7358'
    },
    blacktie: {
      key: 'blacktie',
      label: 'Black Tie Minimal',
      bg: '#ffffff',
      border: '#181a19',
      innerRule: '#d8dad8',
      eyebrow: '#4a4f4c',
      title: '#111312',
      body: '#373b39',
      accent: '#6e7370'
    },
    blush: {
      key: 'blush',
      label: 'Soft Blush & Sage',
      bg: '#fcf8f7',
      border: '#9e6b72',
      innerRule: '#ead7d9',
      eyebrow: '#8b5a61',
      title: '#382226',
      body: '#543d41',
      accent: '#4a6b5b'
    }
  };

  var SIZES = {
    '5x7': { key: '5x7', label: '5 × 7 in (Standard Tabletop Frame)', widthIn: 5, heightIn: 7 },
    '4x6': { key: '4x6', label: '4 × 6 in (Compact Vanity Tray)', widthIn: 4, heightIn: 6 }
  };

  var HEADLINES = {
    dancefloor: {
      title: 'Refresh & Return to the Dance Floor',
      body: 'Please help yourself to anything you need to freshen up, stay comfortable, and celebrate with us all evening.'
    },
    flashphotos: {
      title: 'A Little Touch-Up Before Flash Photos',
      body: 'From oil blotting sheets to mints and hair pins—take whatever keeps you feeling fresh and camera-ready tonight.'
    },
    hospitality: {
      title: 'For Our Wedding Guests',
      body: 'So glad you are celebrating here with us. Please enjoy these hospitality essentials with our compliments.'
    }
  };

  var CHECKLIST_ITEMS = {
    universal: [
      { item: 'Unscented Oil Blotting Dispenser Wallets (2–3 × 100-sheet pop-up packs per tray)', category: 'Shine & Camera Prep', note: 'Single-sheet dispenser keeps remaining 125 × 75 mm sheets untouched; zero white powder dust on dark outfits' },
      { item: 'Individually Wrapped Breath Mints & Floss Picks', category: 'Freshness', note: 'Avoid open bowls—wrapped pieces stay hygienic all night' },
      { item: 'Stain-Remover Wipes or Tide-to-Go Pens (2)', category: 'Wardrobe Rescue', note: 'Quick red-wine and sauce spot rescue' },
      { item: 'Adhesive Bandages & Blister Cushions', category: 'Dance-Floor Comfort', note: 'Essential for dress shoes and heels after dinner' },
      { item: 'Lint Roller (1 mini sheet-peel roller)', category: 'Wardrobe Rescue', note: 'Clears wool tuxedos and dark eveningwear' },
      { item: 'Unscented Hand Lotion (pump bottle)', category: 'Comfort', note: 'Pump dispenser avoids shared jars' }
    ],
    womens_extra: [
      { item: 'Bobby Pins, Neutral Hair Ties & Mini Claw Clips', category: 'Hair Rescue', note: 'Place in a small ceramic dish beside the mirror' },
      { item: 'Clear Fashion Tape & Safety Pins', category: 'Wardrobe Rescue', note: 'Fixes loose hems, straps, and wrap dresses' },
      { item: 'Tampons & Panty Liners (unscented)', category: 'Essentials', note: 'Tuck neatly in the back row of the tray' }
    ],
    mens_extra: [
      { item: 'Collar Stays & Black Safety Pins', category: 'Suit Rescue', note: 'Keeps dress shirt collars crisp for late portraits' },
      { item: 'Individually Wrapped Lens & Glasses Wipes', category: 'Camera Prep', note: 'Clears humid outdoor condensation off eyeglasses' }
    ]
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildSignModel(opts) {
    var o = opts || {};
    var theme = THEMES[o.theme] || THEMES.emerald;
    var size = SIZES[o.size] || SIZES['5x7'];
    var preset = HEADLINES[o.preset] || HEADLINES.dancefloor;
    var couple = String(o.couple != null ? o.couple : 'Sarah & Michael').trim().slice(0, 60) || 'With Love';
    var dateLine = String(o.dateLine != null ? o.dateLine : 'Forever Grateful You Are Here').trim().slice(0, 70);
    var customTitle = String(o.customTitle || '').trim().slice(0, 80);
    var customBody = String(o.customBody || '').trim().slice(0, 240);
    var lounge = o.lounge === 'womens' ? 'womens' : (o.lounge === 'mens' ? 'mens' : 'all');

    var eyebrow = lounge === 'womens'
      ? 'LADIES LOUNGE HOSPITALITY'
      : (lounge === 'mens' ? 'GENTLEMEN LOUNGE HOSPITALITY' : 'WEDDING GUEST HOSPITALITY');

    var list = CHECKLIST_ITEMS.universal.slice();
    if (lounge === 'womens' || lounge === 'all') {
      list = list.concat(CHECKLIST_ITEMS.womens_extra);
    }
    if (lounge === 'mens' || lounge === 'all') {
      list = list.concat(CHECKLIST_ITEMS.mens_extra);
    }

    return {
      theme: theme,
      size: size,
      lounge: lounge,
      eyebrow: eyebrow,
      title: customTitle || preset.title,
      body: customBody || preset.body,
      couple: couple,
      dateLine: dateLine,
      checklist: list
    };
  }

  function renderStandalonePrintHtml(opts) {
    var m = buildSignModel(opts);
    var wIn = m.size.widthIn;
    var hIn = m.size.heightIn;
    return '<!doctype html><html lang="en"><head><meta charset="utf-8" />'
      + '<title>' + escapeHtml(m.couple) + ' — Printable Wedding Restroom Sign (' + m.size.key + ')<' + '/title>'
      + '<style>'
      + '@page { size: letter portrait; margin: 0.5in; }'
      + '* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }'
      + 'body { margin: 0; padding: 24px; background: #f3f0e8; display: grid; place-items: center; min-height: 100vh; font-family: Georgia, "Times New Roman", serif; }'
      + '.frame { width: ' + wIn + 'in; height: ' + hIn + 'in; background: ' + m.theme.bg + '; border: 2px solid ' + m.theme.border + '; padding: 0.24in; position: relative; display: flex; box-shadow: 0 10px 30px rgba(0,0,0,0.08); }'
      + '.inner { border: 1px solid ' + m.theme.innerRule + '; flex: 1; padding: ' + (wIn === 4 ? '0.32in 0.28in' : '0.48in 0.4in') + '; display: flex; flex-direction: column; justify-content: space-between; text-align: center; }'
      + '.eyebrow { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: ' + (wIn === 4 ? '8.5pt' : '9.5pt') + '; letter-spacing: 0.18em; text-transform: uppercase; color: ' + m.theme.eyebrow + '; font-weight: 600; }'
      + 'h1 { margin: 0.16in 0 0.14in; font-size: ' + (wIn === 4 ? '18pt' : '23pt') + '; line-height: 1.22; font-weight: 400; color: ' + m.theme.title + '; }'
      + '.rule { width: 0.75in; height: 1px; background: ' + m.theme.accent + '; margin: 0 auto 0.16in; opacity: 0.65; }'
      + 'p.body { margin: 0 auto; max-width: 92%; font-size: ' + (wIn === 4 ? '10.5pt' : '12pt') + '; line-height: 1.58; color: ' + m.theme.body + '; }'
      + '.sig { margin-top: 0.2in; }'
      + '.couple { font-size: ' + (wIn === 4 ? '13pt' : '15.5pt') + '; font-style: italic; color: ' + m.theme.title + '; margin: 0 0 4px; }'
      + '.date { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 8.5pt; letter-spacing: 0.1em; text-transform: uppercase; color: ' + m.theme.eyebrow + '; margin: 0; }'
      + '.toolbar { margin-bottom: 16px; font-family: -apple-system, sans-serif; text-align: center; }'
      + '.toolbar button { padding: 10px 18px; border-radius: 999px; border: 1px solid #1c5b43; background: #1c5b43; color: #fff; font-weight: 600; cursor: pointer; font-size: 14px; }'
      + '@media print { body { background: #fff; padding: 0; min-height: auto; } .toolbar { display: none !important; } .frame { box-shadow: none; margin: 0 auto; } }'
      + '<' + '/style><' + '/head><body>'
      + '<div><div class="toolbar"><button onclick="window.print()">Print ' + escapeHtml(m.size.key) + ' Tent Sign (or Save as PDF)</button></div>'
      + '<div class="frame"><div class="inner">'
      + '<div class="eyebrow">' + escapeHtml(m.eyebrow) + '</div>'
      + '<div><h1>' + escapeHtml(m.title) + '</h1><div class="rule"></div><p class="body">' + escapeHtml(m.body) + '</p></div>'
      + '<div class="sig"><p class="couple">' + escapeHtml(m.couple) + '</p>'
      + (m.dateLine ? '<p class="date">' + escapeHtml(m.dateLine) + '</p>' : '')
      + '</div></div></div></div><' + '/body><' + '/html>';
  }

  return {
    THEMES: THEMES,
    SIZES: SIZES,
    HEADLINES: HEADLINES,
    buildSignModel: buildSignModel,
    renderStandalonePrintHtml: renderStandalonePrintHtml
  };
});
