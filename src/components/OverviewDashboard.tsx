import { ShieldCheck, Cpu, FolderKanban, Target, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { AppData, TopicArea, SectionId } from '../types';

interface OverviewDashboardProps {
  data: AppData;
  onNavigate: (tab: 'curriculum' | 'projects' | 'progress') => void;
}

const CLOUD_OPS_TRACK_IDS = [
  'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10',
  'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8',
  'D1', 'D4', 'D6', 'D8',
  'P1', 'P2',
];

const JUNIOR_DEVOPS_TRACK_IDS = [
  ...CLOUD_OPS_TRACK_IDS,
  'D2', 'D3', 'D5', 'D7',
];

function calculateTrackReadiness(topics: TopicArea[], trackIds: string[]) {
  const relevant = topics.filter((t) => trackIds.includes(t.id) && t.coreStatus !== null);
  if (relevant.length === 0) return { percent: 0, solid: 0, partial: 0, total: 0 };

  let score = 0;
  let solid = 0;
  let partial = 0;

  for (const t of relevant) {
    if (t.coreStatus === 'solid') {
      score += 1;
      solid += 1;
    } else if (t.coreStatus === 'partial') {
      score += 0.5;
      partial += 1;
    }
  }

  return {
    percent: Math.round((score / relevant.length) * 100),
    solid,
    partial,
    total: relevant.length,
  };
}

export function OverviewDashboard({ data, onNavigate }: OverviewDashboardProps) {
  const cloudOps = calculateTrackReadiness(data.topics, CLOUD_OPS_TRACK_IDS);
  const juniorDevOps = calculateTrackReadiness(data.topics, JUNIOR_DEVOPS_TRACK_IDS);

  const coreTopics = data.topics.filter((t) => t.coreStatus !== null);
  const solidCount = coreTopics.filter((t) => t.coreStatus === 'solid').length;
  const partialCount = coreTopics.filter((t) => t.coreStatus === 'partial').length;

  const sections: { id: SectionId; name: string; color: string }[] = [
    { id: 'F', name: 'Fundamentals (Priority)', color: 'bg-amber-500' },
    { id: 'C', name: 'Cloud — AWS (60%)', color: 'bg-sky-500' },
    { id: 'D', name: 'DevOps Tooling (40%)', color: 'bg-emerald-500' },
    { id: 'P', name: 'Professional & Ops', color: 'bg-violet-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
            <span>Projects Completed</span>
            <FolderKanban className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-3xl font-semibold text-zinc-100 mt-2">{data.projects.length}</p>
          <p className="text-xs text-zinc-500 mt-1">Public GitHub repos logged</p>
        </div>

        <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
            <span>Core Areas Solid</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-semibold text-zinc-100 mt-2">
            {solidCount} <span className="text-sm font-normal text-zinc-500">/ {coreTopics.length}</span>
          </p>
          <p className="text-xs text-zinc-500 mt-1">{partialCount} currently partial</p>
        </div>

        <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
            <span>Cloud Ops Readiness</span>
            <ShieldCheck className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-3xl font-semibold text-zinc-100 mt-2">{cloudOps.percent}%</p>
          <p className="text-xs text-zinc-500 mt-1">Support & Ops apply track</p>
        </div>

        <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
            <span>Junior DevOps Readiness</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-semibold text-zinc-100 mt-2">{juniorDevOps.percent}%</p>
          <p className="text-xs text-zinc-500 mt-1">Full IaC, CI/CD & K8s track</p>
        </div>
      </div>

      {/* Role Readiness Track Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                Track 1 • Apply-Ready Earlier
              </span>
              <h3 className="text-base font-semibold text-zinc-100 mt-0.5">
                Cloud Support / Cloud Operations
              </h3>
            </div>
            <span className="text-2xl font-bold font-mono text-sky-400">{cloudOps.percent}%</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-all duration-500"
              style={{ width: `${cloudOps.percent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Covers: F1–F10, C1–C8, D6, D8, P1–P2, D1/D4</span>
            <span className="font-mono text-zinc-300">
              {cloudOps.solid} solid • {cloudOps.partial} partial / {cloudOps.total}
            </span>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                Track 2 • Full Tooling Core
              </span>
              <h3 className="text-base font-semibold text-zinc-100 mt-0.5">
                Junior DevOps Engineer
              </h3>
            </div>
            <span className="text-2xl font-bold font-mono text-emerald-400">{juniorDevOps.percent}%</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${juniorDevOps.percent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Covers: Track 1 + D1–D5 & D7 Core</span>
            <span className="font-mono text-zinc-300">
              {juniorDevOps.solid} solid • {juniorDevOps.partial} partial / {juniorDevOps.total}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Split: Section Breakdown & Active Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Section Breakdown */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">Curriculum Section Progress</h3>
            <button
              onClick={() => onNavigate('curriculum')}
              className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
            >
              Open Matrix <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {sections.map((sec) => {
              const secTopics = data.topics.filter((t) => t.section === sec.id && t.coreStatus !== null);
              const stats = calculateTrackReadiness(
                secTopics,
                secTopics.map((t) => t.id)
              );
              return (
                <div key={sec.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300 font-medium">
                      <span className="font-mono text-zinc-500 mr-2">[{sec.id}]</span>
                      {sec.name}
                    </span>
                    <span className="font-mono text-zinc-400">
                      {stats.percent}% ({stats.solid}/{stats.total} solid)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${sec.color} rounded-full transition-all duration-500`}
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Focus Card */}
        <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
              <Target className="w-4 h-4" />
              <span>Current Focus</span>
            </div>
            <p className="text-sm text-zinc-200 leading-relaxed">
              {data.progressNote.nextFocus}
            </p>
            <div className="pt-2 border-t border-zinc-800/80">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Gaps to Close</p>
              <p className="text-xs text-zinc-400">{data.progressNote.gaps}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Updated {data.progressNote.date}
            </span>
            <button
              onClick={() => onNavigate('progress')}
              className="text-sky-400 hover:text-sky-300 cursor-pointer"
            >
              Edit Note →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
