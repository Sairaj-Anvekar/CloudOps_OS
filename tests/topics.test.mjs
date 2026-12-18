import test from 'node:test';
import assert from 'node:assert/strict';
import { unzipSync, strFromU8 } from 'fflate';
import { files, archive, ancestors, resolveEntry, searchTopics } from '../src/utils/topicFiles.ts';
import { makeBackup, parseWorkspaceBackup } from '../src/utils/backup.ts';
import { emptyJourney } from '../src/utils/journey.ts';

test('each concept has a separate, portable file under the correct folders', () => {
  const paths = new Set();
  assert.equal(files.length, 844);
  for (const item of files) {
    assert.equal(resolveEntry(item.path), item);
    assert.equal(ancestors(item).length, 4);
    assert.equal(item.path.split('/').length, 4);
    assert.match(item.path, /\.md$/);
    assert.doesNotMatch(item.path, /[<>:"\\|?*]/);
    paths.add(item.path.toLowerCase());
  }
  assert.equal(paths.size, files.length);
});

test('the ZIP and full backup retain each Markdown file independently', () => {
  const [cpu] = searchTopics('CPU cores and clock speed');
  const topicNotes = { [cpu.path]: '# My notes\n\nClock speed ≠ core count', [files[1].path]: '' };
  const zip = unzipSync(archive(topicNotes));
  assert.equal(Object.keys(zip).length, files.length);
  assert.equal(strFromU8(zip[cpu.path]), topicNotes[cpu.path]);
  assert.equal(strFromU8(zip[files[1].path]), '');
  const backup = makeBackup([], [], {}, { ...emptyJourney, topicNotes });
  const parsed = parseWorkspaceBackup(JSON.stringify(backup));
  assert.deepEqual(parsed.journey.topicNotes, topicNotes);
  backup.journey.topicNotes = { invalid: 1 };
  assert.equal(parseWorkspaceBackup(JSON.stringify(backup)).ok, false);
});
