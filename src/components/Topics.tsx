
import { useState } from 'react';
import { ArrowUp, ChevronRight, Download, FileArchive, FileText, Folder, Search } from 'lucide-react';
import {
  ancestors, archive, markdown, resolveEntry, root, searchTopics,
  type Entry, type TopicNotes,
} from '../utils/topicFiles';
import './topics.css';

interface TopicsProps {
  route: string;
  notes: TopicNotes;
  save: (path: string, text: string) => void;
  saveError: boolean;
}

function link(item: Entry) {
  return item.path ? '#topics/' + item.path.split('/').map(encodeURIComponent).join('/') : '#topics';
}

function download(name: string, blob: Blob) {
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(blob);
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
}

function Location({ item }: { item: Entry }) {
  return (
    <nav className="topic-location" aria-label="Topic path">
      {item.path && (
        <a className="topic-up" title="Up one folder" href={link(resolveEntry(item.parent))}>
          <ArrowUp size={16} />
        </a>
      )}
      {ancestors(item).map(folder => (
        <span key={folder.path}>
          <a href={link(folder)}>{folder.name}</a>
          <ChevronRight size={14} />
        </span>
      ))}
      <strong aria-current="page">{item.name}{!item.children && '.md'}</strong>
    </nav>
  );
}

function Directory({ folder, notes }: { folder: Entry; notes: TopicNotes }) {
  const [query, setQuery] = useState('');
  const searching = !!query.trim();
  const rows = searching ? searchTopics(query) : folder.children ?? [];
  return (
    <>
      <div className="topic-actions">
        <label className="search">
          <Search size={16} />
          <input type="search" placeholder="Search all folders and files" aria-label="Search all folders and files"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <button className="btn" onClick={() => download('CloudOps-Topics.zip',
          new Blob([new Uint8Array(archive(notes))], { type: 'application/zip' }))}>
          <FileArchive size={16} /> Download all (.zip)
        </button>
      </div>
      <div className="panel topic-directory">
        <div className="topic-row topic-head">
          <span>{searching ? 'Search results' : 'Name'}</span>
          <span>{rows.length} {rows.length === 1 ? 'item' : 'items'}</span>
        </div>
        {!rows.length && <p className="quiet p-5">No matching files or folders.</p>}
        {rows.map(row => {
          const count = row.children?.length;
          const kind = row.children?.[0]?.children ? 'folders' : 'files';
          return (
            <a className="topic-row" href={link(row)} key={row.path}>
              {row.children ? <Folder className="folder-icon" size={21} /> : <FileText className="accent" size={20} />}
              <span className="topic-label">
                {row.name}{!row.children && <span className="quiet">.md</span>}
                {searching && row.parent && <small>{row.parent.split('/').join(' / ')}</small>}
              </span>
              <small>{row.children ? count + ' ' + kind : notes[row.path] === undefined ? 'Markdown' : 'Edited'}</small>
              <ChevronRight size={15} className="quiet" />
            </a>
          );
        })}
      </div>
    </>
  );
}

export function Topics({ route, notes, save, saveError }: TopicsProps) {
  let item = root;
  try {
    item = resolveEntry(decodeURIComponent(route.slice('topics/'.length)));
  } catch {
    // A malformed bookmark should still open the root directory.
  }
  const text = markdown(item, notes);
  return (
    <div className="topic-browser">
      <Location item={item} />
      {item.children ? (
        <Directory key={item.path} folder={item} notes={notes} />
      ) : (
        <section className="panel topic-editor" key={item.path}>
          <div className="topic-actions">
            <FileText size={20} className="accent" />
            <h2>{item.name}.md</h2>
            <button className="btn" onClick={() => download(item.path.split('/').pop()!,
              new Blob([text], { type: 'text/markdown;charset=utf-8' }))}>
              <Download size={15} /> Download .md
            </button>
          </div>
          <textarea aria-label={'Edit ' + item.name} value={text}
            onChange={event => save(item.path, event.target.value)}
            placeholder="Write your notes in Markdown…" />
          <footer>
            <small>Markdown</small>
            <small>{saveError ? 'Local save failed' : notes[item.path] === undefined
              ? 'Changes save in this browser' : 'Saved in this browser'}</small>
          </footer>
        </section>
      )}
    </div>
  );
}
