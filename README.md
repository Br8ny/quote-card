# Quote Card Studio

**Live demo:** [br8ny.github.io/quote-card](https://br8ny.github.io/quote-card/)

A small tool for making square quote cards and downloading them as PNGs.
It runs entirely in the browser: your text and colors never leave your device.

Open the live link to try it, or run the local folder with any static server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Features

- Editable quote, author, and a footer/credit line (multi-line quotes supported)
- Font upload: add your own `.ttf`, `.otf`, `.woff`, or `.woff2` files; fonts are loaded locally with the Font Face API
- Font size, line height, letter spacing, alignment, bold/italic, and text transform
- Solid, gradient, or uploaded background images (cover or contain)
- Padding, vertical position, and a text shadow with color, blur, and offsets
- Contrast-ratio hint, including a warning for low contrast
- Templates (Midnight, Sunset, Mint, Lavender, Cream, Rose) and a “Surprise me” button
- Light/dark theme toggle, remembered in the browser; on narrow screens the preview stays pinned while the controls scroll
- Export at 1080, 1200, or 2000 px as PNG, JPEG, or WebP with a quality slider
- Download filename derived from the quote

## Font upload

Upload a font file in the **Typography** section. It is read into the page and
used by the canvas; it is not sent to a server. Remove it from the list to
bring back the built-in fonts.

## Tests

```sh
npm test
```

The tests cover filename slugs, export extensions, text wrapping, and contrast math in
`assets/quote-core.js`.

## Files

```
quote-card/
  index.html            page shell
  assets/quote.js       drawing, presets, export
  assets/quote-core.js  pure helpers (shared with Node tests)
  assets/quote.css      styling
  tests/quote.test.js   node:test suite
  package.json          test script
```

## License

MIT
