(function (global) {
  'use strict';

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'quote-card';
  }

  function buildFilename(quote, author, extension) {
    const ext = String(extension || 'png').replace(/^\./, '').toLowerCase() || 'png';
    return slugify(quote || author) + '.' + ext;
  }

  function wrapText(text, maxWidth, measure) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [''];
    const lines = [];
    let line = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = line + ' ' + words[i];
      if (measure(candidate) <= maxWidth) {
        line = candidate;
      } else {
        lines.push(line);
        line = words[i];
      }
    }
    lines.push(line);
    return lines;
  }

  function hexToRgb(hex) {
    let value = String(hex || '').trim().replace(/^#/, '');
    if (value.length === 3) value = value.split('').map((char) => char + char).join('');
    if (!/^[0-9a-f]{6}$/i.test(value)) return null;
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16),
    };
  }

  function relativeLuminance(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;
    const channel = (value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function contrastRatio(foreground, background) {
    const a = relativeLuminance(foreground);
    const b = relativeLuminance(background);
    if (a === null || b === null) return null;
    const light = Math.max(a, b);
    const dark = Math.min(a, b);
    return (light + 0.05) / (dark + 0.05);
  }

  const api = { slugify, buildFilename, wrapText, hexToRgb, relativeLuminance, contrastRatio };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.QuoteCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
