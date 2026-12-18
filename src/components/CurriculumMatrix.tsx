import { useState } from 'react';
import { Search, Layers, Sparkles } from 'lucide-react';
import type { TopicArea, SectionId, CoreStatus, LaterDepthStatus } from '../types';

interface CurriculumMatrixProps {
  topics: TopicArea[];
  onUpdateCoreStatus: (topicId: string, status: CoreStatus) => void;
  onUpdateLaterDepthStatus: (topicId: string, status: LaterDepthStatus) => void;
}

const SECTION_TABS: { id: SectionId | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All (35)' },
  { id: 'F', label: 'F • Fundamentals' },
  { id: 'C', label: 'C • Cloud (AWS)' },
  { id: 'D', label: 'D • DevOps' },
  { id: 'P', label: 'P • Professional' },
];

const CORE_STATUSES: CoreStatus[] = ['not yet', 'partial', 'solid'];
const LATER_STATUSES: LaterDepthStatus[] = ['not started', 'aware', 'assigned'];

export function CurriculumMatrix({
  topics,
  onUpdateCoreStatus,
  onUpdateLaterDepthStatus,
}: CurriculumMatrixProps) {
  const [selectedSection, setSelectedSection] = useState<SectionId | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<CoreStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredTopics = topics.filter((topic) => {
    if (selectedSection !== 'ALL' && topic.section !== selectedSection) return false;
    if (statusFilter !== 'all' && topic.coreStatus !== statusFilter) return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      const matchesId = topic.id.toLowerCase().includes(q);
      const matchesTitle = topic.title.toLowerCase().includes(q);
      const matchesItems = [...topic.coreItems, ...topic.laterDepthItems].some((item) =>
        item.toLowerCase().includes(q)
      );
      if (!matchesId && !matchesTitle && !matchesItems) return false;
    }

    return true;
  });

  const getCoreButtonStyle = (current: CoreStatus, option: CoreStatus) => {
    const active = current === option;
    if (!active) {
      return 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:text-zinc-300 hover:border-zinc-700';
    }
    if (option === 'solid') return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40';
    if (option === 'partial') return 'bg-amber-500/15 text-amber-400 border-amber-500/40';
    return 'bg-zinc-800 text-zinc-200 border-zinc-600';
  };

  const getLaterButtonStyle = (current: LaterDepthStatus, option: LaterDepthStatus) => {
    const active = current === option;
    if (!active) {
      return 'bg-zinc-900/60 text-zinc-500 border-zinc-800/80 hover:text-zinc-300';
    }
    if (option === 'assigned') return 'bg-sky-500/15 text-sky-400 border-sky-500/40';
    if (option === 'aware') return 'bg-violet-500/15 text-violet-400 border-violet-500/40';
    return 'bg-zinc-800 text-zinc-300 border-zinc-700';
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedSection(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedSection === tab.id
                  ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Core Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, topic, or skill..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as CoreStatus | 'all')}
            className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 focus:outline-none focus:border-sky-500/50 cursor-pointer"
          >
            <option value="all">All Core Statuses</option>
            <option value="not yet">Not yet</option>
            <option value="partial">Partial</option>
            <option value="solid">Solid</option>
          </select>
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.map((topic) => (
          <div
            key={topic.id}
            className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col justify-between space-y-4"
          >
            {/* Card Header */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-800 border border-zinc-700 font-mono text-xs font-semibold text-sky-400">
                    {topic.id}
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-100">{topic.title}</h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase">
                  Sec {topic.section}
                </span>
              </div>

              {/* Core Subtopics */}
              {topic.coreItems.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-emerald-400" />
                    Core Scope
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.coreItems.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded bg-zinc-950/80 border border-zinc-800/90 text-[11px] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Later-Depth Subtopics */}
              {topic.laterDepthItems.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-medium text-zinc-500 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-violet-400" />
                    Later Depth
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.laterDepthItems.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded bg-zinc-950/40 border border-zinc-800/50 text-[11px] text-zinc-500"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Status Controls */}
            <div className="pt-3 border-t border-zinc-800/80 space-y-2.5">
              {topic.coreStatus !== null && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                    Core
                  </span>
                  <div className="flex gap-1.5">
                    {CORE_STATUSES.map((status) => (
                      <button
                        key={status}
                        onClick={() => onUpdateCoreStatus(topic.id, status)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-medium capitalize transition-colors cursor-pointer ${getCoreButtonStyle(
                          topic.coreStatus!,
                          status
                        )}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {topic.laterDepthStatus !== null && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                    Later Depth
                  </span>
                  <div className="flex gap-1.5">
                    {LATER_STATUSES.map((status) => (
                      <button
                        key={status}
                        onClick={() => onUpdateLaterDepthStatus(topic.id, status)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-medium capitalize transition-colors cursor-pointer ${getLaterButtonStyle(
                          topic.laterDepthStatus!,
                          status
                        )}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredTopics.length === 0 && (
        <div className="p-8 text-center rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-sm text-zinc-500">
          No curriculum areas match your current filter.
        </div>
      )}
    </div>
  );
}
