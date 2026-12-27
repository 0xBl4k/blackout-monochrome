const assert = require('node:assert/strict');
const { findCommentMarkers } = require('../extension');
for (const line of [
  '// TODO actually solve the meaning of life',
  '# TODO implement',
  '/* TODO: implement */',
  '   * TODO finish doc',
  '-- TODO consider',
  '<!-- TODO note -->',
  'const x = 2; // TODO fix this'
]) {
  const spans = findCommentMarkers(line);
  assert.equal(spans.length, 1, line);
  assert.equal(line.slice(spans[0].start, spans[0].end), 'TODO', line);
  assert.equal(spans[0].end - spans[0].start, 4);
}
assert.equal(findCommentMarkers('int TODO = 3;').length, 0);
assert.equal(findCommentMarkers('// ordinary comment').length, 0);
assert.equal(findCommentMarkers('#!/usr/bin/env python3').length, 0);
for (const name of ['FIXME','BUG','HACK']) {
  const line = `// ${name}: investigate`;
  const marker = findCommentMarkers(line)[0];
  assert.equal(line.slice(marker.start, marker.end), name);
}
console.log('All TODO marker span tests passed');
