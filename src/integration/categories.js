// Bilderna följer innehållstypen, aldrig ett specifikt databas-ID.
const styles = [
  ['breath', /andning|andnings|breath/],
  ['move', /rörelse|rörlighet|stretch|movement/],
  ['rest', /avslappning|vila|sömn|relax/],
  ['release', /avspänning|spänning|stress/],
  ['reset', /reglering|grounding|jordning/],
  ['sound', /^test$|ljudtest|testfilm/],
];

export function categoryName(exercise) {
  return (exercise.category_sv || '').trim().replace(/\s+/gu, ' ').normalize('NFC') || 'Yoga';
}

export function categoryKey(value) {
  return value.trim().replace(/\s+/gu, ' ').normalize('NFC').toLocaleLowerCase('sv');
}

export function illustration(category) {
  const name = categoryKey(category);
  return styles.find(([, match]) => match.test(name))?.[0] || 'flower';
}

export function categoriesFor(exercises) {
  const entries = new Map();
  for (const exercise of exercises) {
    const name = categoryName(exercise);
    const key = categoryKey(name);
    if (!entries.has(key)) entries.set(key, { name, key, art: illustration(name), count: 0 });
    entries.get(key).count++;
  }
  const order = [...styles.map(([id]) => id), 'flower'];
  return [...entries.values()].sort((a, b) => order.indexOf(a.art) - order.indexOf(b.art));
}

export function isTest(exercise) {
  return exercise.is_technical || exercise.id === 'b2-flower' || categoryKey(categoryName(exercise)) === 'test';
}

export function filterExercises(rows, { length = 'all', category = '' }) {
  return rows.filter(row => (length === 'all' || row.session_type === length) &&
    (!category || categoryKey(categoryName(row)) === categoryKey(category)));
}

// Läs intervallet från publicerade pass så att nya filmer inte gör startsidan inaktuell.
export function durationRange(rows, length) {
  const times = rows.filter(row => row.session_type === length && !isTest(row) && row.duration_seconds > 0)
    .map(row => Math.max(1, Math.round(row.duration_seconds / 60)));
  if (!times.length) return '';
  const min = Math.min(...times);
  const max = Math.max(...times);
  return (min === max ? min : min + '–' + max) + ' min';
}
