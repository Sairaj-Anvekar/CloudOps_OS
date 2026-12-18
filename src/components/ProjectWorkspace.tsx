import { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Circle,
  Clock,
  Server,
  Cpu,
  BookOpen,
  CheckSquare,
  Terminal,
  Copy,
  Check,
  Trash2,
  GitBranch,
  Edit3,
  FileDown,
  FolderOpen,
} from 'lucide-react';
import { EditProjectModal } from './EditProjectModal';
import type { ProjectStatus, Session, StoredProject } from '../types';

interface ProjectWorkspaceProps {
  time: string;
  sessions: Session[];
  project: StoredProject;
  onBack: () => void;
  onUpdateStatus: (id: string, status: ProjectStatus) => void;
  onUpdateProject: (id: string, patch: Partial<StoredProject>) => void;
  onToggleChecklist: (
    id: string,
    field: 'checkedRequirements' | 'checkedDoneWhen' | 'checkedCleanup',
    index: number
  ) => void;
  onUpdateReflection: (id: string, index: number, answer: string) => void;
  onDelete: (id: string) => void;
}

type WorkspaceTab = 'brief' | 'checklist' | 'notes';

export function ProjectWorkspace({
  project, time, sessions,
  onBack,
  onUpdateStatus,
  onUpdateProject,
  onToggleChecklist,
  onUpdateReflection,
  onDelete,
}: ProjectWorkspaceProps) {
  const [tab, setTab] = useState<WorkspaceTab>('brief');
  const [copiedReport, setCopiedReport] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const reqs = project.requirements || [];
  const doneWhen = project.doneWhen || [];
  const cleanup = project.readmeAndCleanup || [];
  const totalChecks = reqs.length + doneWhen.length + cleanup.length;
  const completedChecks =
    project.checkedRequirements.length +
    project.checkedDoneWhen.length +
    project.checkedCleanup.length;
  const progressPct = totalChecks > 0 ? Math.round((completedChecks / totalChecks) * 100) : 0;

  const copyReport = async () => {
    const reflectionsText = (project.reflect || [])
      .map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${project.reflectionAnswers[i] || '(Not answered yet)'}`)
      .join('\n\n');

    const report = `# Project Report: ${project.title}
- **Status:** ${project.status.replace('_', ' ')}
- **Progress:** ${completedChecks}/${totalChecks} checklist items completed (${progressPct}%)
- **GitHub Repo:** ${project.githubUrl || 'Not linked yet'}

## Time spent: ${time}
${sessions.map(s=>s.date+' · '+s.minutes+' min '+s.note).join('\n')}

## Notes & Troubleshooting Log
${project.personalNotes || 'No notes recorded.'}

## Reflections
${reflectionsText || 'None.'}`;

    try { await navigator.clipboard.writeText(report) } catch { alert('Clipboard unavailable. Check your browser permissions.'); return }
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const downloadReadme = () => {
    const reqList = reqs
      .map((r, i) => `- [${project.checkedRequirements.includes(i) ? 'x' : ' '}] ${r}`)
      .join('\n');
    const verifyList = doneWhen
      .map((d, i) => `- [${project.checkedDoneWhen.includes(i) ? 'x' : ' '}] ${d}`)
      .join('\n');
    const learnList = (project.whatYouWillLearn || []).map((l) => `- ${l}`).join('\n');
    const reflectList = (project.reflect || [])
      .map((q, i) => `**${i + 1}. ${q}**\n${project.reflectionAnswers[i] || '_Pending reflection._'}`)
      .join('\n\n');

    const md = `# ${project.title}

> **Category:** ${project.category || 'Cloud'} | **Environment:** ${project.environment || 'Local Lab'} | **Tags:** ${(project.tags || []).map((t) => `\`${t}\``).join(' ')}

## Scenario
${project.scenario || '_No scenario provided._'}

## Key Concepts Covered
${learnList || '- N/A'}

## Requirements & Implementation
${reqList || '- N/A'}

## Verification (Done When)
${verifyList || '- N/A'}

## Engineering & Troubleshooting Log
${project.personalNotes || '_No troubleshooting notes recorded._'}

## Reflections
${reflectList || '_None._'}
`;

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All projects
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={project.status}
            onChange={(e) => onUpdateStatus(project.id, e.target.value as ProjectStatus)}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-zinc-200 focus:outline-none focus:border-sky-400/50 cursor-pointer"
          >
            <option value="not_started" className="bg-zinc-950">Status: Not Started</option>
            <option value="in_progress" className="bg-zinc-950">Status: In Progress</option>
            <option value="completed" className="bg-zinc-950">Status: Completed</option>
          </select>

          <button
            onClick={() => setIsEditOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-xs font-medium text-zinc-200 transition-all cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit
          </button>

          <button
            onClick={downloadReadme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-xs font-semibold text-emerald-300 transition-all cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            Export README.md
          </button>

          <button
            onClick={copyReport}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-sky-400/20 to-cyan-400/15 hover:from-sky-400/30 hover:to-cyan-400/25 border border-sky-400/30 text-xs font-semibold text-sky-300 transition-all cursor-pointer"
          >
            {copiedReport ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copiedReport ? 'Copied Report!' : 'Copy mentor report'}
          </button>

          <button
            onClick={() => {
              if (window.confirm(`Delete "${project.title}" permanently? Its study time will move to general learning.`)) {
                onDelete(project.id);
                onBack();
              }
            }}
            className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.07] text-zinc-500 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Machined Hero Header Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-6 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/80 via-emerald-400/50 to-transparent" />
        <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/30 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                {project.category || 'Cloud'}
              </span>
              {(project.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-2xl font-bold text-white tracking-tight">{project.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400/80" />
                {project.estimatedTime && project.estimatedTime!=='Unestimated' ? project.estimatedTime + ' estimated · ' : ''}{time} logged
              </span>
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-emerald-400/80" />
                {project.environment}
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-amber-400/80" />
                {project.ramDiskBudget}
              </span>
              {project.localPath && (
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-sky-300/90">
                  <FolderOpen className="w-3.5 h-3.5 text-sky-400" />
                  {project.localPath}
                </span>
              )}
            </div>
          </div>

          {/* GitHub Repo Linker */}
          <div className="w-full lg:w-80 space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-zinc-300" />
              Public Repository
            </label>
            <div className="flex gap-1.5">
              <input
                type="url"
                value={project.githubUrl}
                onChange={(e) => onUpdateProject(project.id, { githubUrl: e.target.value })}
                placeholder="https://github.com/you/project-repo"
                className="min-w-0 flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50 transition-colors"
              />
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.09] text-zinc-200 flex items-center transition-colors"
                  title="Open Repository"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div className="space-y-2 pt-4 border-t border-white/[0.07] relative z-10">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-400 font-medium">Execution Progress</span>
            <span className="font-mono font-semibold text-zinc-200">
              {progressPct}%{' '}
              <span className="text-zinc-500 font-normal">
                ({completedChecks}/{totalChecks} checks)
              </span>
            </span>
          </div>
          <div className="w-full h-2 bg-black/60 rounded-full overflow-hidden border border-white/[0.05]">
            <div
              className="h-full bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Segmented Workspace Tabs */}
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] gap-1">
        <button
          onClick={() => setTab('brief')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            tab === 'brief'
              ? 'bg-white/[0.1] text-white shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-sky-400" />
          Brief & Research
        </button>
        <button
          onClick={() => setTab('checklist')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            tab === 'checklist'
              ? 'bg-white/[0.1] text-white shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
          Checklist ({completedChecks}/{totalChecks})
        </button>
        <button
          onClick={() => setTab('notes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            tab === 'notes'
              ? 'bg-white/[0.1] text-white shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-violet-400" />
          Notes & Reflections
        </button>
      </div>

      {/* TAB 1: BRIEF & RESEARCH */}
      {tab === 'brief' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-400">
                Engineering Scenario
              </h3>
              <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
                {project.scenario}
              </p>
            </div>

            {(project.whatYouWillLearn || []).length > 0 && (
              <div className="glass-card rounded-2xl p-6 space-y-3.5">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-emerald-400">
                  What You Will Learn
                </h3>
                <ul className="space-y-2.5">
                  {(project.whatYouWillLearn || []).map((item, idx) => (
                    <li key={idx} className="text-sm text-zinc-300 flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3.5 h-fit">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-400">
              Things to Research
            </h3>
            <div className="space-y-2.5">
              {(project.thingsToResearch || []).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/[0.07] space-y-2"
                >
                  <p className="text-xs text-zinc-200 leading-relaxed">{item.topic}</p>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md font-mono text-[10px] font-medium ${
                      item.required
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-white/[0.05] text-zinc-400 border border-white/[0.08]'
                    }`}
                  >
                    {item.required ? 'REQUIRED' : 'OPTIONAL'}
                  </span>
                </div>
              ))}
              {(project.thingsToResearch || []).length === 0 && (
                <p className="text-xs text-zinc-500">No research items listed.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXECUTION CHECKLIST */}
      {tab === 'checklist' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Requirements */}
          <div className="glass-card rounded-2xl p-6 space-y-3.5">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-400">
              Requirements
            </h3>
            <div className="space-y-2">
              {reqs.map((item, idx) => {
                const checked = project.checkedRequirements.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onToggleChecklist(project.id, 'checkedRequirements', idx)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                      checked
                        ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-zinc-400 line-through'
                        : 'bg-black/40 border-white/[0.07] text-zinc-200 hover:border-sky-400/30 hover:bg-white/[0.03]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                    )}
                    <span className="text-xs leading-relaxed">{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Done When + Cleanup */}
          <div className="space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-3.5">
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-emerald-400">
                Done When (Verification)
              </h3>
              <div className="space-y-2">
                {doneWhen.map((item, idx) => {
                  const checked = project.checkedDoneWhen.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => onToggleChecklist(project.id, 'checkedDoneWhen', idx)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                        checked
                          ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-zinc-400 line-through'
                          : 'bg-black/40 border-white/[0.07] text-zinc-200 hover:border-emerald-400/30 hover:bg-white/[0.03]'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs leading-relaxed">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-3.5">
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-400">
                README & Cleanup
              </h3>
              <div className="space-y-2">
                {cleanup.map((item, idx) => {
                  const checked = project.checkedCleanup.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => onToggleChecklist(project.id, 'checkedCleanup', idx)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                        checked
                          ? 'bg-emerald-500/[0.07] border-emerald-500/30 text-zinc-400 line-through'
                          : 'bg-black/40 border-white/[0.07] text-zinc-200 hover:border-amber-400/30 hover:bg-white/[0.03]'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs leading-relaxed">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NOTES & REFLECTIONS */}
      {tab === 'notes' && <section className="panel fields">
        <label>Mentor feedback<textarea rows={4} placeholder="What did you demonstrate independently? What needs another attempt?" value={project.mentorFeedback??''} onChange={e=>onUpdateProject(project.id,{mentorFeedback:e.target.value})}/></label>
        <small>Private feedback stays out of your README and mentor report.</small>
      </section>}
      {tab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-400">
              Engineering & Troubleshooting Log
            </h3>
            <p className="text-xs text-zinc-500">
              Record commands you ran, errors you hit, and how you diagnosed them. Saved locally. Review these notes for secrets before sharing your README.
            </p>
            <textarea
              rows={13}
              value={project.personalNotes}
              onChange={(e) => onUpdateProject(project.id, { personalNotes: e.target.value })}
              placeholder="$ sudo systemctl status healthcheck
Hit permission denied on /opt/healthcheck because..."
              className="w-full p-4 rounded-xl bg-black/55 border border-white/[0.08] font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50 transition-colors"
            />
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-violet-400">
              Reflection Questions
            </h3>
            {(project.reflect || []).map((question, idx) => (
              <div key={idx} className="space-y-2">
                <label className="block text-xs font-medium text-zinc-200 leading-relaxed">
                  <span className="font-mono text-violet-400 mr-1.5">0{idx + 1}.</span>
                  {question}
                </label>
                <textarea
                  rows={3}
                  value={project.reflectionAnswers[idx] || ''}
                  onChange={(e) => onUpdateReflection(project.id, idx, e.target.value)}
                  placeholder="Write your answer in your own words..."
                  className="w-full p-3.5 rounded-xl bg-black/50 border border-white/[0.08] text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-violet-400/50 transition-colors"
                />
              </div>
            ))}
            {(project.reflect || []).length === 0 && (
              <p className="text-xs text-zinc-500">No reflection questions in this project JSON.</p>
            )}
          </div>
        </div>
      )}

      {isEditOpen && (
        <EditProjectModal
          project={project}
          onClose={() => setIsEditOpen(false)}
          onSave={(patch) => onUpdateProject(project.id, patch)}
        />
      )}
    </div>
  );
}
