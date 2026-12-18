import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import {
  Cloud,
  Plus,
  Search,
  Download,
  Upload,
  FolderKanban,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  LayoutGrid,
  Globe,
  ArrowUpRight,
  Server,
} from 'lucide-react';
import { useProjects } from './hooks/useProjects';
import { useProfile } from './hooks/useProfile';
import { ImportModal } from './components/ImportModal';
import { ProjectWorkspace } from './components/ProjectWorkspace';
import { PortfolioShowcase } from './components/PortfolioShowcase';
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
    exportBackup,
    importBackup,
  } = useProjects();

  const { profile, updateProfile } = useProfile();
  const [viewMode, setViewMode] = useState<'workspace' | 'portfolio'>('workspace');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const backupInputRef = useRef<HTMLInputElement>(null);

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
  const completionRate =
    projects.length > 0 ? Math.round((completedCount / projects.length) * 100) : 0;

  const getStatusBadge = (status: ProjectStatus) => {
    if (status === 'completed') {
      return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    }
    if (status === 'in_progress') {
      return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
    }
    return 'bg-white/5 text-zinc-400 border-white/10';
  };

  const getCategoryAccent = (category?: string) => {
    const c = (category || '').toLowerCase();
    if (c.includes('devops')) return 'from-emerald-400/70 via-teal-400/40 to-transparent';
    if (c.includes('fund')) return 'from-amber-400/70 via-orange-400/40 to-transparent';
    return 'from-sky-400/70 via-cyan-400/40 to-transparent';
  };

  const handleBackupUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) importBackup(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-100 flex relative overflow-hidden">
      {/* Background Canvas Layers */}
      <div className="fixed inset-0 bg-engineering-grid pointer-events-none" />
      <div className="fixed inset-0 bg-ambient-glow pointer-events-none" />

      {/* Left Sidebar */}
      <aside className="w-68 border-r border-white/[0.07] bg-[#08090d]/85 backdrop-blur-xl flex flex-col justify-between p-4 shrink-0 relative z-10">
        <div className="space-y-5">
          {/* Brand Mark */}
          <button
            onClick={() => {
              setViewMode('workspace');
              setSelectedId(null);
            }}
            className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-white/[0.04] transition-colors text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-600 p-[1px] shadow-lg shadow-sky-500/20">
              <div className="w-full h-full rounded-[11px] bg-[#090d14] flex items-center justify-center text-sky-400 group-hover:text-sky-300 transition-colors">
                <Cloud className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white">CloudOps OS</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  Local Engine
                </p>
              </div>
            </div>
          </button>

          {/* Segmented Mode Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-black/50 border border-white/[0.07]">
            <button
              onClick={() => {
                setViewMode('workspace');
                setSelectedId(null);
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'workspace'
                  ? 'bg-white/[0.1] text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Workspace
            </button>
            <button
              onClick={() => {
                setViewMode('portfolio');
                setSelectedId(null);
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'portfolio'
                  ? 'bg-white/[0.1] text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Portfolio
            </button>
          </div>

          {/* Primary Glowing CTA */}
          <button
            onClick={() => setIsImportOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Import Project JSON
          </button>

          {/* Project Explorer List */}
          <div className="space-y-2 pt-1">
            <div className="px-2 flex items-center justify-between text-[10px] font-mono font-semibold uppercase tracking-widest text-zinc-500">
              <span>Repository</span>
              <span className="px-1.5 py-0.5 rounded bg-white/[0.05] text-zinc-400">
                {projects.length}
              </span>
            </div>

            <div className="space-y-1 max-h-[46vh] overflow-y-auto pr-1">
              {projects.map((p) => {
                const isSelected = selectedId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center gap-2.5 transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-sky-500/12 text-white border border-sky-400/25'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    {isSelected && (
                      <span className="w-1 h-4 rounded-full bg-sky-400 absolute left-0 top-1/2 -translate-y-1/2" />
                    )}
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        p.status === 'completed'
                          ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                          : p.status === 'in_progress'
                          ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'
                          : 'bg-zinc-600'
                      }`}
                    />
                    <span className="truncate font-medium">{p.title}</span>
                  </button>
                );
              })}

              {projects.length === 0 && (
                <div className="px-3 py-4 rounded-lg border border-dashed border-white/[0.07] text-center">
                  <p className="text-[11px] text-zinc-500">No projects yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Storage Controls */}
        <div className="pt-4 border-t border-white/[0.07] space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={exportBackup}
              className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] text-[11px] font-medium text-zinc-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              Backup
            </button>
            <button
              onClick={() => backupInputRef.current?.click()}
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
            OFFLINE • LOCAL STORAGE
          </p>
        </div>
      </aside>

      {/* Main Workspace Canvas */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-6xl mx-auto px-8 py-8">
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
          ) : viewMode === 'portfolio' ? (
            <PortfolioShowcase
              profile={profile}
              projects={projects}
              onUpdateProfile={updateProfile}
              onOpenProject={(id) => setSelectedId(id)}
            />
          ) : (
            <div className="space-y-8">
              {/* Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/20 text-[11px] font-mono text-sky-300 mb-3">
                    <Sparkles className="w-3 h-3" />
                    CLOUD 60% • DEVOPS 40%
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                    Project Command Center
                  </h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Import structured JSON briefs, execute labs, and ship verified portfolio work.
                  </p>
                </div>

                {projects.length > 0 && (
                  <button
                    onClick={() => {
                      const sample = loadSampleProject();
                      setSelectedId(sample.id);
                    }}
                    className="self-start sm:self-auto flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Add Sample Lab
                  </button>
                )}
              </div>

              {/* Telemetry KPI Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
                    <span>Total Projects</span>
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white mt-3 font-mono">{projects.length}</p>
                  <p className="text-[11px] text-zinc-500 mt-1">Stored in local repository</p>
                </div>

                <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
                    <span>Active Labs</span>
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                      <Clock className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white mt-3 font-mono">{inProgressCount}</p>
                  <p className="text-[11px] text-zinc-500 mt-1">Currently in progress</p>
                </div>

                <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
                    <span>Shipped & Verified</span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-3">
                    <p className="text-3xl font-bold text-white font-mono">{completedCount}</p>
                    <span className="text-xs font-mono text-emerald-400">({completionRate}%)</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Ready for portfolio showcase</p>
                </div>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter by title, tag, or category..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/50 focus:bg-white/[0.05] transition-all"
                  />
                </div>

                <div className="flex p-1 rounded-xl bg-white/[0.03] border border-white/[0.07] gap-1">
                  {(['all', 'not_started', 'in_progress', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                        statusFilter === st
                          ? 'bg-white/[0.1] text-white shadow-sm'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Empty State OR Machined Project Cards */}
              {projects.length === 0 ? (
                <div className="glass-card rounded-3xl p-14 text-center space-y-5 relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500/20 to-emerald-500/10 border border-sky-400/25 flex items-center justify-center text-sky-400 mx-auto shadow-lg shadow-sky-500/10">
                    <Layers className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-white">
                      Ready for Your First Project Brief
                    </h3>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                      Drop a JSON file generated by Claude to spin up an interactive checklist, troubleshooting log, and reflection workspace—or load a sample lab right now.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setIsImportOpen(true)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      Import Project JSON
                    </button>
                    <button
                      onClick={() => {
                        const sample = loadSampleProject();
                        setSelectedId(sample.id);
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 text-xs font-medium transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Load Sample Lab
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                        className="glass-card glass-card-hover rounded-2xl p-6 cursor-pointer flex flex-col justify-between space-y-5 relative overflow-hidden group"
                      >
                        {/* Top Category Accent Line */}
                        <div
                          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${getCategoryAccent(
                            project.category
                          )}`}
                        />

                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-400">
                              {project.category || 'Cloud'}
                            </span>
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-full border text-[10px] font-medium capitalize ${getStatusBadge(
                                  project.status
                                )}`}
                              >
                                {project.status.replace('_', ' ')}
                              </span>
                              <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </div>
                          </div>

                          <div>
                            <h3 className="text-base font-bold text-white group-hover:text-sky-200 transition-colors leading-snug">
                              {project.title}
                            </h3>
                            <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                              {project.scenario}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(project.tags || []).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-white/[0.07]">
                          <div className="flex items-center justify-between text-[11px] text-zinc-400">
                            <span className="flex items-center gap-1.5">
                              <Server className="w-3 h-3 text-zinc-500" />
                              {project.environment}
                            </span>
                            <span className="font-mono font-semibold text-zinc-200">{pct}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full transition-all duration-500"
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
