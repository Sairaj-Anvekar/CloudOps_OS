import test from 'node:test';
import assert from 'node:assert/strict';
import { makeBackup, parseWorkspaceBackup } from '../src/utils/backup.ts';
import { currentWeek, duration, total, progress } from '../src/utils/journey.ts';

const project = {
  id: 'p',
  title: 'Practice',
  mentorFeedback: 'Recheck permissions',
  requirements: ['Test', 'Verify'],
  checkedRequirements: [0],
  checkedCleanup: [],
  checkedDoneWhen: [],
  reflectionAnswers: { 0: 'Lab notes' },
};
const journey = {
  weeklyGoal: 25,
  progressNote: 'Next focus',
  sessions: [{ id: 'session', projectId: 'p', minutes: 95, note: 'Testing', date: '2026-12-18' }],
  skills: { Permissions: { rating: 'Partial', revisit: true, evidence: 'Practice' } },
};
const backup = makeBackup([project], [{ title: 'List', command: 'ls' }], { name: 'Anvek' }, journey);
const parse = (value) => parseWorkspaceBackup(JSON.stringify(value));

test('complete backup keeps study records, reviews, snippets and profile', () => {
  const result = parse(backup);
  assert.equal(result.ok, true);
  assert.deepEqual(result.journey, journey);
  assert.equal(result.projects[0].mentorFeedback, project.mentorFeedback);
  assert.deepEqual(result.projects[0].reflectionAnswers, project.reflectionAnswers);
  assert.equal(result.profile.name, 'Anvek');
  assert.equal(result.snippets[0].command, 'ls');
});
test('older backups leave learning records untouched', () => {
  assert.equal(parse([project]).format, 'legacy');
  const old = parse({ ...backup, journey: undefined, schemaVersion: 2 });
  assert.equal(old.format, 'unified');
  assert.equal(old.journey, undefined);
});
test('reject malformed backups without silently dropping invalid rows', () => {
  for (const broken of [
    [project, null],
    { ...backup, journey: null },
    { ...backup, schemaVersion: 4 },
    { ...backup, snippets: [{}] },
    { ...backup, journey: { ...journey, sessions: [{ minutes: -1 }] } },
  ]) {
    assert.equal(parse(broken).ok, false);
  }
});
test('weeks run Monday to Sunday using local dates even at year end', () => {
  assert.deepEqual(currentWeek(new Date(2027, 0, 3, 0, 5)), [
    '2026-12-28',
    '2026-12-29',
    '2026-12-30',
    '2026-12-31',
    '2027-01-01',
    '2027-01-02',
    '2027-01-03',
  ]);
});
test('checklist progress and study time are independent', () => {
  assert.equal(progress(project), 50);
  assert.equal(duration(total(journey.sessions)), '1h 35m');
  assert.equal(duration(60), '1h');
});
