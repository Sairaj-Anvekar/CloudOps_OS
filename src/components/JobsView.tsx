import { Briefcase, Lock, Unlock, FolderCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { JOB_ROLES, evaluateTrack } from '../data/careerTracks';

interface JobsViewProps {
  coveredTopicIds: string[];
  completedProjectsCount: number;
  onGoToTopics?: () => void;
}

export function JobsView({
  coveredTopicIds,
  completedProjectsCount,
  onGoToTopics,
}: JobsViewProps) {
  const evaluated = JOB_ROLES.map((job) => ({
    job,
    progress: evaluateTrack(
      job.requiredTopics,
      job.minProjects,
      coveredTopicIds,
      completedProjectsCount
    ),
  }));

  const unlockedCount = evaluated.filter((e) => e.progress.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Job Roles</h2>
          <p className="text-sm text-slate-400 mt-1">
            Target roles unlock once you complete their prerequisite topics and hands-on projects.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-[#111924] border border-white/[0.07] text-xs text-slate-300 font-medium">
            Apply-Ready:{' '}
            <span className="text-emerald-400 font-mono font-semibold">
              {unlockedCount}/{JOB_ROLES.length}
            </span>
          </div>
          {onGoToTopics && (
            <button
              onClick={onGoToTopics}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              View Topics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {evaluated.map(({ job, progress }) => {
          const isLocked = !progress.unlocked;

          return (
            <div
              key={job.id}
              className={`p-6 rounded-2xl border transition-all space-y-5 ${
                isLocked
                  ? 'bg-[#0e1520]/80 border-white/[0.06]'
                  : 'bg-[#121c29] border-emerald-400/35 shadow-lg shadow-emerald-950/30'
              }`}
            >
              {/* Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      isLocked
                        ? 'bg-slate-800/70 border-white/[0.06] text-slate-500'
                        : 'bg-emerald-500/15 border-emerald-400/30 text-emerald-400'
                    }`}
                  >
                    {isLocked ? <Lock className="w-4 h-4" /> : <Briefcase className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-white">{job.title}</h3>
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-slate-300">
                        {job.track} • {job.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{job.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-sm font-mono font-bold text-white">
                      {progress.overallPercent}%
                    </p>
                    <p className="text-[10px] text-slate-500">Readiness</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                      isLocked
                        ? 'bg-slate-800/70 text-slate-400 border-white/[0.08]'
                        : 'bg-emerald-400 text-slate-950 border-emerald-300'
                    }`}
                  >
                    {isLocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" /> Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" /> Unlocked
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-[#090e16] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isLocked ? 'bg-sky-500/70' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${progress.overallPercent}%` }}
                />
              </div>

              {/* Prerequisites Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
                <div className="lg:col-span-2 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Prerequisite Topics</span>
                    <span className="font-mono text-slate-300">
                      {progress.coveredTopics.length}/{job.requiredTopics.length} covered
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.requiredTopics.map((topicId) => {
                      const done = progress.coveredTopics.includes(topicId);
                      return (
                        <span
                          key={topicId}
                          className={`px-2 py-0.5 rounded-md font-mono text-[11px] border ${
                            done
                              ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                              : 'bg-[#0a1018] border-white/[0.07] text-slate-500'
                          }`}
                        >
                          {done ? '✓ ' : ''}
                          {topicId}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0b121b] border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <FolderCheck className="w-3.5 h-3.5 text-sky-400" />
                      Completed Projects
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        progress.projectsMet ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {Math.min(completedProjectsCount, job.minProjects)}/{job.minProjects}
                    </span>
                  </div>

                  {!isLocked ? (
                    <ul className="space-y-1 pt-1 border-t border-white/[0.06]">
                      {job.keyResponsibilities.map((r) => (
                        <li key={r} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[11px] text-slate-500 pt-1 border-t border-white/[0.06]">
                      Complete {progress.missingTopics.length} remaining topic
                      {progress.missingTopics.length === 1 ? '' : 's'}
                      {!progress.projectsMet
                        ? ` and ${job.minProjects - completedProjectsCount} more project${
                            job.minProjects - completedProjectsCount === 1 ? '' : 's'
                          }`
                        : ''}{' '}
                      to unlock role details.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
