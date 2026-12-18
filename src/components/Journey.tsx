import { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Timer,
  Plus,
  Pencil,
  Check,
  CheckCircle2,
  FolderKanban,
  Layers,
  Terminal,
  GitBranch,
  Network,
  Server,
  Trash2,
  Search,
  FileJson,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { Journey, StoredProject, Session, ImportedProjectJSON } from '../types';
import { dayKey, currentWeek, total, duration, labels, progress } from '../utils/journey';
import { labs } from '../utils/labs';
import { Horizon } from './Horizon';

type Tracking = { data: Journey; change: (patch: Partial<Journey>) => void };
type Library = {
  projects: StoredProject[];
  open: (id: string) => void;
  start: (lab: ImportedProjectJSON) => void;
};
type Log = (projectId?: string, edit?: Session) => void;

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="shade"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section className="panel pop" role="dialog" aria-modal="true" aria-label={title}>
        <div className="line">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function SessionForm({
  data,
  change,
  projects,
  close,
  projectId,
  edit,
}: Tracking & { projects: StoredProject[]; close: () => void; projectId: string; edit?: Session }) {
  const [error, setError] = useState('');
  const options = projects.find((p) => p.id === projectId);
  return (
    <Modal title={edit ? 'Edit session' : 'Log time'} close={close}>
      <form
        className="fields"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const minutes = Number(form.get('hours')) * 60 + Number(form.get('minutes'));
          if (minutes < 1 || minutes > 1440)
            return setError('Enter a duration from 1 minute to 24 hours.');
          const session = {
            id: edit?.id ?? crypto.randomUUID(),
            date: String(form.get('date')),
            minutes,
            projectId: String(form.get('project')),
            note: String(form.get('note')).trim(),
          };
          const sessions = [session, ...data.sessions.filter((s) => s.id !== session.id)].sort((a, b) =>
            b.date.localeCompare(a.date),
          );
          change({ sessions });
          close();
        }}
      >
        <label>
          Project
          <select name="project" defaultValue={options?.id ?? ''}>
            <option value="">General learning</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" required max={dayKey()} defaultValue={edit?.date ?? dayKey()} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label>
            Hours
            <input
              name="hours"
              type="number"
              min="0"
              max="24"
              defaultValue={edit ? Math.floor(edit.minutes / 60) : 0}
            />
          </label>
          <label>
            Minutes
            <input
              name="minutes"
              type="number"
              min="0"
              max="59"
              defaultValue={edit ? edit.minutes % 60 : 30}
            />
          </label>
        </div>
        <label>
          Session note
          <textarea
            name="note"
            rows={3}
            placeholder="What did you learn or troubleshoot?"
            defaultValue={edit?.note}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="btn primary">{edit ? 'Save changes' : 'Save session'}</button>
      </form>
    </Modal>
  );
}

function Week({ data, change, log, projectId }: Tracking & { log: Log; projectId?: string }) {
  const [editing, setEditing] = useState(false);
  const dates = currentWeek();
  const days = dates.map((d) => total(data.sessions.filter((s) => s.date === d)));
  const sum = days.reduce((a, b) => a + b, 0);
  const percent = Math.min(100, Math.floor((sum / data.weeklyGoal / 60) * 100));
  return (
    <section className="panel weekly">
      <div className="line">
        <h2>Weekly goal</h2>
        <button className="quiet" title="Edit weekly goal" onClick={() => setEditing(true)}>
          <Pencil size={15} />
        </button>
      </div>
      <div className="line">
        <span>
          <b>{sum ? duration(sum) : '0h'}</b> / {data.weeklyGoal}h
        </span>
        <span className="accent">{percent}%</span>
      </div>
      <div className="track">
        <i style={{ width: percent + '%' }} />
      </div>
      <div className="days">
        {days.map((m, i) => (
          <div
            key={i}
            title={dates[i] + ' · ' + duration(m)}
            className={dates[i] === dayKey() ? 'today' : ''}
          >
            <span className={m ? 'done' : ''}>{m ? <Check size={14} /> : null}</span>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
          </div>
        ))}
      </div>
      <button className="btn w-full" onClick={() => log(projectId)}>
        <Plus size={16} />
        Log time
      </button>
      {editing && (
        <Modal title="Weekly goal" close={() => setEditing(false)}>
          <form
            className="fields"
            onSubmit={(e) => {
              e.preventDefault();
              change({ weeklyGoal: Number(new FormData(e.currentTarget).get('goal')) });
              setEditing(false);
            }}
          >
            <label>
              Hours per week
              <input
                name="goal"
                type="number"
                min="1"
                max="168"
                required
                defaultValue={data.weeklyGoal}
              />
            </label>
            <button className="btn primary">Save goal</button>
          </form>
        </Modal>
      )}
    </section>
  );
}

