const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../assets/quote-core.js');

test('slugify creates safe filenames', () => {
  assert.equal(core.slugify('Hello, World!'), 'hello-world');
  assert.equal(core.slugify('  spaced   out  '), 'spaced-out');
  assert.equal(core.slugify(''), 'quote-card');
});

test('buildFilename uses the quote text', () => {
  assert.equal(core.buildFilename('Hello, World!', 'Someone'), 'hello-world.png');
  assert.equal(core.buildFilename('', 'My Quote'), 'my-quote.png');
  assert.equal(core.buildFilename('', ''), 'quote-card.png');
});

test('buildFilename supports export extensions', () => {
  assert.equal(core.buildFilename('Hello', 'Me', 'jpg'), 'hello.jpg');
  assert.equal(core.buildFilename('Hello', 'Me', '.webp'), 'hello.webp');
  assert.equal(core.buildFilename('Hello', 'Me', 'PNG'), 'hello.png');
});

test('wrapText wraps by measured width', () => {
  const measure = (text) => text.length;
  assert.deepEqual(core.wrapText('the quick brown fox', 10, measure), ['the quick', 'brown fox']);
  assert.deepEqual(core.wrapText('', 10, measure), ['']);
  assert.deepEqual(core.wrapText('   ', 10, measure), ['']);
});

test('contrast ratio is 21 for black on white', () => {
  assert.ok(Math.abs(core.contrastRatio('#000000', '#ffffff') - 21) < 0.001);
  assert.equal(core.contrastRatio('#ff6b6b', '#ff6b6b'), 1);
});

test('contrast ratio handles 3-digit hex and invalid input', () => {
  assert.ok(Math.abs(core.contrastRatio('#000', '#fff') - 21) < 0.001);
  assert.equal(core.contrastRatio('nope', '#ffffff'), null);
});

test('relative luminance reaches the expected endpoints', () => {
  assert.ok(Math.abs(core.relativeLuminance('#ffffff') - 1) < 1e-9);
  assert.ok(Math.abs(core.relativeLuminance('#000000') - 0) < 1e-9);
});
