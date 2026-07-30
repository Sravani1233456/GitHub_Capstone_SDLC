function detectChanges(current, baseline) {
  if (current.length > baseline.length) return 'changed';
  if (current.length < baseline.length) return 'changed';
  return 'same';
}

module.exports = { detectChanges };