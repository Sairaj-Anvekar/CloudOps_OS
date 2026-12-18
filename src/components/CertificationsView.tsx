import { useState, useEffect } from 'react';
import { Award, Lock, Unlock, CheckCircle2, FolderCheck, ArrowRight } from 'lucide-react';
import { CERTIFICATIONS, evaluateTrack } from '../data/careerTracks';

interface CertificationsViewProps {
  coveredTopicIds: string[];
  completedProjectsCount: number;
  onGoToTopics?: () => void;
}

const EARNED_KEY = 'cloudops_os_earned_certs_v1';

export function CertificationsView({
  coveredTopicIds,
  completedProjectsCount,
  onGoToTopics,
}: CertificationsViewProps) {
  const [earnedIds, setEarnedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(EARNED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(EARNED_KEY, JSON.stringify(earnedIds));
  }, [earnedIds]);

  const toggleEarned = (id: string) => {
    setEarnedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const evaluated = CERTIFICATIONS.map((cert) => ({
    cert,
    progress: evaluateTrack(
      cert.requiredTopics,
      cert.minProjects,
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
          <h2 className="text-2xl font-bold text-white tracking-tight">Certifications</h2>
          <p className="text-sm text-slate-400 mt-1">
            Certifications unlock automatically once you cover their required topics and lab projects.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-[#111924] border border-white/[0.07] text-xs text-slate-300 font-medium">
            Unlocked:{' '}
            <span className="text-emerald-400 font-mono font-semibold">
              {unlockedCount}/{CERTIFICATIONS.length}
            </span>
          </div>
          {onGoToTopics && (
            <button
              onClick={onGoToTopics}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cover Topics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Locked Gate Notice when 0 unlocked */}
      {unlockedCount === 0 && (
        <div className="p-5 rounded-2xl bg-[#111924] border border-amber-400/20 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">Certifications Track Locked</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Finish the required topics in your <span className="text-slate-200 font-medium">Topics</span> tab and log completed projects to unlock your first certification prep track. Closest unlock:{' '}
              <span className="text-emerald-400 font-medium">AWS Certified Cloud Practitioner</span>.
            </p>
          </div>
        </div>
      )}

      {/* Certification Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {evaluated.map(({ cert, progress }) => {
          const isEarned = earnedIds.includes(cert.id);
          const isLocked = !progress.unlocked;

          return (
            <div
              key={cert.id}
              className={`p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-5 ${
                isLocked
                  ? 'bg-[#0e1520]/80 border-white/[0.06] opacity-85'
                  : 'bg-[#121c29] border-emerald-400/30 shadow-lg shadow-emerald-950/30'
              }`}
            >
              <div className="space-y-4">
                {/* Top Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        isLocked
                          ? 'bg-slate-800/70 border-white/[0.06] text-slate-500'
                          : 'bg-emerald-500/15 border-emerald-400/30 text-emerald-400'
                      }`}
                    >
                      {isLocked ? <Lock className="w-4 h-4" /> : <Award className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-400">
                          {cert.provider} • {cert.level}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white mt-0.5">{cert.name}</h3>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider shrink-0 border ${
                      isEarned
                        ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                        : isLocked
                        ? 'bg-slate-800/80 text-slate-400 border-white/[0.08]'
                        : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                    }`}
                  >
                    {isEarned ? 'Earned' : isLocked ? 'Locked' : 'Unlocked'}
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">{cert.description}</p>

                {/* Prerequisites: Topics */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Required Topics</span>
                    <span className="font-mono text-slate-300">
                      {progress.coveredTopics.length}/{cert.requiredTopics.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.requiredTopics.map((topicId) => {
                      const covered = progress.coveredTopics.includes(topicId);
                      return (
                        <span
                          key={topicId}
                          className={`px-2 py-0.5 rounded-md font-mono text-[11px] border ${
                            covered
                              ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                              : 'bg-[#0a1018] border-white/[0.07] text-slate-500'
                          }`}
                        >
                          {covered ? '✓ ' : ''}
                          {topicId}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Exam Focus (shown cleanly when unlocked) */}
                {!isLocked && (
                  <div className="p-3.5 rounded-xl bg-[#0b121b] border border-white/[0.06] space-y-1.5">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                      Exam Prep Focus
                    </p>
                    <ul className="space-y-1">
                      {cert.examFocus.map((item) => (
                        <li key={item} className="text-xs text-slate-300 flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-emerald-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer Progress + Action */}
              <div className="pt-4 border-t border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    className={`flex items-center gap-1.5 ${
                      progress.projectsMet ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    <FolderCheck className="w-3.5 h-3.5" />
                    Projects: {Math.min(completedProjectsCount, cert.minProjects)}/{cert.minProjects}
                  </span>
                  <span className="font-mono text-slate-300">{progress.overallPercent}% ready</span>
                </div>

                <div className="w-full h-1.5 bg-[#090e16] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isLocked ? 'bg-slate-600' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${progress.overallPercent}%` }}
                  />
                </div>

                {!isLocked && (
                  <button
                    onClick={() => toggleEarned(cert.id)}
                    className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isEarned
                        ? 'bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 border border-white/[0.08]'
                        : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
                    }`}
                  >
                    {isEarned ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Marked as Earned
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        Mark Certification Earned
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
