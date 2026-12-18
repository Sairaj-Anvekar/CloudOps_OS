import { useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Map,
  FolderKanban,
  SquareTerminal,
  BriefcaseBusiness,
  Database,
  Settings2,
  Plus,
  Menu,
  CalendarDays,
  Upload,
  Download,
  HardDrive,
  ChevronRight,
  FileJson,
  Award,
  Briefcase,
  Lock,
} from 'lucide-react';
import { useProjects, hydrateProject } from './hooks/useProjects';
import { useSnippets } from './hooks/useSnippets';
import { useProfile } from './hooks/useProfile';
import { useLocalData } from './hooks/useLocalData';
import { exportWorkspaceBackup, parseWorkspaceBackup } from './utils/backup';
import { duration, emptyJourney, total } from './utils/journey';
import { Dashboard, Modal, Projects, SessionForm } from './components/Journey';
import { Topics } from './components/Topics';
import { ProjectWorkspace } from './components/ProjectWorkspace';
import { EditProjectModal } from './components/EditProjectModal';
import { ImportModal } from './components/ImportModal';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { SnippetVault } from './components/SnippetVault';
import { CertificationsView } from './components/CertificationsView';
import { JobsView } from './components/JobsView';
import { CERTIFICATIONS, JOB_ROLES, evaluateTrack } from './data/careerTracks';
import type { ImportedProjectJSON, Journey, Session } from './types';

const pages = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['projects', 'Projects', FolderKanban],
  ['topics', 'Topics', Map],
  ['certifications', 'Certifications', Award],
  ['jobs', 'Jobs', Briefcase],
  ['snippets', 'Snippet vault', SquareTerminal],
  ['portfolio', 'Portfolio', BriefcaseBusiness],
] as const;

function go(page: string) {
  location.hash = page;
}
function open(id: string) {
  go('projects/' + encodeURIComponent(id));
}
const newDraft = {
  ...hydrateProject({ title: '', scenario: '' }),
  title: '',
  environment: '',
  category: 'Fundamentals',
  estimatedTime: '',
  ramDiskBudget: '',
};

