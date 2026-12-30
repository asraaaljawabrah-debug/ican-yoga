import test from 'node:test';
import assert from 'node:assert/strict';
import { categoriesFor, durationRange, filterExercises } from '../src/integration/categories.js';
import { listHash, listRoute, playerHref, returnToList } from '../src/integration/selection.js';

const sample = [
  { id: 'sb-5', session_type: 'short', category_sv: 'Andning', duration_seconds: 120 },
  { id: 'sb-6', session_type: 'short', category_sv: '  andning ', duration_seconds: 420 },
  { id: 'sb-7', session_type: 'long', category_sv: 'Andning', duration_seconds: 900 },
  { id: 'sb-8', session_type: 'long', category_sv: 'Rygg & axlar', duration_seconds: null },
  { id: 'sb-9', session_type: 'short', category_sv: 'test', duration_seconds: 12 }
];

test('catalog handles new categories, spelling variations and combined filters without reordering exercises', () => {
  const groups = categoriesFor(sample);
  assert.equal(groups.find(category => category.key === 'andning').count, 3);
  assert.ok(groups.find(category => category.name === 'Rygg & axlar').art);
  const rows = filterExercises(sample, { length: 'short', category: 'ANDNING' });
  assert.deepEqual(rows.map(row => row.id), ['sb-5', 'sb-6']);
  assert.deepEqual(filterExercises(sample, { length: 'short', category: 'Rygg & axlar' }), []);
});

test('home shows actual ranges, ignoring missing times and technical test films', () => {
  assert.equal(durationRange(sample, 'short'), '2–7 min');
  assert.equal(durationRange(sample, 'long'), '15 min');
  assert.equal(durationRange([sample[3]], 'long'), '');
});

test('player returns to the same category and length, including Swedish and reserved characters', () => {
  const category = 'Rörelse & återhämtning + vila';
  const from = listHash('exercises', 'long', category);
  const link = new URL(playerHref(sample[3], false, from), 'https://localhost/');
  const back = returnToList(link.searchParams);
  assert.deepEqual(listRoute(new URL(back, link).hash), { view: 'exercises', category, length: 'long' });
  assert.equal(listRoute('').view, 'home');
});
