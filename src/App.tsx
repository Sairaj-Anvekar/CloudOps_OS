import { useState, useRef, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import {
  Cloud,
  Plus,
  Search,
  Download,
  Upload,
  FolderKanban,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Layers,
  LayoutGrid,
  Globe,
  Terminal,
} from 'lucide-react';
import { useProjects } from './hooks/useProjects';
import { useProfile } from './hooks/useProfile';
import { ImportModal } from './components/ImportModal';
import { ProjectWorkspace } from './components/ProjectWorkspace';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { useSnippets } from './hooks/useSnippets';
import { SnippetVault } from './components/SnippetVault';
import { exportWorkspaceBackup, parseWorkspaceBackup } from './utils/backup';
import type { ProjectStatus } from './types';

export default function App() {
  const {
    projects,
    importProject,
    loadSampleProject,
    updateProject,
    updateStatus,
    toggleChecklist,
    updateReflection,
    deleteProject,
    replaceProjects,
  } = useProjects();

  const { profile, updateProfile, replaceProfile } = useProfile();
  const { snippets, addSnippet, loadStarterPack, deleteSnippet, replaceSnippets } =
    useSnippets();
  const [viewMode, setViewMode] = useState<'workspace' | 'vault' | 'portfolio'>('workspace');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const backupInputRef = useRef<HTMLInputElement>(null);
  const [backupNotice, setBackupNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!backupNotice) return;
    const timer = window.setTimeout(() => setBackupNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [backupNotice]);

  const handleFullExport = () => {
    exportWorkspaceBackup(projects, snippets, profile);
    setBackupNotice({
      type: 'success',
      text: `Backed up ${projects.length} projects, ${snippets.length} snippets & profile.`,
    });
  };

  const selectedProject = projects.find((p) => p.id === selectedId) || null;

  const filteredProjects = projects.filter((p) => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const hit =
        p.title.toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      if (!hit) return false;
    }
    return true;
  });

  const completedCount = projects.filter((p) => p.status === 'completed').length;
  const inProgressCount = projects.filter((p) => p.status === 'in_progress').length;

  const getStatusBadge = (status: ProjectStatus) => {
    if (status === 'completed') {
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    }
    if (status === 'in_progress') {
      return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    }
    return 'bg-zinc-800 text-zinc-400 border-zinc-700';
  };

  const handleBackupUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = parseWorkspaceBackup(String(ev.target?.result ?? ''));
      if (!result.ok) {
        setBackupNotice({ type: 'error', text: result.error });
        return;
      }

      const promptMsg =
        result.format === 'unified'
          ? `Restore ${result.projects.length} projects, ${result.snippets.length} snippets${
              result.profile ? ', and profile' : ''
            }? This replaces your current local data.`
          : `Legacy backup detected (${result.projects.length} projects). Replace your current projects? Your snippets and profile will stay untouched.`;

      if (!window.confirm(promptMsg)) return;

      replaceProjects(result.projects);
      if (result.format === 'unified') {
        replaceSnippets(result.snippets);
        if (result.profile) replaceProfile(result.profile);
      }
      setSelectedId(null);
      setBackupNotice({
        type: 'success',
        text:
          result.format === 'unified'
            ? `Restored ${result.projects.length} projects & ${result.snippets.length} snippets.`
            : `Restored ${result.projects.length} projects (legacy backup).`,
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-zinc-800/80 bg-zinc-950 flex flex-col justify-between p-4 shrink-0">
        <div className="space-y-6">
          {/* Brand */}
          <button
            onClick={() => setSelectedId(null)}
            className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-zinc-900/70 transition-colors text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Cloud className="w-5 h-5"/>
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-zinc-100">CloudOps OS</h1>
              <p className="text-[11px] text-zinc-500">Local Project Repository</p>
            </div>
          </button>

          {/* Primary Navigation */}
          <nav className="space-y-1">
            {[
              { id: 'workspace' as const, label: 'Workspace', icon: LayoutGrid },
              { id: 'vault' as const, label: 'Snippet Vault', icon: Terminal, count: snippets.length },
              { id: 'portfolio' as const, label: 'Portfolio', icon: Globe },
            ].map((item) => {
              const Icon = item.icon;
              const active = viewMode === item.id && !selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setViewMode(item.id);
                    setSelectedId(null);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-white/[0.09] text-white border border-white/[0.1] shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5 text-sky-400" />
                    {item.label}
                  </span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-400">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary Action */}
          <button
            onClick={() => setIsImportOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4"/>
            Import Project JSON
          </button>

          {/* Recent Projects Quick Nav */}
          <div className="space-y-1.5">
            <div className="px-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              <span>Projects</span>
              <span className="font-mono">{projects.length}</span>
            </div>
            <div className="space-y-1 max-h-[45vh] overflow-y-auto pr-1">
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                    selectedId === p.id
                      ? 'bg-zinc-800/90 text-white border border-zinc-700/60'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      p.status === 'completed'
                        ? 'bg-emerald-400'
                        : p.status === 'in_progress'
                        ? 'bg-amber-400'
                        : 'bg-zinc-600'
                    }`}
                  />
                  <span className="truncate">{p.title}</span>
                </button>
              ))}
              {projects.length === 0 && (
                <p className="px-2.5 py-2 text-xs text-zinc-600">No projects imported yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Storage Controls */}
        <div className="pt-4 border-t border-white/[0.07] space-y-2.5">
          {backupNotice && (
            <div
              className={`px-2.5 py-2 rounded-lg border text-[11px] flex items-start gap-2 leading-snug ${
                backupNotice.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
                  : 'bg-red-500/10 border-red-400/25 text-red-300'
              }`}
            >
              {backupNotice.type === 'success' ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              )}
              <span>{backupNotice.text}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleFullExport}
              title="Export Projects, Snippets, and Profile"
              className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] text-[11px] font-medium text-zinc-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              Backup
            </button>
            <button
              onClick={() => backupInputRef.current?.click()}
              title="Restore from a full or legacy JSON backup"
              className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] text-[11px] font-medium text-zinc-300 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-emerald-400" />
              Restore
            </button>
            <input
              ref={backupInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleBackupUpload}
              className="hidden"
            />
          </div>
          <p className="text-[10px] font-mono text-center text-zinc-500">
            {projects.length} PROJ • {snippets.length} SNIP • OFFLINE
          </p>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto">
          {selectedProject ? (
            <ProjectWorkspace
              project={selectedProject}
              onBack={() => setSelectedId(null)}
              onUpdateStatus={updateStatus}
              onUpdateProject={updateProject}
              onToggleChecklist={toggleChecklist}
              onUpdateReflection={updateReflection}
              onDelete={deleteProject}
            />
          ) : viewMode === 'vault' ? (
            <SnippetVault
              snippets={snippets}
              onAddSnippet={addSnippet}
              onLoadStarterPack={loadStarterPack}
              onDeleteSnippet={deleteSnippet}
            />
          ) : viewMode === 'portfolio' ? (
            <PortfolioShowcase
              profile={profile}
              projects={projects}
              onUpdateProfile={updateProfile}
              onOpenProject={(id) => setSelectedId(id)}
            />
          ) : (
            <div className="space-y-8">
              {/* Top Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>Total Projects</span>
                    <FolderKanban className="w-4 h-4 text-sky-400"/>
                  </div>
                  <p className="text-3xl font-semibold text-zinc-100 mt-2">{projects.length}</p>
                </div>
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>In Progress</span>
                    <Clock className="w-4 h-4 text-amber-400"/>
                  </div>
                  <p className="text-3xl font-semibold text-zinc-100 mt-2">{inProgressCount}</p>
                </div>
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>Completed</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400"/>
                  </div>
                  <p className="text-3xl font-semibold text-zinc-100 mt-2">{completedCount}</p>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"/>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search projects by title, category, or tag..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500/50"
                  />
                </div>
                <div className="flex gap-1.5">
                  {(['all', 'not_started', 'in_progress', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                        statusFilter === st
                          ? 'bg-zinc-800 text-white border border-zinc-700'
                          : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Cards Grid OR Empty State */}
              {projects.length === 0 ? (
                <div className="p-14 rounded-2xl bg-zinc-900/40 border border-dashed border-zinc-800 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mx-auto">
                    <Layers className="w-6 h-6"/>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base font-semibold text-zinc-100">
                      Your Local Project Repository is Ready
                    </h2>
                    <p className="text-xs text-zinc-500 max-w-md mx-auto">
                      Upload a project JSON file from Claude to generate an interactive workspace, or load a sample project to test the interface right now.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setIsImportOpen(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4"/>
                      Import Project JSON
                    </button>
                    <button
                      onClick={() => {
                        const sample = loadSampleProject();
                        setSelectedId(sample.id);
                      }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400"/>
                      Load Sample Project
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProjects.map((project) => {
                    const total =
                      (project.requirements?.length || 0) +
                      (project.doneWhen?.length || 0) +
                      (project.readmeAndCleanup?.length || 0);
                    const done =
                      project.checkedRequirements.length +
                      project.checkedDoneWhen.length +
                      project.checkedCleanup.length;
                    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                    return (
                      <div
                        key={project.id}
                        onClick={() => setSelectedId(project.id)}
                        className="p-5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-sky-400">
                              {project.category || 'Cloud'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full border text-[10px] font-medium capitalize ${getStatusBadge(
                                project.status
                              )}`}
                            >
                              {project.status.replace('_', ' ')}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-100 leading-snug">
                              {project.title}
                            </h3>
                            <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                              {project.scenario}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {(project.tags || []).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 font-mono text-[10px] text-zinc-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5 pt-3 border-t border-zinc-800/80">
                          <div className="flex justify-between text-[11px] text-zinc-500">
                            <span>{project.environment}</span>
                            <span className="font-mono text-zinc-300">{pct}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-sky-500 rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Import Modal */}
      {isImportOpen && (
        <ImportModal
          onClose={() => setIsImportOpen(false)}
          onImport={(raw) => {
            const created = importProject(raw);
            setSelectedId(created.id);
          }}
        />
      )}
    </div>
  );
}
