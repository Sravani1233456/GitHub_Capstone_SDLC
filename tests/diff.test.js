const test = require('node:test');
const assert = require('node:assert');
const { detectChanges } = require('../src/diff');

test('detectChanges compares length', () => {
  const result = detectChanges(['a', 'b'], ['a']);
  assert.strictEqual(result, 'changed');
});