export default function App() {
  const work = useProjects();
  const vault = useSnippets();
  const user = useProfile();
  const { profile } = user;
  const [data, setData, error] = useLocalData('cloudops_journey_v1', emptyJourney);
  const saveError = error || work.saveError || user.saveError || vault.saveError;
  const change = (patch: Partial<Journey>) => setData((prev) => ({ ...prev, ...patch }));
  const [route, setRoute] = useState(location.hash.slice(1));
  const [modal, show] = useState('');
  const [menu, toggle] = useState(false);
  const [session, setSession] = useState<{ projectId: string; edit?: Session }>({ projectId: '' });
  const backup = useRef<HTMLInputElement>(null);
  const [notice, notify] = useState('');
  const [path, id] = route.split('/');
  const [page, title] = pages.find(([key]) => key === path) ?? pages[0];
  const projects = [...work.projects].sort((a, b) =>
    (b.updatedAt || b.importedAt).localeCompare(a.updatedAt || a.importedAt),
  );
  const coveredTopicIds = Array.from(
    new Set([
      ...(data.coveredTopics ?? []),
      ...Object.entries(data.skills)
        .filter(([, s]) => s.rating === 'Solid')
        .map(([topicId]) => topicId),
    ]),
  );
  const completedProjectsCount = projects.filter((p) => p.status === 'completed').length;
  const unlockedCertsCount = CERTIFICATIONS.filter(
    (c) =>
      evaluateTrack(c.requiredTopics, c.minProjects, coveredTopicIds, completedProjectsCount)
        .unlocked,
  ).length;
  const unlockedJobsCount = JOB_ROLES.filter(
    (j) =>
      evaluateTrack(j.requiredTopics, j.minProjects, coveredTopicIds, completedProjectsCount)
        .unlocked,
  ).length;
  const selected =
    page === 'projects' ? projects.find((p) => encodeURIComponent(p.id) === id) : undefined;
  const sessions = data.sessions.filter((s) => s.projectId === selected?.id);
  const name = profile.name && profile.name !== 'Your Name' ? profile.name : 'Anvek';
  const close = () => show('');
  const log = (projectId = '', edit?: Session) => {
    setSession({ projectId, edit });
    show('session');
  };
  const importJson = () => show('import');
  const start = (lab: ImportedProjectJSON) => {
    const found = projects.find((p) => p.title.toLowerCase() === lab.title.trim().toLowerCase());
    if (found && !confirm('A project with this title already exists. Create another copy?')) {
      open(found.id);
      return;
    }
    open(work.importProject(lab).id);
  };
  useEffect(() => {
    const navigate = () => {
      setRoute(location.hash.slice(1));
      toggle(false);
      show('');
      window.scrollTo(0, 0);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        show('');
        toggle(false);
      }
    };
    window.addEventListener('hashchange', navigate);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('hashchange', navigate);
      window.removeEventListener('keydown', escape);
    };
  }, []);
  const restore = async (file: File) => {
    try {
      const result = parseWorkspaceBackup(await file.text());
      if (!result.ok) {
        notify(result.error);
        return;
      }
      const full = result.format === 'unified';
      if (
        !confirm(
          'Replace your local projects with ' +
            result.projects.length +
            ' projects? ' +
            (full
              ? 'This also replaces snippets' +
                (result.profile ? ', profile' : '') +
                (result.journey ? ' and study records' : '') +
                '.'
              : 'Other data will be kept.'),
        )
      )
        return;
      work.replaceProjects(result.projects);
      if (full) {
        vault.replaceSnippets(result.snippets);
        if (result.profile) user.replaceProfile(result.profile);
        if (result.journey) setData(result.journey);
      }
      go('dashboard');
      notify('Backup loaded.');
    } catch {
      notify('Could not read this backup.');
    }
  };
  const library = { projects, open, start, importJson };
  return (
    <div className="shell">
      {menu && <button className="scrim" aria-label="Close menu" onClick={() => toggle(false)} />}
      <aside className={menu ? 'show' : ''}>
        <a className="brand" href="#dashboard" onClick={() => toggle(false)}>
          <img src="/cloud.svg" alt="" />
          CloudOps <span>OS</span>
        </a>
        <div className="caption">Workspace</div>
        <nav>
          {pages.map(([key, label, Icon]) => {
            const unlocked =
              key === 'certifications'
                ? unlockedCertsCount
                : key === 'jobs'
                  ? unlockedJobsCount
                  : null;
            return (
              <a
                key={key}
                href={'#' + key}
                onClick={() => toggle(false)}
                aria-current={page === key ? 'page' : undefined}
              >
                <Icon />
                {label}
                {unlocked !== null &&
                  (unlocked === 0 ? (
                    <Lock className="w-3.5 h-3.5 text-slate-500 ml-auto" />
                  ) : (
                    <span className="ml-auto px-1.5 py-0.5 rounded bg-emerald-500/15 font-mono text-[10px] text-emerald-400">
                      {unlocked}
                    </span>
                  ))}
              </a>
            );
          })}
        </nav>
        {projects.length > 0 && (
          <div className="recent">
            <div className="caption">Recent projects</div>
            {projects.slice(0, 4).map((p) => (
              <button
                onClick={() => {
                  open(p.id);
                  toggle(false);
                }}
                key={p.id}
              >
                <i className={p.status} />
                <span className="truncate">{p.title}</span>
              </button>
            ))}
          </div>
        )}
        <div className="utilities">
          <button
            onClick={() => {
              notify('');
              show('backup');
              toggle(false);
            }}
          >
            <Database />
            Backup & restore
          </button>
          <button
            onClick={() => {
              show('settings');
              toggle(false);
            }}
          >
            <Settings2 />
            Settings
          </button>
        </div>
        <button
          className="identity"
          onClick={() => {
            show('settings');
            toggle(false);
          }}
        >
          <span>{name.slice(0, 2).toUpperCase()}</span>
          <div className="truncate">
            {name}
            <small>
              <i />
              Local workspace
            </small>
          </div>
          <ChevronRight className="ml-auto" size={15} />
        </button>
      </aside>
      <main>
        <div className="wrap">
          <header className="top">
            <button aria-label="Open menu" className="hamburger" onClick={() => toggle(true)}>
              <Menu size={22} />
            </button>
            <h1>{selected ? 'Project workspace' : title}</h1>
            <div className="actions ml-auto">
              {page === 'dashboard' && (
                <span className="date">
                  <CalendarDays size={15} />
                  {new Date().toLocaleDateString('en-GB', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              )}
              {!selected && (page === 'dashboard' || page === 'projects') && (
                <button className="btn primary" onClick={() => show('new')}>
                  <Plus size={17} />
                  New project
                </button>
              )}
              {selected && (
                <button className="btn primary" onClick={() => log(selected?.id)}>
                  <Plus size={16} />
                  Log time
                </button>
              )}
            </div>
          </header>
          {saveError && (
            <p className="mb-5 text-rose-300" role="alert">
              Local storage failed. Your changes may be lost. Download a backup before closing.
            </p>
          )}
          {selected ? (
            <ProjectWorkspace
              key={selected.id}
              project={selected}
              onBack={() => go('projects')}
              onUpdateStatus={work.updateStatus}
              onUpdateProject={work.updateProject}
              onToggleChecklist={work.toggleChecklist}
              onUpdateReflection={work.updateReflection}
              time={duration(total(sessions))}
              sessions={sessions}
              onDelete={(key) => {
                work.deleteProject(key);
                change({
                  sessions: data.sessions.map((s) =>
                    s.projectId === key ? { ...s, projectId: '' } : s,
                  ),
                });
              }}
            />
          ) : page === 'dashboard' ? (
            <Dashboard
              {...library}
              data={data}
              change={change}
              log={log}
              viewAll={() => go('projects')}
            />
          ) : page === 'projects' ? (
            <Projects {...library} />
          ) : page === 'topics' ? (
            <Topics
              route={route}
              notes={data.topicNotes ?? {}}
              save={(path, text) => change({ topicNotes: { ...data.topicNotes, [path]: text } })}
              saveError={error}
            />
          ) : page === 'certifications' ? (
            <CertificationsView
              coveredTopicIds={coveredTopicIds}
              completedProjectsCount={completedProjectsCount}
              onGoToTopics={() => go('topics')}
            />
          ) : page === 'jobs' ? (
            <JobsView
              coveredTopicIds={coveredTopicIds}
              completedProjectsCount={completedProjectsCount}
              onGoToTopics={() => go('topics')}
            />
          ) : page === 'snippets' ? (
            <SnippetVault
              snippets={vault.snippets}
              onAddSnippet={vault.addSnippet}
              onLoadStarterPack={vault.loadStarterPack}
              onDeleteSnippet={vault.deleteSnippet}
            />
          ) : (
            <PortfolioShowcase
              profile={profile}
              projects={projects}
              onUpdateProfile={user.updateProfile}
              onOpenProject={open}
            />
          )}
        </div>
      </main>
      {modal === 'new' && (
        <Modal title="New project" close={close}>
          <button className="item" onClick={() => show('create')}>
            <Plus size={20} />
            <span>
              <strong>Create manually</strong>
              <small>Add your own project and requirements</small>
            </span>
            <ChevronRight size={16} className="ml-auto" />
          </button>
          <button className="item" onClick={importJson}>
            <FileJson size={20} />
            <span>
              <strong>Import JSON</strong>
              <small>Paste an assignment or upload a file</small>
            </span>
            <ChevronRight size={16} className="ml-auto" />
          </button>
        </Modal>
      )}
      {modal === 'create' && (
        <EditProjectModal
          creating
          project={newDraft}
          onSave={(patch) => {
            const p = work.importProject({ ...newDraft, ...patch });
            if (patch.localPath) work.updateProject(p.id, { localPath: patch.localPath });
            open(p.id);
          }}
          onClose={close}
        />
      )}
      {modal === 'import' && <ImportModal onImport={start} onClose={close} />}
      {modal === 'session' && (
        <SessionForm data={data} change={change} {...session} projects={projects} close={close} />
      )}
      {modal === 'settings' && (
        <Modal title="Settings" close={close}>
          <form
            className="fields"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              user.updateProfile({ name: String(form.get('name')).trim() });
              change({ weeklyGoal: Number(form.get('goal')) });
              close();
            }}
          >
            <label>
              Display name
              <input name="name" defaultValue={name} required />
            </label>
            <label>
              Weekly goal in hours
              <input
                name="goal"
                type="number"
                min="1"
                max="168"
                required
                defaultValue={data.weeklyGoal}
              />
            </label>
            <p className="quiet">
              Edit your bio and social links in Portfolio. Your records stay in this browser.
            </p>
            <button className="btn primary">Save settings</button>
          </form>
        </Modal>
      )}
      {modal === 'backup' && (
        <Modal title="Backup & restore" close={close}>
          <div className="fields">
            <HardDrive className="accent" />
            <p>
              Your projects, snippets, profile, study sessions, topic files and skill notes are saved in this browser.
              Download a private copy before switching devices or clearing browser data.
            </p>
            <button
              className="btn primary"
              onClick={() => exportWorkspaceBackup(work.projects, vault.snippets, profile, data)}
            >
              <Download size={16} />
              Download full backup
            </button>
            <button className="btn" onClick={() => backup.current?.click()}>
              <Upload size={16} />
              Restore from JSON
            </button>
            <input
              hidden
              type="file"
              accept=".json"
              ref={backup}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void restore(file);
                e.target.value = '';
              }}
            />
            {notice && <p role="status">{notice}</p>}
          </div>
        </Modal>
      )}
    </div>
  );
}
