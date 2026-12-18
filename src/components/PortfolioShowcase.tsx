import { useState } from 'react';
import {
  GitBranch,
  Briefcase,
  MapPin,
  ExternalLink,
  Edit3,
  Check,
  Server,
  Clock,
  FolderGit2,
  Eye,
  Sparkles,
} from 'lucide-react';
import type { ProfileSettings, StoredProject } from '../types';

interface PortfolioShowcaseProps {
  profile: ProfileSettings;
  projects: StoredProject[];
  onUpdateProfile: (patch: Partial<ProfileSettings>) => void;
  onOpenProject: (id: string) => void;
}

export function PortfolioShowcase({
  profile,
  projects,
  onUpdateProfile,
  onOpenProject,
}: PortfolioShowcaseProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [includeInProgress, setIncludeInProgress] = useState(false);

  const visibleProjects = projects.filter((p) =>
    includeInProgress
      ? p.status === 'completed' || p.status === 'in_progress'
      : p.status === 'completed'
  );

  const skillCounts = visibleProjects.reduce<Record<string, number>>((acc, proj) => {
    for (const tag of proj.tags || []) {
      acc[tag] = (acc[tag] || 0) + 1;
    }
    return acc;
  }, {});

  const sortedSkills = Object.entries(skillCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-8">
      {/* Hero Profile Card */}
      <section className="glass-card rounded-3xl p-8 space-y-6 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/80 via-cyan-400/60 to-emerald-400/80" />
        <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-sky-500/12 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-48 h-48 rounded-full bg-emerald-500/8 blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10">
          {isEditing ? (
            <div className="w-full space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={profile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  placeholder="Your Name"
                  className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-sm text-zinc-100 focus:outline-none focus:border-sky-400/50"
                />
                <input
                  value={profile.location}
                  onChange={(e) => onUpdateProfile({ location: e.target.value })}
                  placeholder="Location"
                  className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-sm text-zinc-100 focus:outline-none focus:border-sky-400/50"
                />
                <input
                  value={profile.headline}
                  onChange={(e) => onUpdateProfile({ headline: e.target.value })}
                  placeholder="Headline"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-sm text-zinc-100 focus:outline-none focus:border-sky-400/50"
                />
                <textarea
                  rows={2}
                  value={profile.bio}
                  onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                  placeholder="Short engineering bio..."
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 focus:outline-none focus:border-sky-400/50"
                />
                <input
                  value={profile.githubUrl}
                  onChange={(e) => onUpdateProfile({ githubUrl: e.target.value })}
                  placeholder="GitHub Profile URL"
                  className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 focus:outline-none focus:border-sky-400/50"
                />
                <input
                  value={profile.linkedinUrl}
                  onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
                  placeholder="LinkedIn Profile URL"
                  className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 focus:outline-none focus:border-sky-400/50"
                />
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                Save Profile
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-[11px] text-emerald-300">
                    <Sparkles className="w-3 h-3" />
                    PORTFOLIO SHOWCASE
                  </span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {profile.location}
                  </span>
                </div>

                <div>
                  <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                    {profile.name}
                  </h1>
                  <p className="text-sm font-semibold text-sky-400 mt-1">{profile.headline}</p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">{profile.bio}</p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-200 transition-all"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-200 transition-all"
                    >
                      <Briefcase className="w-3.5 h-3.5 text-sky-400" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 shrink-0 transition-all cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Dynamic Demonstrated Skills Strip */}
        {sortedSkills.length > 0 && (
          <div className="pt-5 border-t border-white/[0.07] space-y-3 relative z-10">
            <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-zinc-500">
              Demonstrated Stack & Labs
            </p>
            <div className="flex flex-wrap gap-2">
              {sortedSkills.map(([skill, count]) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-black/50 border border-white/[0.08] font-mono text-xs text-zinc-200 flex items-center gap-1.5"
                >
                  {skill}
                  <span className="text-[10px] text-sky-400 font-semibold">×{count}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Showcase Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">
            Featured Engineering Projects{' '}
            <span className="font-mono text-sm text-sky-400">({visibleProjects.length})</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Hands-on labs and deployments documented with architecture and verification.
          </p>
        </div>

        <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeInProgress}
            onChange={(e) => setIncludeInProgress(e.target.checked)}
            className="rounded border-zinc-700 bg-zinc-900 accent-sky-400"
          />
          Include in-progress labs
        </label>
      </div>

      {/* Showcase Grid */}
      {visibleProjects.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-3">
          <FolderGit2 className="w-8 h-8 text-zinc-500 mx-auto" />
          <p className="text-sm font-semibold text-zinc-200">No completed projects to showcase yet</p>
          <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            Mark a project as <span className="text-emerald-400 font-medium">Completed</span> in your Workspace—or toggle "Include in-progress labs" above—to see it featured here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between space-y-5 relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/70 via-emerald-400/40 to-transparent" />

              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/30 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    {project.category || 'Cloud'}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">{project.importedAt}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white leading-snug">{project.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{project.scenario}</p>
                </div>

                {(project.whatYouWillLearn || []).length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {(project.whatYouWillLearn || []).slice(0, 3).map((item, idx) => (
                      <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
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

              <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Server className="w-3 h-3 text-zinc-500" />
                    {project.environment}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-zinc-500" />
                    {project.estimatedTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenProject(project.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-xs font-semibold text-sky-300 transition-colors"
                    >
                      Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
