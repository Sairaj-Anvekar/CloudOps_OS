import { strToU8, zipSync } from 'fflate';
import { sections } from './roadmap.ts';

export type TopicNotes = Record<string, string>;

export interface Entry {
  name: string;
  path: string;
  parent: string;
  children?: Entry[];
}

const entries = new Map<string, Entry>();

// Use the same relative paths for navigation, persistent notes, and ZIP exports.
// Linux paths and labels like CI/CD must each occupy just one path segment.
function segment(name: string) {
  return name.replace(/[<>:"/\\|?*]+/g, '-').replace(/^-+|[. ]+$/g, '').trim();
}

function entry(parent: string, name: string, populate?: (path: string) => Entry[]): Entry {
  const filename = segment(name) + (populate ? '' : '.md');
  const path = parent ? parent + '/' + filename : filename;
  const item = { name, path, parent, children: populate?.(path) };
  entries.set(path, item);
  return item;
}

export const root: Entry = {
  name: 'Topics',
  path: '',
  parent: '',
  children: sections.map(({ title, groups }) =>
    entry('', title, section =>
      Object.entries(groups).map(([group, folders]) =>
        entry(section, group, area =>
          Object.entries(folders).map(([folder, concepts]) =>
            entry(area, folder, directory =>
              concepts.map(concept => entry(directory, concept)),
            ),
          ),
        ),
      ),
    ),
  ),
};

export const files = [...entries.values()].filter(item => !item.children);

export function resolveEntry(path: string) {
  return entries.get(path) ?? root;
}

export function ancestors(item: Entry) {
  const parents: Entry[] = [];
  while (item.path) {
    item = resolveEntry(item.parent);
    parents.unshift(item);
  }
  return parents;
}

export function markdown(item: Entry, notes: TopicNotes) {
  return notes[item.path] ?? '# ' + item.name + '\n\n';
}

export function archive(notes: TopicNotes) {
  return zipSync(Object.fromEntries(files.map(file => [
    file.path, strToU8(markdown(file, notes)),
  ])), { level: 1 });
}

export function searchTopics(query: string) {
  const term = query.trim().toLowerCase();
  return [...entries.values()].filter(entry => entry.name.toLowerCase().includes(term));
}
