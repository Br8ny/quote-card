(function () {
  'use strict';

  const canvas = document.getElementById('preview');
  const ctx = canvas.getContext('2d');

  const quoteInput = document.getElementById('quote');
  const authorInput = document.getElementById('author');
  const footerInput = document.getElementById('footer');

  const fontSelect = document.getElementById('font');
  const fontFile = document.getElementById('font-file');
  const fontList = document.getElementById('font-list');

  const sizeRange = document.getElementById('size');
  const sizeValue = document.getElementById('size-value');
  const lineHeightRange = document.getElementById('line-height');
  const lineHeightValue = document.getElementById('line-height-value');
  const letterSpacingRange = document.getElementById('letter-spacing');
  const letterSpacingValue = document.getElementById('letter-spacing-value');
  const alignSelect = document.getElementById('align');
  const boldInput = document.getElementById('bold');
  const italicInput = document.getElementById('italic');
  const transformSelect = document.getElementById('transform');

  const bgModeSelect = document.getElementById('bg-mode');
  const bgColorInput = document.getElementById('bg-color');
  const bgColor2Input = document.getElementById('bg-color2');
  const bgAngleRange = document.getElementById('bg-angle');
  const bgAngleValue = document.getElementById('bg-angle-value');
  const textColorInput = document.getElementById('text-color');
  const bgImage = document.getElementById('bg-image');
  const bgFitSelect = document.getElementById('bg-fit');
  const bgClear = document.getElementById('bg-clear');

  const paddingRange = document.getElementById('padding');
  const paddingValue = document.getElementById('padding-value');
  const positionSelect = document.getElementById('position');
  const shadowEnabledInput = document.getElementById('shadow-enabled');
  const shadowColorInput = document.getElementById('shadow-color');
  const shadowBlurRange = document.getElementById('shadow-blur');
  const shadowBlurValue = document.getElementById('shadow-blur-value');
  const shadowXRange = document.getElementById('shadow-x');
  const shadowXValue = document.getElementById('shadow-x-value');
  const shadowYRange = document.getElementById('shadow-y');
  const shadowYValue = document.getElementById('shadow-y-value');

  const exportSize = document.getElementById('export-size');
  const exportFormat = document.getElementById('export-format');
  const qualityRange = document.getElementById('quality');
  const qualityValue = document.getElementById('quality-value');
  const templateSelect = document.getElementById('template');
  const reset = document.getElementById('reset');
  const surprise = document.getElementById('surprise');
  const download = document.getElementById('download');
  const contrastNote = document.getElementById('contrast-note');
  const themeToggle = document.getElementById('theme-toggle');
  const THEME_KEY = 'quote-card-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  } catch (error) {
    applyTheme('light');
  }

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {}
  });

  const FONTS = {
    sans: { label: 'Sans / system', css: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
    serif: { label: 'Serif', css: 'Georgia, "Times New Roman", Times, serif' },
    mono: { label: 'Monospace', css: '"Courier New", Courier, monospace' },
    rounded: { label: 'Rounded', css: '"Trebuchet MS", "Segoe UI", sans-serif' },
    display: { label: 'Display serif', css: '"Palatino Linotype", "Book Antiqua", Georgia, serif' },
  };

  const TEMPLATES = {
    midnight: {
      bgMode: 'gradient', bgColor: '#0f172a', bgColor2: '#1e293b', bgAngle: 135,
      textColor: '#f8fafc', font: 'serif', size: 64, lineHeight: 1.15, letterSpacing: 0,
      align: 'center', bold: false, italic: false, transform: 'none',
      padding: 130, position: 'center', shadowEnabled: false,
      shadowColor: '#000000', shadowBlur: 24, shadowOffsetX: 0, shadowOffsetY: 8,
    },
    sunset: {
      bgMode: 'gradient', bgColor: '#7c2d12', bgColor2: '#f97316', bgAngle: 45,
      textColor: '#fff7ed', font: 'rounded', size: 72, lineHeight: 1.1, letterSpacing: 1,
      align: 'left', bold: true, italic: false, transform: 'none',
      padding: 120, position: 'center', shadowEnabled: true,
      shadowColor: '#431407', shadowBlur: 30, shadowOffsetX: 0, shadowOffsetY: 12,
    },
    mint: {
      bgMode: 'gradient', bgColor: '#ecfdf5', bgColor2: '#a7f3d0', bgAngle: 90,
      textColor: '#064e3b', font: 'sans', size: 60, lineHeight: 1.25, letterSpacing: 0,
      align: 'center', bold: false, italic: false, transform: 'none',
      padding: 140, position: 'center', shadowEnabled: false,
      shadowColor: '#064e3b', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
    },
    lavender: {
      bgMode: 'gradient', bgColor: '#eef2ff', bgColor2: '#c7d2fe', bgAngle: 120,
      textColor: '#1e1b4b', font: 'display', size: 66, lineHeight: 1.2, letterSpacing: 0,
      align: 'right', bold: false, italic: true, transform: 'none',
      padding: 120, position: 'top', shadowEnabled: false,
      shadowColor: '#1e1b4b', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
    },
    cream: {
      bgMode: 'solid', bgColor: '#fdf6e3', bgColor2: '#fdf6e3', bgAngle: 0,
      textColor: '#3f3f46', font: 'serif', size: 62, lineHeight: 1.3, letterSpacing: 0,
      align: 'center', bold: false, italic: false, transform: 'none',
      padding: 140, position: 'bottom', shadowEnabled: false,
      shadowColor: '#000000', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
    },
    rose: {
      bgMode: 'gradient', bgColor: '#fff1f2', bgColor2: '#fecdd3', bgAngle: 60,
      textColor: '#4c0519', font: 'rounded', size: 68, lineHeight: 1.15, letterSpacing: 2,
      align: 'center', bold: true, italic: false, transform: 'uppercase',
      padding: 130, position: 'center', shadowEnabled: false,
      shadowColor: '#4c0519', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
    },
  };

  const DEFAULTS = {
    quote: 'No one can make you feel inferior without your consent.',
    author: 'Eleanor Roosevelt',
    footer: '',
    bgMode: 'solid',
    bgColor: '#0f172a',
    bgColor2: '#1e293b',
    bgAngle: 135,
    textColor: '#f8fafc',
    font: 'sans',
    size: 64,
    lineHeight: 1.2,
    letterSpacing: 0,
    align: 'center',
    bold: false,
    italic: false,
    transform: 'none',
    padding: 130,
    position: 'center',
    shadowEnabled: false,
    shadowColor: '#000000',
    shadowBlur: 24,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    exportSize: '1200',
    exportFormat: 'image/png',
    quality: 90,
  };

  let uploadedFonts = [];
  let fontSerial = 0;
  let backgroundImage = null;
  let backgroundObjectUrl = null;

  function fontCss(value) {
    if (FONTS[value]) return FONTS[value].css;
    return '"' + value + '"';
  }

  function fontString(familyCss, size, bold, italic) {
    return (italic ? 'italic ' : '') + (bold ? '700 ' : '') + size + 'px ' + familyCss;
  }

  function transformText(text, mode) {
    if (mode === 'uppercase') return text.toUpperCase();
    if (mode === 'lowercase') return text.toLowerCase();
    if (mode === 'capitalize') return text.replace(/\b\w/g, (char) => char.toUpperCase());
    return text;
  }

  function measure(text, font, letterSpacing) {
    ctx.font = font;
    if ('letterSpacing' in ctx) ctx.letterSpacing = letterSpacing + 'px';
    const width = ctx.measureText(text).width;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    return width;
  }

  function computeLayout(s, width, height) {
    const padding = s.padding;
    const maxWidth = Math.max(10, width - padding * 2);
    const available = Math.max(10, height - padding * 2);
    const quoteText = transformText(s.quote, s.transform);
    const hasAuthor = s.author.trim().length > 0;
    const hasFooter = s.footer.trim().length > 0;

    function build(size) {
      const qFont = fontString(fontCss(s.font), size, s.bold, s.italic);
      const aSize = Math.max(12, Math.round(size * 0.42));
      const fSize = Math.max(11, Math.round(size * 0.3));
      const qLH = size * s.lineHeight;
      const aLH = aSize * 1.4;
      const fLH = fSize * 1.4;
      const aFont = fontString(fontCss(s.font), aSize, false, false);
      const fFont = fontString(fontCss(s.font), fSize, false, false);

      const qLines = s.quote.trim()
        ? QuoteCore.wrapText(quoteText, maxWidth, (text) => measure(text, qFont, s.letterSpacing))
        : [''];
      const aLines = hasAuthor
        ? QuoteCore.wrapText(s.author, maxWidth, (text) => measure(text, aFont, 0))
        : [];
      const fLines = hasFooter
        ? QuoteCore.wrapText(s.footer, maxWidth, (text) => measure(text, fFont, 0))
        : [];

      const total =
        qLines.length * qLH +
        (hasAuthor ? aSize * 1.2 + aLines.length * aLH : 0) +
        (hasFooter ? fSize * 1.8 + fLines.length * fLH : 0);

      return {
        size, qFont, aFont, fFont, aSize, fSize, qLH, aLH, fLH,
        qLines, aLines, fLines, total,
      };
    }

    let layout = build(s.fontSize);
    while (layout.total > available && layout.size > 18) {
      layout = build(Math.max(18, layout.size - 2));
    }

    let startY;
    if (s.position === 'top') startY = padding;
    else if (s.position === 'bottom') startY = height - padding - layout.total;
    else startY = padding + (available - layout.total) / 2;
    startY = Math.max(padding, Math.min(startY, height - padding - layout.total));

    return Object.assign({}, layout, { padding, maxWidth, available, startY });
  }

  function drawBackground(width, height, s) {
    if (s.bgMode === 'image' && s.backgroundImage && s.backgroundImage.complete && s.backgroundImage.naturalWidth > 0) {
      const image = s.backgroundImage;
      ctx.fillStyle = s.bgColor;
      ctx.fillRect(0, 0, width, height);

      const scale = s.backgroundFit === 'contain'
        ? Math.min(width / image.width, height / image.height)
        : Math.max(width / image.width, height / image.height);
      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;
      ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
      return;
    }

    if (s.bgMode === 'gradient') {
      const angle = (s.bgAngle * Math.PI) / 180;
      const length = Math.hypot(width, height) / 2;
      const x0 = width / 2 - Math.cos(angle) * length;
      const y0 = height / 2 - Math.sin(angle) * length;
      const x1 = width / 2 + Math.cos(angle) * length;
      const y1 = height / 2 + Math.sin(angle) * length;
      const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
      gradient.addColorStop(0, s.bgColor);
      gradient.addColorStop(1, s.bgColor2);
      ctx.fillStyle = gradient;
    } else {
      ctx.fillStyle = s.bgColor;
    }

    ctx.fillRect(0, 0, width, height);
  }

  function applyShadow(s, enabled) {
    if (enabled) {
      ctx.shadowColor = s.shadowColor;
      ctx.shadowBlur = s.shadowBlur;
      ctx.shadowOffsetX = s.shadowOffsetX;
      ctx.shadowOffsetY = s.shadowOffsetY;
    } else {
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    }
  }

  function drawTextLines(lines, font, lineHeight, x, startY, letterSpacing, color) {
    ctx.font = font;
    ctx.fillStyle = color;
    if ('letterSpacing' in ctx) ctx.letterSpacing = letterSpacing + 'px';
    let y = startY;
    for (const line of lines) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }

  function readState() {
    return {
      quote: quoteInput.value,
      author: authorInput.value,
      footer: footerInput.value,
      font: fontSelect.value,
      fontSize: Number(sizeRange.value),
      lineHeight: Number(lineHeightRange.value),
      letterSpacing: Number(letterSpacingRange.value),
      align: alignSelect.value,
      bold: boldInput.checked,
      italic: italicInput.checked,
      transform: transformSelect.value,
      bgMode: bgModeSelect.value,
      bgColor: bgColorInput.value,
      bgColor2: bgColor2Input.value,
      bgAngle: Number(bgAngleRange.value),
      textColor: textColorInput.value,
      padding: Number(paddingRange.value),
      position: positionSelect.value,
      shadowEnabled: shadowEnabledInput.checked,
      shadowColor: shadowColorInput.value,
      shadowBlur: Number(shadowBlurRange.value),
      shadowOffsetX: Number(shadowXRange.value),
      shadowOffsetY: Number(shadowYRange.value),
      backgroundImage,
      backgroundFit: bgFitSelect.value,
    };
  }

  function draw() {
    const width = canvas.width;
    const height = canvas.height;
    const s = readState();

    drawBackground(width, height, s);

    const layout = computeLayout(s, width, height);
    const hasAuthor = s.author.trim().length > 0;
    const hasFooter = s.footer.trim().length > 0;
    const x = s.align === 'left'
      ? layout.padding
      : s.align === 'right'
        ? width - layout.padding
        : width / 2;

    ctx.textAlign = s.align;
    ctx.textBaseline = 'top';

    let y = layout.startY;
    applyShadow(s, s.shadowEnabled);
    drawTextLines(layout.qLines, layout.qFont, layout.qLH, x, y, s.letterSpacing, s.textColor);
    y += layout.qLines.length * layout.qLH;

    if (hasAuthor) {
      y += layout.aSize * 1.2;
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = s.textColor;
      const lineX = s.align === 'left'
        ? layout.padding
        : s.align === 'right'
          ? width - layout.padding - 80
          : width / 2 - 40;
      ctx.fillRect(lineX, y, 80, 4);
      ctx.globalAlpha = 1;

      y += layout.aSize * 1.2;
      applyShadow(s, s.shadowEnabled);
      drawTextLines(layout.aLines, layout.aFont, layout.aLH, x, y, 0, s.textColor);
      y += layout.aLines.length * layout.aLH;
    }

    if (hasFooter) {
      y += layout.fSize * 1.8;
      applyShadow(s, s.shadowEnabled);
      drawTextLines(layout.fLines, layout.fFont, layout.fLH, x, y, 0, s.textColor);
    }

    applyShadow(s, false);

    if (contrastNote) {
      if (s.bgMode === 'image') {
        contrastNote.textContent = 'Background image: check contrast manually.';
        contrastNote.className = 'contrast-note ok';
      } else {
        const ratio = QuoteCore.contrastRatio(s.textColor, s.bgColor);
        contrastNote.textContent = ratio === null
          ? 'Pick valid colors.'
          : 'Contrast ratio: ' + ratio.toFixed(2) + ':1 — ' +
            (ratio < 3 ? 'low for large text; consider stronger contrast' : 'adequate for large text');
        contrastNote.className = 'contrast-note ' + (ratio !== null && ratio < 3 ? 'warning' : 'ok');
      }
    }
  }

  function syncLabels() {
    sizeValue.textContent = sizeRange.value + 'px';
    lineHeightValue.textContent = Number(lineHeightRange.value).toFixed(2);
    letterSpacingValue.textContent = letterSpacingRange.value + 'px';
    bgAngleValue.textContent = bgAngleRange.value + 'deg';
    paddingValue.textContent = paddingRange.value + 'px';
    shadowBlurValue.textContent = shadowBlurRange.value + 'px';
    shadowXValue.textContent = shadowXRange.value + 'px';
    shadowYValue.textContent = shadowYRange.value + 'px';
    qualityValue.textContent = qualityRange.value + '%';
    qualityRange.disabled = exportFormat.value === 'image/png';

    const extension = exportFormat.value === 'image/jpeg'
      ? 'JPG'
      : exportFormat.value === 'image/webp'
        ? 'WEBP'
        : 'PNG';
    download.textContent = 'Download ' + extension;
  }

  function redraw() {
    syncLabels();
    draw();
  }

  function downloadImage() {
    const format = exportFormat.value;
    const quality = Number(qualityRange.value) / 100;
    const extension = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = QuoteCore.buildFilename(quoteInput.value, authorInput.value, extension);
      link.click();
      URL.revokeObjectURL(url);
    }, format, format === 'image/png' ? undefined : quality);
  }

  function applyTemplate(key) {
    const template = TEMPLATES[key];
    if (!template) return;

    const mapping = {
      bgMode: bgModeSelect,
      bgColor: bgColorInput,
      bgColor2: bgColor2Input,
      bgAngle: bgAngleRange,
      textColor: textColorInput,
      font: fontSelect,
      size: sizeRange,
      lineHeight: lineHeightRange,
      letterSpacing: letterSpacingRange,
      align: alignSelect,
      bold: boldInput,
      italic: italicInput,
      transform: transformSelect,
      padding: paddingRange,
      position: positionSelect,
      shadowEnabled: shadowEnabledInput,
      shadowColor: shadowColorInput,
      shadowBlur: shadowBlurRange,
      shadowOffsetX: shadowXRange,
      shadowOffsetY: shadowYRange,
    };

    for (const [name, element] of Object.entries(mapping)) {
      if (template[name] === undefined) continue;
      if (element.type === 'checkbox') element.checked = Boolean(template[name]);
      else element.value = template[name];
    }

    templateSelect.value = key;
    redraw();
  }

  function setValues(values) {
    const mapping = {
      quote: quoteInput,
      author: authorInput,
      footer: footerInput,
      bgMode: bgModeSelect,
      bgColor: bgColorInput,
      bgColor2: bgColor2Input,
      bgAngle: bgAngleRange,
      textColor: textColorInput,
      font: fontSelect,
      size: sizeRange,
      lineHeight: lineHeightRange,
      letterSpacing: letterSpacingRange,
      align: alignSelect,
      bold: boldInput,
      italic: italicInput,
      transform: transformSelect,
      padding: paddingRange,
      position: positionSelect,
      shadowEnabled: shadowEnabledInput,
      shadowColor: shadowColorInput,
      shadowBlur: shadowBlurRange,
      shadowOffsetX: shadowXRange,
      shadowOffsetY: shadowYRange,
      exportSize: exportSize,
      exportFormat: exportFormat,
      quality: qualityRange,
    };

    for (const [name, element] of Object.entries(mapping)) {
      if (values[name] === undefined) continue;
      if (element.type === 'checkbox') element.checked = Boolean(values[name]);
      else element.value = values[name];
    }
  }

  function resetAll() {
    setValues(DEFAULTS);
    templateSelect.value = 'custom';
    const size = Number(DEFAULTS.exportSize);
    canvas.width = size;
    canvas.height = size;
    redraw();
  }

  function surpriseMe() {
    const keys = Object.keys(TEMPLATES);
    const key = keys[Math.floor(Math.random() * keys.length)];
    applyTemplate(key);
    sizeRange.value = 40 + Math.floor(Math.random() * 61);
    redraw();
  }

  async function addFontFiles(files) {
    if (typeof FontFace === 'undefined') {
      console.error('Font loading is not supported in this browser.');
      return;
    }

    for (const file of files) {
      if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) continue;
      try {
        const buffer = await file.arrayBuffer();
        const family = 'Uploaded ' + (++fontSerial) + ' ' + file.name.replace(/\.[^.]+$/, '');
        const face = new FontFace(family, buffer);
        await face.load();
        document.fonts.add(face);
        uploadedFonts.push({ family, label: file.name });
      } catch (error) {
        console.error('Could not load font:', file.name, error);
      }
    }

    refreshFontOptions();
    renderFontList();
    if (uploadedFonts.length > 0) {
      fontSelect.value = uploadedFonts[uploadedFonts.length - 1].family;
    }
    redraw();
  }

  function refreshFontOptions() {
    const current = fontSelect.value;
    fontSelect.replaceChildren();

    for (const [key, font] of Object.entries(FONTS)) {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = font.label;
      fontSelect.append(option);
    }

    for (const font of uploadedFonts) {
      const option = document.createElement('option');
      option.value = font.family;
      option.textContent = 'Uploaded: ' + font.label;
      fontSelect.append(option);
    }

    if (FONTS[current]) fontSelect.value = current;
    else if (uploadedFonts.some((font) => font.family === current)) fontSelect.value = current;
    else fontSelect.value = 'sans';
  }

  function renderFontList() {
    fontList.replaceChildren();

    for (const font of uploadedFonts) {
      const row = document.createElement('div');
      row.className = 'font-item';

      const label = document.createElement('span');
      label.textContent = font.label;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'icon-button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove font ' + font.label);
      remove.addEventListener('click', () => {
        uploadedFonts = uploadedFonts.filter((item) => item !== font);
        refreshFontOptions();
        renderFontList();
        redraw();
      });

      row.append(label, remove);
      fontList.append(row);
    }
  }

  [
    quoteInput, authorInput, footerInput, fontSelect, sizeRange, lineHeightRange,
    letterSpacingRange, alignSelect, boldInput, italicInput, transformSelect,
    bgModeSelect, bgColorInput, bgColor2Input, bgAngleRange, textColorInput,
    paddingRange, positionSelect, shadowEnabledInput, shadowColorInput,
    shadowBlurRange, shadowXRange, shadowYRange, bgFitSelect,
  ].forEach((element) => element.addEventListener('input', redraw));

  fontFile.addEventListener('change', () => {
    const files = Array.from(fontFile.files || []);
    fontFile.value = '';
    if (files.length > 0) addFontFiles(files);
  });

  bgImage.addEventListener('change', () => {
    const file = bgImage.files && bgImage.files[0];
    if (!file) return;

    if (backgroundObjectUrl) URL.revokeObjectURL(backgroundObjectUrl);
    backgroundObjectUrl = URL.createObjectURL(file);
    backgroundImage = new Image();
    backgroundImage.onload = () => redraw();
    backgroundImage.onerror = () => {
      backgroundImage = null;
      redraw();
    };
    backgroundImage.src = backgroundObjectUrl;
  });

  bgClear.addEventListener('click', () => {
    if (backgroundObjectUrl) URL.revokeObjectURL(backgroundObjectUrl);
    backgroundObjectUrl = null;
    backgroundImage = null;
    bgImage.value = '';
    redraw();
  });

  exportSize.addEventListener('change', () => {
    const size = Number(exportSize.value);
    canvas.width = size;
    canvas.height = size;
    redraw();
  });

  exportFormat.addEventListener('change', syncLabels);
  qualityRange.addEventListener('input', syncLabels);
  templateSelect.addEventListener('change', () => applyTemplate(templateSelect.value));
  reset.addEventListener('click', resetAll);
  surprise.addEventListener('click', surpriseMe);
  download.addEventListener('click', downloadImage);

  refreshFontOptions();
  renderFontList();
  redraw();
})();
