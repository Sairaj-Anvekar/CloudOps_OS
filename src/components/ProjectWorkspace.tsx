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
} from 'lucide-react';
import type { ProjectStatus, StoredProject } from '../types';

interface ProjectWorkspaceProps {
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
  project,
  onBack,
  onUpdateStatus,
  onUpdateProject,
  onToggleChecklist,
  onUpdateReflection,
  onDelete,
}: ProjectWorkspaceProps) {
  const [tab, setTab] = useState<WorkspaceTab>('brief');
  const [copiedReport, setCopiedReport] = useState(false);

  const reqs = project.requirements || [];
  const doneWhen = project.doneWhen || [];
  const cleanup = project.readmeAndCleanup || [];
  const totalChecks = reqs.length + doneWhen.length + cleanup.length;
  const completedChecks =
    project.checkedRequirements.length +
    project.checkedDoneWhen.length +
    project.checkedCleanup.length;
  const progressPct = totalChecks > 0 ? Math.round((completedChecks / totalChecks) * 100) : 0;

  const copyReportForClaude = () => {
    const reflectionsText = (project.reflect || [])
      .map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${project.reflectionAnswers[i] || '(Not answered yet)'}`)
      .join('\n\n');

    const report = `# Project Report: ${project.title}
- **Status:** ${project.status.replace('_', ' ')}
- **Progress:** ${completedChecks}/${totalChecks} checklist items completed (${progressPct}%)
- **GitHub Repo:** ${project.githubUrl || 'Not linked yet'}

## Notes & Troubleshooting Log
${project.personalNotes || 'No notes recorded.'}

## Reflections
${reflectionsText || 'None.'}`;

    navigator.clipboard.writeText(report);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4"/>
          Back to All Projects
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={project.status}
            onChange={(e) => onUpdateStatus(project.id, e.target.value as ProjectStatus)}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200 focus:outline-none focus:border-sky-500/50 cursor-pointer"
          >
            <option value="not_started">Status: Not Started</option>
            <option value="in_progress">Status: In Progress</option>
            <option value="completed">Status: Completed</option>
          </select>

          <button
            onClick={copyReportForClaude}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-xs font-medium text-sky-300 transition-colors cursor-pointer"
          >
            {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-400"/> : <Copy className="w-3.5 h-3.5"/>}
            {copiedReport ? 'Copied Report!' : 'Copy Report for Claude'}
          </button>

          <button
            onClick={() => {
              if (window.confirm(`Delete "${project.title}" permanently?`)) {
                onDelete(project.id);
                onBack();
              }
            }}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4"/>
          </button>
        </div>
      </div>

      {/* Hero Project Header Card */}
      <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-[11px] font-semibold text-sky-400">
                {project.category || 'Cloud'}
              </span>
              {(project.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-xl font-bold text-zinc-100 tracking-tight">{project.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-500"/>
                {project.estimatedTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-zinc-500"/>
                {project.environment}
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-zinc-500"/>
                {project.ramDiskBudget}
              </span>
            </div>
          </div>

          {/* GitHub Repo Linker */}
          <div className="w-full lg:w-80 space-y-1.5">
            <label className="text-[11px] text-zinc-500 font-medium flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5"/>
              Public GitHub Repository
            </label>
            <div className="flex gap-1.5">
              <input
                type="url"
                value={project.githubUrl}
                onChange={(e) => onUpdateProject(project.id, { githubUrl: e.target.value })}
                placeholder="https://github.com/you/project-repo"
                className="flex-1 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-500/50"
              />
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center"
                  title="Open Repository"
                >
                  <ExternalLink className="w-3.5 h-3.5"/>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-400">Execution Progress</span>
            <span className="font-mono text-zinc-300">
              {progressPct}% ({completedChecks}/{totalChecks} checks)
            </span>
          </div>
          <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Workspace Tabs */}
      <div className="flex gap-2 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setTab('brief')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            tab === 'brief'
              ? 'bg-zinc-800 text-white'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5"/>
          Brief & Research
        </button>
        <button
          onClick={() => setTab('checklist')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            tab === 'checklist'
              ? 'bg-zinc-800 text-white'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5"/>
          Execution Checklist ({completedChecks}/{totalChecks})
        </button>
        <button
          onClick={() => setTab('notes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            tab === 'notes'
              ? 'bg-zinc-800 text-white'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          <Terminal className="w-3.5 h-3.5"/>
          Notes & Reflections
        </button>
      </div>

      {/* TAB 1: BRIEF & RESEARCH */}
      {tab === 'brief' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Scenario
              </h3>
              <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
                {project.scenario}
              </p>
            </div>

            {(project.whatYouWillLearn || []).length > 0 && (
              <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  What You Will Learn
                </h3>
                <ul className="space-y-2">
                  {(project.whatYouWillLearn || []).map((item, idx) => (
                    <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3 h-fit">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Things to Research
            </h3>
            <div className="space-y-2.5">
              {(project.thingsToResearch || []).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800/80 space-y-1.5"
                >
                  <p className="text-xs text-zinc-200 leading-relaxed">{item.topic}</p>
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${
                      item.required
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {item.required ? 'Required' : 'Your Choice'}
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
          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              Requirements
            </h3>
            <div className="space-y-2">
              {reqs.map((item, idx) => {
                const checked = project.checkedRequirements.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onToggleChecklist(project.id, 'checkedRequirements', idx)}
                    className={`w-full text-left p-3 rounded-lg border flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-500/5 border-emerald-500/30 text-zinc-400 line-through'
                        : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>
                    ) : (
                      <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5"/>
                    )}
                    <span className="text-xs leading-relaxed">{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Done When + Cleanup */}
          <div className="space-y-5">
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Done When (Verification)
              </h3>
              <div className="space-y-2">
                {doneWhen.map((item, idx) => {
                  const checked = project.checkedDoneWhen.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => onToggleChecklist(project.id, 'checkedDoneWhen', idx)}
                      className={`w-full text-left p-3 rounded-lg border flex items-start gap-3 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-emerald-500/5 border-emerald-500/30 text-zinc-400 line-through'
                          : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-200 hover:border-zinc-700'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5"/>
                      )}
                      <span className="text-xs leading-relaxed">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                README & Cleanup
              </h3>
              <div className="space-y-2">
                {cleanup.map((item, idx) => {
                  const checked = project.checkedCleanup.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => onToggleChecklist(project.id, 'checkedCleanup', idx)}
                      className={`w-full text-left p-3 rounded-lg border flex items-start gap-3 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-emerald-500/5 border-emerald-500/30 text-zinc-400 line-through'
                          : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-200 hover:border-zinc-700'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5"/>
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
      {tab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              Engineering & Troubleshooting Log
            </h3>
            <p className="text-xs text-zinc-500">
              Record commands you ran, errors you hit, and how you diagnosed them. Auto-saves offline.
            </p>
            <textarea
              rows={12}
              value={project.personalNotes}
              onChange={(e) => onUpdateProject(project.id, { personalNotes: e.target.value })}
              placeholder="e.g. Hit permission denied on /opt/healthcheck because..."
              className="w-full p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-violet-400">
              Reflection Questions
            </h3>
            {(project.reflect || []).map((question, idx) => (
              <div key={idx} className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-200">
                  {idx + 1}. {question}
                </label>
                <textarea
                  rows={3}
                  value={project.reflectionAnswers[idx] || ''}
                  onChange={(e) => onUpdateReflection(project.id, idx, e.target.value)}
                  placeholder="Write your answer in your own words..."
                  className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500/50"
                />
              </div>
            ))}
            {(project.reflect || []).length === 0 && (
              <p className="text-xs text-zinc-500">No reflection questions in this project JSON.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
