import { useState } from 'react';
import {
  LayoutDashboard,
  Grid2x2,
  FolderKanban,
  FileText,
  Settings,
  Cloud,
  Terminal,
  Download,
} from 'lucide-react';
import { useAppData } from './hooks/useAppData';
import { OverviewDashboard } from './components/OverviewDashboard';
import { CurriculumMatrix } from './components/CurriculumMatrix';

type TabId = 'dashboard' | 'curriculum' | 'projects' | 'progress' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const { data, exportData, updateTopicCoreStatus, updateTopicLaterDepthStatus } = useAppData();

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'curriculum', label: 'Curriculum Matrix', icon: Grid2x2 },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'progress', label: 'Progress Note', icon: FileText },
    { id: 'settings', label: 'Profile & Backup', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-zinc-800/80 bg-zinc-950 flex flex-col justify-between p-4 shrink-0">
        <div>
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-2 py-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-zinc-100">
                CloudOps OS
              </h1>
              <p className="text-xs text-zinc-500">Offline Portfolio & Tracker</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-zinc-800/90 text-white border border-zinc-700/60'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Focus Indicator */}
        <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              Focus Split
            </span>
            <span className="font-mono text-zinc-300">
              {data.profile.cloudWeight}/{data.profile.devopsWeight}
            </span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden flex">
            <div
              className="bg-sky-500 h-full"
              style={{ width: `${data.profile.cloudWeight}%` }}
            />
            <div
              className="bg-emerald-500 h-full"
              style={{ width: `${data.profile.devopsWeight}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-zinc-500">
            <span>Cloud {data.profile.cloudWeight}%</span>
            <span>DevOps {data.profile.devopsWeight}%</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 border-b border-zinc-800/80 px-8 flex items-center justify-between bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
          <div>
            <h2 className="text-base font-semibold text-zinc-100 capitalize">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h2>
            <p className="text-xs text-zinc-500">
              {data.profile.name} • {data.profile.location} • Offline Local Mode
            </p>
          </div>

          <button
            onClick={exportData}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </header>

        {/* Active View */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'dashboard' ? (
              <OverviewDashboard
                data={data}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            ) : activeTab === 'curriculum' ? (
              <CurriculumMatrix
                topics={data.topics}
                onUpdateCoreStatus={updateTopicCoreStatus}
                onUpdateLaterDepthStatus={updateTopicLaterDepthStatus}
              />
            ) : (
              <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <p className="text-sm text-zinc-300">
                  Active Workspace: <span className="font-mono text-sky-400">{activeTab}</span>
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Coming up in the next step.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
