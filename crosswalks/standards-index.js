(function (scope) {
  'use strict';

  const gradeLabels = {
    K: 'Pre-K / Kindergarten', 1: 'Grade 1', 2: 'Grade 2', 3: 'Grade 3', 4: 'Grade 4', 5: 'Grade 5',
    6: 'Grade 6', 7: 'Grade 7', 8: 'Grade 8', MS: 'Grades 6–8', HS: 'Grades 9–12'
  };
  const gradeBand = grade => ['6', '7', '8'].includes(grade) ? 'MS' :
    ['9', '10', '11', '12'].includes(grade) ? 'HS' : grade;

  function parseGradeQuery(query) {
    const band = query.match(/\b(?:(?:grades?\s+)?(6\s*[-–]\s*8|9\s*[-–]\s*12)|middle school|high school)\b/i);
    const level = query.match(/\b(?:grade\s+([k1-9]|1[0-2])|([1-9]|1[0-2])(?:st|nd|rd|th)\s+grade)\b/i);
    const grade = band ? (/6|middle/i.test(band[0]) ? 'MS' : 'HS') : (level?.[1] || level?.[2] || '').toUpperCase();
    return { grade, keywords: query.replace(band?.[0] || level?.[0] || '', '').trim() };
  }
  const normalizeCode = code => code.trim().toUpperCase().replace(/^NC\./, '');
  const subjectFor = subject => ({ 'ELA discussion': 'ELA', 'Social studies inquiry': 'Social studies' }[subject] || subject);
  const splitCodes = code => code.split(/,\s*(?:or\s+)?|\s+or\s+/).map(value => value.trim()).filter(Boolean);
  const codeKey = (grade, subject, code) => [grade, subject, normalizeCode(code)].join('|');
  const unitKey = entry => JSON.stringify([entry.sourceId, entry.quarter, entry.unit]);
  const placementKey = entry => JSON.stringify([entry.sourceId, entry.quarter, entry.unit, entry.window, entry.location]);

  function createCatalog(wording) {
    const subjects = new Map(Object.entries(wording).map(([subject, entries]) => [subject,
      new Map(Object.entries(entries).map(([code, text]) => [normalizeCode(code), text]))
    ]));

    function statement(subject, grade, code) {
      const key = normalizeCode(code);
      if (subject === 'Social studies' && /^I\./i.test(code)) {
        const band = grade === 'K' || Number(grade) < 3 ? 'K–2' : '3–5';
        const inquiry = subjects.get(`Social studies ${band} inquiry`)?.get(key);
        if (inquiry) return inquiry;
      }
      return subjects.get(subject)?.get(key) || '';
    }

    function overall(subject, grade, code) {
      let parent = '';
      if (subject === 'ELA' && /^(?:RF|RI|RL|SL|W|L)\.[K1-5]\.\d+\.?[a-z]$/i.test(code)) {
        parent = code.replace(/\.?[a-z]$/i, '');
      } else if (subject === 'Science' && /^(?:PS|LS|ESS)\.[K1-5]\.\d+\.\d+$/i.test(code)) {
        parent = code.slice(0, code.lastIndexOf('.'));
      } else if (subject === 'Social studies' && /^[K1-5]\.[\w&]+\.\d+\.\d+$/i.test(code)) {
        parent = code.slice(0, code.lastIndexOf('.'));
      }
      const broad = parent && statement(subject, grade, parent);
      return broad ? { code: parent, text: broad } : { code, text: statement(subject, grade, code) };
    }

    return { overall, statement };
  }

  function groupConnections(connections, grade, catalog) {
    const groups = new Map();
    for (const connection of connections) {
      const level = connection.grade || grade;
      const overall = catalog.overall(connection.filterSubject, level, connection.code);
      const secondary = connection.label.startsWith('Other grade') || connection.label === 'Practice';
      const key = [connection.subject, normalizeCode(overall.code), secondary].join('|');
      if (!groups.has(key)) {
        groups.set(key, {
          ...connection, code: overall.code, statement: overall.text || connection.text,
          notes: new Set(), guidance: new Set(), objectives: new Map(), placements: new Map(), secondary
        });
      }
      const group = groups.get(key);
      if (!connection.label) group.label = '';
      const objective = catalog.statement(connection.filterSubject, level, connection.code);
      if (objective && normalizeCode(connection.code) !== normalizeCode(overall.code) && objective !== group.statement) {
        group.objectives.set(connection.code, objective);
      }
      if (connection.text && connection.text !== group.statement) group.notes.add(connection.text);
      if (connection.guidance && connection.guidance !== group.statement) group.guidance.add(connection.guidance);
      for (const item of connection.placements) group.placements.set(`${placementKey(item)}|${item.code}`, item);
    }
    return [...groups.values()].map(group => ({
      ...group, notes: [...group.notes], guidance: [...group.guidance], objectives: [...group.objectives], placements: [...group.placements.values()]
    }));
  }

  function createIndex(records, district, { wording = {}, calendar, datePlacement } = {}) {
    const sources = new Map(district.sources.map(source => [source.id, source]));
    const byCode = new Map();
    const curriculum = new Map();
    const catalog = createCatalog(wording);
    const teachingConnections = new Map();

    for (const link of district.curriculum) {
      const links = curriculum.get(unitKey(link)) || [];
      links.push(link);
      curriculum.set(unitKey(link), links);
    }
    const entries = district.entries.map(entry => {
      const key = codeKey(entry.grade, entry.subject, entry.code);
      const placements = byCode.get(key) || [];
      const unitLinks = (curriculum.get(unitKey(entry)) || []).filter(link =>
        link.matchingCodes.some(code => normalizeCode(code) === normalizeCode(entry.code))
      );
      const item = { ...entry, source: sources.get(entry.sourceId), unitLinks, dates: entry.dates ?? (calendar && datePlacement(entry, calendar)) };
      placements.push(item);
      byCode.set(key, placements);
      return item;
    });

    const indexed = records.map(record => {
      const connections = record.connections.flatMap(connection => splitCodes(connection.code).map(code => {
        const subject = subjectFor(connection.subject);
        const grade = connection.grade || record.grade;
        const placements = new Map();

        if (!connection.label.startsWith('Other grade') && connection.label !== 'Practice') {
          const overall = catalog.overall(subject, grade, code);
          const teachingKey = codeKey(grade, subject, overall.code);
          const related = teachingConnections.get(teachingKey) || [];
          related.push({ record, code: normalizeCode(code), label: connection.label });
          teachingConnections.set(teachingKey, related);

          const exact = byCode.get(codeKey(grade, subject, code)) || [];
          const parent = subject === 'ELA' && /^(?:RF|RI|RL|SL|W|L)\.[K1-5]\.\d+\.?[a-g]$/i.test(code)
            ? code.replace(/\.?[a-g]$/i, '') : '';
          const broader = !exact.length && parent ? (byCode.get(codeKey(grade, subject, parent)) || []) : [];
          for (const entry of [...exact, ...broader]) {
            placements.set(placementKey(entry), { ...entry, broader: normalizeCode(entry.code) !== normalizeCode(code) });
          }
        }
        if (subject === 'Math' && !placements.size) return null;
        return { ...connection, code, filterSubject: subject, placements: [...placements.values()] };
      })).filter(Boolean);
      return {
        ...record,
        connections: groupConnections(connections, record.grade, catalog),
        hasMcsTiming: connections.some(connection => connection.placements.some(p => p.dates?.basis !== 'suggestion'))
      };
    });

    function relatedStandards(grade, subject, overallCode, pacingCodes) {
      const parent = normalizeCode(overallCode);
      const matches = new Map();
      for (const match of teachingConnections.get(codeKey(grade, subject, parent)) || []) {
        // A guide listing the whole standard can match its objectives. A guide
        // listing specific objectives only matches those and the whole standard.
        if (!pacingCodes.has(parent) && match.code !== parent && !pacingCodes.has(match.code)) continue;
        if (!matches.has(match.record.id) || !match.label) matches.set(match.record.id, match);
      }
      return [...matches.values()];
    }

    return { records: indexed, sources, entries, catalog, relatedStandards };
  }

  function timingMatches(entry, timing) {
    if (!timing) return true;
    if (timing === 'verified') return entry.dates?.basis !== 'suggestion';
    if (timing === 'no-quarter') return entry.quarter == null;
    return entry.quarter === Number(timing);
  }

  function searchTerms(query) {
    const roman = ['', 'i', 'ii', 'iii', 'iv'];
    const text = query.toLowerCase().replace(/\s+/g, ' ')
      .replace(/\bartificial intelligence\b/g, 'ai')
      .replace(/\benglish ([1-4])\b/g, (_, n) => 'english ' + roman[n]);
    return text.match(/\b(?:nc )?math [1-4]\b|\benglish (?:i{1,3}|iv)\b|\S+/g) || [];
  }

  function matchesTerms(text, terms) {
    return terms.every(term => {
      if (term === 'ai') return /\b(?:ai|artificial intelligence)\b/.test(text);
      // A course name must match as a unit, especially English I vs. English III.
      if (term.startsWith('english ')) return (text + ' ').includes(term + ' ');
      if (term.includes('math ')) return text.includes('nc ' + term.replace(/^nc /, ''));
      return text.includes(term);
    });
  }

  function search(index, { query = '', grade = '', course = '', concept = '', subject = '', timing = '' } = {}) {
    const parsed = parseGradeQuery(query);
    const terms = searchTerms(parsed.keywords);
    const results = [];
    for (const record of index.records) {
      if ((grade && record.grade !== gradeBand(grade)) || (concept && record.concept !== concept)) continue;
      if (parsed.grade && record.grade !== gradeBand(parsed.grade)) continue;
      const connections = record.connections.filter(c => !subject || subject === c.filterSubject).map(c => ({
        ...c, placements: c.placements.filter(p => (!course || p.sourceId === course) && timingMatches(p, timing))
      })).filter(c => !(course || timing) || c.placements.length);
      if ((subject || course || timing) && !connections.length) continue;

      const searchable = [record.id, record.title, gradeLabels[record.grade], record.concept, record.subconcept,
        record.boundaries, record.practices, record.dispositions, record.unpluggedExamples, record.unpluggedExamplesOriginal,
        record.computerExamples, record.choiceExamples, record.activity].flat();
      for (const c of connections) {
        searchable.push(c.subject, c.code, c.statement, c.label, c.notes.join(' '), c.objectives.flat().join(' '));
        for (const p of c.placements) {
          searchable.push(p.unit, p.location, p.window, p.source?.program);
        }
      }
      const fullText = searchable.join(' ').toLowerCase();
      if (!matchesTerms(fullText, terms)) continue;
      results.push({ ...record, connections });
    }
    return results;
  }

  const api = { createIndex, gradeBand, gradeLabels, matchesTerms, normalizeCode, parseGradeQuery, placementKey, search, searchTerms, subjectFor };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else scope.crosswalk = api;
})(typeof window === 'undefined' ? globalThis : window);
