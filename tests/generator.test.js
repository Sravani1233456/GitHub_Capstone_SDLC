const test = require('node:test');
const assert = require('node:assert');
const { generateMarkdown } = require('../src/generator');

test('generateMarkdown joins lines', () => {
  const result = generateMarkdown(['a', 'b']);
  assert.strictEqual(result, 'a\nb');
});