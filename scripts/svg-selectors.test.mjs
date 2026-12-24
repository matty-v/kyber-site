import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectAll } from 'css-select';
import { Element, Text } from 'domhandler';
import { optimize } from 'svgo';

test('the default selector adapter can traverse DOM nodes', () => {
  const label = new Element('text', { class: 'label' }, [new Text('Kyber')]);
  const group = new Element('g', {}, [label]);
  label.parent = group;
  assert.deepEqual(selectAll('g > text.label:contains(Kyber)', [group]), [label]);
});

test('SVGO inlines a rule on the matching SVG element', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg"><style>g > .accent { fill: red }</style>'
    + '<g><circle class="accent" r="2"/></g><circle r="3"/></svg>';
  const { data } = optimize(svg, { plugins: ['inlineStyles'] });
  assert.match(data, /<circle r="2" style="fill:red"\/>/);
  assert.match(data, /<circle r="3"\/>/);
});
