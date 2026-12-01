const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const { resolveModelPath } = require('../src/voice');

test('a short model name resolves to a real ggml file in the model folder', () => {
  const resolved = resolveModelPath('base.en');
  assert.equal(path.basename(resolved), 'ggml-base.en.bin');
});

test('a file name with or without the ggml prefix is accepted', () => {
  assert.equal(path.basename(resolveModelPath('ggml-small.en.bin')), 'ggml-small.en.bin');
  assert.equal(path.basename(resolveModelPath('small.en.bin')), 'ggml-small.en.bin');
});

test('a full model path is left untouched', () => {
  const full = path.join('C:', 'models', 'ggml-tiny.en.bin');
  assert.equal(resolveModelPath(full), full);
});

test('an empty override resolves to an empty string', () => {
  assert.equal(resolveModelPath(''), '');
  assert.equal(resolveModelPath(undefined), '');
});