function Badge({ lab }: { lab: ImportedProjectJSON }) {
  const desc = [lab.title, lab.category, ...(lab.tags ?? [])].join(' ');
  const [Icon, tone] = /network|dns/i.test(desc)
    ? [Network, 'blue']
    : /\bgit\b/i.test(desc)
      ? [GitBranch, 'orange']
      : /linux|bash/i.test(desc)
        ? [Terminal, 'mint']
        : [Server, 'purple'];
  return (
    <span className={'tile ' + tone}>
      <Icon size={20} />
    </span>
  );
}

function LabList({
  items,
  choose,
}: {
  items: ImportedProjectJSON[];
  choose: (p: ImportedProjectJSON) => void;
}) {
  return (
    <>
      {items.map((lab) => (
        <button key={lab.title} className="item" onClick={() => choose(lab)}>
          <Badge lab={lab} />
          <span>
            <strong>{lab.title}</strong>
            <small>
              {lab.tags?.find((t) => !/^\w\d+$/.test(t)) ?? lab.category} <span>·</span>{' '}
              {lab.estimatedTime}
            </small>
          </span>
          <ChevronRight className="quiet ml-auto" size={17} />
        </button>
      ))}
    </>
  );
}

function ProjectList({ items, open }: { items: StoredProject[]; open: Library['open'] }) {
  return (
    <>
      {items.map((p) => (
        <button key={p.id} className="item" onClick={() => open(p.id)}>
          <Badge lab={p} />
          <span>
            <strong>{p.title}</strong>
            <small>
              {p.category} · {labels[p.status]} {progress(p) !== null && ' · ' + progress(p) + '%'}
            </small>
          </span>
          <ChevronRight className="quiet ml-auto" size={17} />
        </button>
      ))}
    </>
  );
}

export function Dashboard({
  projects,
  open,
  start,
  data,
  change,
  log,
  viewAll,
  importJson,
}: Library & Tracking & { log: Log; viewAll: () => void; importJson: () => void }) {
  const current =
    projects.find((p) => p.status === 'in_progress') ?? projects.find((p) => p.status === 'not_started');
  const options = labs.filter((l) => !projects.some((p) => p.title === l.title));
  const focus = current ?? options[0];
  const stats = [
    { label: 'Total projects', icon: FolderKanban, value: projects.length, tone: 'blue' },
    {
      label: 'Completed',
      icon: CheckCircle2,
      value: projects.filter((p) => p.status === 'completed').length,
      tone: 'mint',
    },
    {
      label: 'Time logged',
      icon: Clock3,
      value: total(data.sessions) ? duration(total(data.sessions)) : '0h',
      tone: 'orange',
    },
    {
      label: 'Study sessions',
      icon: Layers,
      value: data.sessions.length,
      tone: 'purple',
    },
  ];
  return (
    <div className="stack">
      <section className="hero">
        <Horizon />
        <div className="intro">
          <div className="eyebrow">
            <span />
            {current ? 'Current project' : focus ? 'Suggested lab' : 'All caught up'}
          </div>
          <h2>{focus?.title ?? 'Ready for a new project?'}</h2>
          {focus && (
            <div className="meta">
              <span>
                <Terminal size={15} />
                {focus.environment}
              </span>
              <span>
                <Clock3 size={15} />
                {focus.estimatedTime === 'Unestimated' ? 'No estimate' : focus.estimatedTime}
              </span>
            </div>
          )}
          {current && progress(current) !== null && (
            <div className="flex gap-3 items-center text-xs">
              <div className="track w-44">
                <i style={{ width: progress(current) + '%' }} />
              </div>
              {progress(current)}%
            </div>
          )}
          <div className="actions">
            {focus && (
              <button
                className="btn primary"
                onClick={() => (current ? open(current.id) : start(focus))}
              >
                {current ? 'Open project' : 'Start lab'}
                <ArrowRight size={16} />
              </button>
            )}
            <button className="btn dark" onClick={importJson}>
              <FileJson size={16} />
              Import JSON
            </button>
          </div>
        </div>
      </section>
      <div className="stats">
        {stats.map(({ label, icon: Icon, value, tone }) => (
          <div key={label} className="panel stat">
            <span className={'tile ' + tone}>
              <Icon size={21} />
            </span>
            <div>
              <small>{label}</small>
              <b>{value}</b>
            </div>
          </div>
        ))}
      </div>
      <div className="split">
        <section className="panel listing">
          <div className="line">
            <h2>{projects.length ? 'Recent projects' : 'Starter labs'}</h2>
            <button className="textbtn" onClick={viewAll}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          {projects.length ? (
            <ProjectList items={projects.slice(0, 3)} open={open} />
          ) : (
            <LabList items={labs.slice(1)} choose={start} />
          )}
        </section>
        <Week data={data} change={change} log={log} projectId={current?.id} />
      </div>
      {data.sessions.length > 0 && (
        <Sessions projects={projects} data={data} change={change} log={log} />
      )}
    </div>
  );
}

