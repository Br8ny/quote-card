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

- Editable quote and author
- Six preset color pairs, plus custom background and text colors
- Five font stacks and a font-size slider
- Automatic wrapping and font-size adjustment so long quotes stay on one card
- Contrast ratio hint
- 1200x1200 PNG export with a filename derived from the quote
- “Surprise me” to randomize a preset and size

## Tests

```sh
npm test
```

The tests cover filename slugs, text wrapping, and contrast math in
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
