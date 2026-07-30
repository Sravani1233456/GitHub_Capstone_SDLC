const test = require('node:test');
const assert = require('node:assert');
const { parseContent } = require('../src/parser');

test('parseContent splits text into lines', () => {
  const result = parseContent('a\nb');
  assert.strictEqual(result.length, 2);
});