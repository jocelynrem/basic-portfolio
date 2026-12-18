// Run with node --test crosswalks/tests/secondary.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');
const { createIndex, gradeBand, normalizeCode, search } = require('../standards-index.js');
const { readCalendar } = require('../../pacing/calendar.js');

const read = file => readFileSync(resolve(__dirname, '..', file), 'utf8');
const window = {};
for (const file of ['../pacing/timeline-data.js', 'secondary-csta.js', 'secondary.js']) {
  runInNewContext(read(file), { window });
}
const calendar = readCalendar(window.timelineData.calendar);
const data = window.createSecondaryCrosswalk(window.secondaryCsta, calendar);
const index = createIndex(data.records, { ...data, curriculum: [] }, { calendar, wording: data.wording });

test('only the CS page loads secondary data', () => {
  assert.match(read('index.html'), /secondary-csta\.js/);
  assert.doesNotMatch(read('../pacing/index.html'), /secondary(-csta)?\.js/);
});

test('each secondary standard has a classroom idea and an NC connection in the correct band', () => {
  assert.equal(new Set(index.records.map(r => r.id)).size, 91);
  assert.equal(search(index, { grade: 'MS' }).length, 45);
  assert.equal(search(index, { grade: 'HS' }).length, 46);
  for (const record of index.records) {
    assert.ok(record.activity && record.connections.length, record.id);
    for (const c of record.connections) {
      assert.equal(gradeBand(c.grade), record.grade, record.id);
      assert.ok(c.statement && c.placements.length, c.code);
      assert.ok(c.placements.every(p => p.source?.grade === c.grade && p.source.subject === c.subject), c.code);
    }
  }
});

test('timeline entries stay within their quarters and link back to CS', () => {
  for (const item of index.entries) {
    const { grade, subject, code, quarter, dates } = item;
    const period = calendar.quarters[quarter - 1];
    assert.ok(dates.spans.length);
    for (const span of dates.spans) {
      assert.ok(period.start <= span.start && span.start <= span.end && span.end <= period.end, code);
    }
    const related = index.relatedStandards(grade, subject, code, new Set([normalizeCode(code)]));
    assert.ok(related.length && related.every(r => r.record.grade === gradeBand(grade)), code);
  }
  for (const grade of ['6', '7', '8', 'HS']) {
    for (const quarter of [1, 2, 3, 4]) {
      const items = index.entries.filter(e => e.grade === grade && e.quarter === quarter);
      assert.equal(new Set(items.map(e => e.subject)).size, 4, grade + ' Q' + quarter);
    }
  }
  assert.equal(search(index, { grade: 'MS', subject: 'Social studies', timing: 'verified' }).length, 0);
});

test('search accepts individual grades, course names, topics and both sets of codes', () => {
  const find = query => search(index, { query });
  assert.equal(find('6th grade').length, 45);
  assert.equal(find('grades 9–12').length, 46);
  assert.equal(find('grade 8 MS-ALG-ML-06').length, 1);
  assert.equal(find('grade 9 MS-ALG-ML-06').length, 0);
  assert.ok(find('NC.8.SP.1').some(r => r.id === 'MS-ALG-ML-06'));
  assert.ok(find('grade 12 machine learning').some(r => r.id === 'HS-ALG-ML-08'));
  assert.deepEqual(find('AI').map(r => r.id), find('artificial intelligence').map(r => r.id));
  assert.ok(find('AI').length > 0 && find('AI').length < index.records.length / 2);
  for (const query of ['English I', 'NC Math 1', 'Biology']) {
    assert.ok(find(query).length);
    assert.ok(find(query).every(r => r.connections.some(c => c.placements.some(p => p.source.program === query))), query);
  }
});

test('course filters keep only the selected course’s standards, timing and NC connections', () => {
  const courses = data.sources.filter(s => s.grade === 'HS');
  assert.equal(courses.length, 13);
  for (const { id, subject } of courses) {
    const results = search(index, { grade: 'HS', course: id });
    assert.ok(results.length, id);
    for (const record of results) {
      assert.equal(record.grade, 'HS');
      assert.ok(record.connections.length);
      for (const connection of record.connections) {
        assert.equal(connection.filterSubject, subject);
        assert.ok(connection.placements.length);
        assert.ok(connection.placements.every(p => p.sourceId === id));
      }
    }
  }
  // The NC code is shared, but English I and II have different research schedules.
  const research = { course: 'english-1', query: 'W.9-10.6', timing: '2' };
  assert.equal(search(index, research).length, 0);
  assert.ok(search(index, { ...research, course: 'english-ii' }).length);
  assert.equal(search(index, { course: 'math-4', timing: '1' }).length, 0);
  assert.ok(search(index, { course: 'math-4', timing: '2' }).length);
});
