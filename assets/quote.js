(function () {
  'use strict';

  const canvas = document.getElementById('preview');
  const ctx = canvas.getContext('2d');
  const quoteInput = document.getElementById('quote');
  const authorInput = document.getElementById('author');
  const backgroundInput = document.getElementById('background');
  const textColorInput = document.getElementById('text-color');
  const fontSelect = document.getElementById('font');
  const sizeRange = document.getElementById('size');
  const sizeValue = document.getElementById('size-value');
  const contrastNote = document.getElementById('contrast-note');
  const download = document.getElementById('download');
  const surprise = document.getElementById('surprise');
  const presets = document.getElementById('presets');

  const FONTS = {
    sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, "Times New Roman", Times, serif',
    mono: '"Courier New", Courier, monospace',
    rounded: '"Trebuchet MS", "Segoe UI", sans-serif',
    display: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
  };

  const PRESETS = [
    { name: 'Midnight', bg: '#0f172a', fg: '#f8fafc' },
    { name: 'Sunset', bg: '#9a3412', fg: '#fff7ed' },
    { name: 'Mint', bg: '#ecfdf5', fg: '#064e3b' },
    { name: 'Lavender', bg: '#eef2ff', fg: '#1e1b4b' },
    { name: 'Cream', bg: '#fdf6e3', fg: '#3f3f46' },
    { name: 'Rose', bg: '#fff1f2', fg: '#4c0519' },
  ];

  function layout() {
    const quote = quoteInput.value.trim() || 'Your quote here';
    const author = authorInput.value.trim();
    const fontFamily = FONTS[fontSelect.value] || FONTS.sans;
    const startSize = Number(sizeRange.value);
    const padding = 130;
    const maxWidth = canvas.width - padding * 2;

    let size = startSize;
    let lines = QuoteCore.wrapText(quote, maxWidth, (text, fontSize) => {
      ctx.font = fontSize + 'px ' + fontFamily;
      return ctx.measureText(text).width;
    });
    let authorLines = author
      ? QuoteCore.wrapText(author, maxWidth, (text, fontSize) => {
          ctx.font = fontSize + 'px ' + fontFamily;
          return ctx.measureText(text).width;
        })
      : [];
    let lineHeight = Math.round(size * 1.18);
    let authorSize = Math.round(size * 0.42);
    let authorLineHeight = Math.round(authorSize * 1.35);
    let blockHeight =
      lines.length * size * lineHeight +
      (author ? authorSize * 3 + authorLines.length * authorLineHeight : 0);

    while (blockHeight > canvas.height * 0.62 && size > 24) {
      const nextSize = size - 2;
      const nextLines = QuoteCore.wrapText(quote, maxWidth, (text, fontSize) => {
        ctx.font = fontSize + 'px ' + fontFamily;
        return ctx.measureText(text).width;
      });
      const nextAuthorLines = author
        ? QuoteCore.wrapText(author, maxWidth, (text, fontSize) => {
            ctx.font = fontSize + 'px ' + fontFamily;
            return ctx.measureText(text).width;
          })
        : [];
      const nextAuthorSize = Math.round(nextSize * 0.42);
      const nextLineHeight = Math.round(nextSize * 1.18);
      const nextAuthorLineHeight = Math.round(nextAuthorSize * 1.35);
      const nextBlockHeight =
        nextLines.length * nextSize * nextLineHeight +
        (author ? nextAuthorSize * 3 + nextAuthorLines.length * nextAuthorLineHeight : 0);

      size = nextSize;
      lines = nextLines;
      authorLines = nextAuthorLines;
      lineHeight = nextLineHeight;
      authorSize = nextAuthorSize;
      authorLineHeight = nextAuthorLineHeight;
      blockHeight = nextBlockHeight;
    }

    return {
      quote,
      author,
      lines,
      authorLines,
      size,
      lineHeight,
      authorSize,
      authorLineHeight,
      fontFamily,
    };
  }

  function draw() {
    const width = canvas.width;
    const height = canvas.height;
    const background = backgroundInput.value;
    const foreground = textColorInput.value;

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = foreground;
    ctx.globalAlpha = 0.18;
    ctx.lineWidth = 8;
    ctx.strokeRect(40, 40, width - 80, height - 80);
    ctx.globalAlpha = 1;

    const data = layout();
    const blockHeight =
      data.lines.length * data.lineHeight +
      (data.author ? data.authorSize * 3 + data.authorLines.length * data.authorLineHeight : 0);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = foreground;
    ctx.font = data.size + 'px ' + data.fontFamily;

    let y = height / 2 - blockHeight / 2;
    for (const line of data.lines) {
      ctx.fillText(line, width / 2, y);
      y += data.lineHeight;
    }

    if (data.author) {
      y += data.authorSize * 1.5;
      ctx.strokeStyle = foreground;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 90, y);
      ctx.lineTo(width / 2 + 90, y);
      ctx.stroke();
      ctx.globalAlpha = 1;

      y += data.authorSize * 1.8;
      ctx.font = data.authorSize + 'px ' + data.fontFamily;
      for (const line of data.authorLines) {
        ctx.fillText(line.toUpperCase(), width / 2, y);
        y += data.authorLineHeight;
      }
    }

    if (contrastNote) {
      const ratio = QuoteCore.contrastRatio(foreground, background);
      contrastNote.textContent =
        ratio === null
          ? 'Pick valid colors.'
          : 'Contrast ratio: ' +
            ratio.toFixed(2) +
            ':1 — ' +
            (ratio < 3
              ? 'low for large text; consider stronger contrast'
              : 'adequate for large text');
      contrastNote.className = 'contrast-note ' + (ratio !== null && ratio < 3 ? 'warning' : 'ok');
    }
  }

  function updateSizeLabel() {
    sizeValue.textContent = sizeRange.value + 'px';
  }

  function redraw() {
    updateSizeLabel();
    draw();
  }

  function downloadImage() {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = QuoteCore.buildFilename(quoteInput.value, authorInput.value);
      link.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  }

  function surpriseMe() {
    const preset = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    backgroundInput.value = preset.bg;
    textColorInput.value = preset.fg;
    sizeRange.value = 40 + Math.floor(Math.random() * 40);
    redraw();
  }

  PRESETS.forEach((preset) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch';
    button.style.background = preset.bg;
    button.style.color = preset.fg;
    button.title = preset.name;
    button.setAttribute('aria-label', preset.name + ' preset');
    button.addEventListener('click', () => {
      backgroundInput.value = preset.bg;
      textColorInput.value = preset.fg;
      redraw();
    });
    presets.append(button);
  });

  [quoteInput, authorInput, backgroundInput, textColorInput, fontSelect, sizeRange].forEach((element) => {
    element.addEventListener('input', redraw);
  });

  download.addEventListener('click', downloadImage);
  surprise.addEventListener('click', surpriseMe);

  redraw();
})();