export function Projects({ projects, open, start, importJson }: Library & { importJson: () => void }) {
  const [query, search] = useState('');
  const [status, filter] = useState('');
  const matches = projects.filter(
    (p) =>
      (!status || p.status === status) &&
      [p.title, p.category, p.scenario, p.personalNotes, ...(p.tags ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="stack">
      <div className="actions">
        <label className="search">
          <Search size={17} />
          <input placeholder="Search projects" value={query} onChange={(e) => search(e.target.value)} />
        </label>
        <select
          className="btn"
          aria-label="Filter projects"
          value={status}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All statuses</option>
          {Object.entries(labels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button className="btn" onClick={importJson}>
          <FileJson size={16} />
          Import JSON
        </button>
      </div>
      <section className="panel listing">
        <div className="line">
          <h2>My projects · {matches.length}</h2>
        </div>
        <ProjectList items={matches} open={open} />
        {!matches.length && (
          <p className="quiet py-5">
            {projects.length
              ? 'No projects match your filters.'
              : 'Create a project, import a brief or try a starter lab below.'}
          </p>
        )}
      </section>
      <section className="panel listing">
        <div className="line">
          <h2>Starter labs</h2>
          <small>Local practice</small>
        </div>
        <LabList items={labs} choose={start} />
      </section>
    </div>
  );
}

export function Sessions({
  projects,
  data,
  change,
  log,
}: { projects: StoredProject[]; log: Log } & Tracking) {
  const [all, setAll] = useState(false);
  return (
    <section className="panel listing">
      <div className="line">
        <h2>Study sessions</h2>
        {data.sessions.length > 4 && (
          <button className="textbtn" onClick={() => setAll(!all)}>
            {all ? 'Show less' : 'Show all'}
          </button>
        )}
      </div>
      {data.sessions.slice(0, all ? undefined : 4).map((s) => (
        <div key={s.id} className="item">
          <Timer size={18} className="accent" />
          <span>
            <strong>
              {duration(s.minutes)} ·{' '}
              {projects.find((p) => p.id === s.projectId)?.title ?? 'General learning'}
            </strong>
            <small>
              {s.date} {s.note}
            </small>
          </span>
          <button
            className="quiet ml-auto"
            aria-label="Edit session"
            onClick={() => log(s.projectId, s)}
          >
            <Pencil size={16} />
          </button>
          <button
            className="quiet"
            aria-label="Delete session"
            onClick={() => {
              if (confirm('Delete this session and remove its time?'))
                change({ sessions: data.sessions.filter((i) => s.id !== i.id) });
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </section>
  );
}
