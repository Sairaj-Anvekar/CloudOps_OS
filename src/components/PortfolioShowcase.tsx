import { useState } from 'react';
import {
  GitBranch,
  Globe,
  MapPin,
  ExternalLink,
  Edit3,
  Check,
  Server,
  Clock,
  FolderGit2,
  Eye,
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

  // Auto-collect unique tags across showcased projects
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
      <section className="p-8 rounded-2xl bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-sky-950/20 border border-zinc-800/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          {isEditing ? (
            <div className="w-full space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={profile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  placeholder="Your Name"
                  className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-sky-500/50"
                />
                <input
                  value={profile.location}
                  onChange={(e) => onUpdateProfile({ location: e.target.value })}
                  placeholder="Location"
                  className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-sky-500/50"
                />
                <input
                  value={profile.headline}
                  onChange={(e) => onUpdateProfile({ headline: e.target.value })}
                  placeholder="Headline"
                  className="sm:col-span-2 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-sky-500/50"
                />
                <textarea
                  rows={2}
                  value={profile.bio}
                  onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                  placeholder="Short engineering bio..."
                  className="sm:col-span-2 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-sky-500/50"
                />
                <input
                  value={profile.githubUrl}
                  onChange={(e) => onUpdateProfile({ githubUrl: e.target.value })}
                  placeholder="GitHub Profile URL"
                  className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-sky-500/50"
                />
                <input
                  value={profile.linkedinUrl}
                  onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
                  placeholder="LinkedIn Profile URL"
                  className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-sky-500/50"
                />
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-zinc-950 text-xs font-semibold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Done Editing
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-medium">
                    Portfolio Showcase
                  </span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {profile.location}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight">
                    {profile.name}
                  </h1>
                  <p className="text-sm font-medium text-sky-400 mt-1">{profile.headline}</p>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{profile.bio}</p>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-200 transition-colors"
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
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-200 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-sky-400" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 shrink-0 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Dynamic Demonstrated Skills Strip */}
        {sortedSkills.length > 0 && (
          <div className="pt-5 border-t border-zinc-800/80 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Demonstrated Skills & Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {sortedSkills.map(([skill, count]) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-zinc-950/90 border border-zinc-800 font-mono text-xs text-zinc-300 flex items-center gap-1.5"
                >
                  {skill}
                  <span className="text-[10px] text-sky-400">×{count}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Showcase Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">
            Featured Engineering Projects ({visibleProjects.length})
          </h2>
          <p className="text-xs text-zinc-500">
            Hands-on labs and deployments documented with architecture and verification.
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeInProgress}
            onChange={(e) => setIncludeInProgress(e.target.checked)}
            className="rounded border-zinc-700 bg-zinc-900 accent-sky-500"
          />
          Include in-progress projects
        </label>
      </div>

      {/* Showcase Grid */}
      {visibleProjects.length === 0 ? (
        <div className="p-12 rounded-2xl bg-zinc-900/40 border border-dashed border-zinc-800 text-center space-y-2">
          <FolderGit2 className="w-8 h-8 text-zinc-600 mx-auto" />
          <p className="text-sm font-medium text-zinc-300">No completed projects to showcase yet</p>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            Mark a project as <span className="text-emerald-400 font-medium">Completed</span> in your Workspace (or toggle "Include in-progress projects" above) to see it featured here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-[11px] font-semibold text-sky-400">
                    {project.category || 'Cloud'}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">{project.importedAt}</span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-100">{project.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{project.scenario}</p>
                </div>

                {(project.whatYouWillLearn || []).length > 0 && (
                  <ul className="space-y-1 pt-1">
                    {(project.whatYouWillLearn || []).slice(0, 3).map((item, idx) => (
                      <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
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

              <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-[11px] text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Server className="w-3 h-3" />
                    {project.environment}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {project.estimatedTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenProject(project.id)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3 h-3" />
                    Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-xs font-medium text-sky-300 transition-colors"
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
