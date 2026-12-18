import { useState, useEffect } from 'react';
import type { ImportedProjectJSON, ProjectStatus, StoredProject } from '../types';

const STORAGE_KEY = 'cloudops_os_projects_v2';

const SAMPLE_PROJECT: ImportedProjectJSON = {
  title: 'Linux Service Hardening & systemd Recovery Lab',
  category: 'Cloud',
  tags: ['F2', 'F9', 'Linux', 'systemd'],
  estimatedTime: '4–5 hours',
  environment: 'Ubuntu Server 24.04 VM',
  ramDiskBudget: '2 GB RAM • 4 GB Disk',
  scenario:
    'An internal monitoring script currently runs manually as root in a terminal session. Move it to a dedicated low-privilege service account managed by systemd with automatic crash recovery and log rotation.',
  whatYouWillLearn: [
    'Creating non-login system users and restricting file permissions',
    'Writing and debugging a systemd unit file',
    'Inspecting service logs with journalctl',
  ],
  requirements: [
    'Create a dedicated system user with no interactive login shell',
    'Place the sample script in /opt/healthcheck with least-privilege ownership',
    'Configure a systemd service that starts on boot and restarts automatically on failure',
    'Verify the process runs under the non-root user using ps/htop',
  ],
  thingsToResearch: [
    { topic: 'systemd unit sections: [Unit], [Service], [Install]', required: true },
    { topic: 'Restart=on-failure and RestartSec directives', required: true },
    { topic: 'systemd security sandboxing options (ProtectSystem, NoNewPrivileges)', required: false },
  ],
  doneWhen: [
    'Service survives a full VM reboot and reports active (running)',
    'Manually killing the PID causes systemd to respawn it within 5 seconds',
    'Logs are cleanly viewable via journalctl -u healthcheck',
  ],
  readmeAndCleanup: [
    'Push the unit file, setup notes, and verification output to a public GitHub repo',
    'Ensure no passwords, keys, or personal IPs are committed',
    'Revert VM snapshot or stop the service after verification',
  ],
  reflect: [
    'Why is running an application service as root dangerous in production?',
    'What happens if a broken script crashes in an infinite loop with Restart=always?',
  ],
};

function hydrateProject(raw: ImportedProjectJSON): StoredProject {
  return {
    title: raw.title || 'Untitled Project',
    category: raw.category || 'Cloud',
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    estimatedTime: raw.estimatedTime || 'Unestimated',
    environment: raw.environment || 'Local Lab',
    ramDiskBudget: raw.ramDiskBudget || 'Standard',
    scenario: raw.scenario || '',
    whatYouWillLearn: Array.isArray(raw.whatYouWillLearn) ? raw.whatYouWillLearn : [],
    requirements: Array.isArray(raw.requirements) ? raw.requirements : [],
    thingsToResearch: Array.isArray(raw.thingsToResearch) ? raw.thingsToResearch : [],
    doneWhen: Array.isArray(raw.doneWhen) ? raw.doneWhen : [],
    readmeAndCleanup: Array.isArray(raw.readmeAndCleanup) ? raw.readmeAndCleanup : [],
    reflect: Array.isArray(raw.reflect) ? raw.reflect : [],
    id: crypto.randomUUID(),
    importedAt: new Date().toISOString().split('T')[0],
    status: 'not_started',
    githubUrl: '',
    personalNotes: '',
    checkedRequirements: [],
    checkedDoneWhen: [],
    checkedCleanup: [],
    reflectionAnswers: {},
  };
}

export function useProjects() {
  const [projects, setProjects] = useState<StoredProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as StoredProject[];
    } catch (err) {
      console.error('Failed to load projects:', err);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (err) {
      console.error('Failed to save projects:', err);
    }
  }, [projects]);

  const importProject = (raw: ImportedProjectJSON): StoredProject => {
    const hydrated = hydrateProject(raw);
    setProjects((prev) => [hydrated, ...prev]);
    return hydrated;
  };

  const loadSampleProject = (): StoredProject => {
    return importProject(SAMPLE_PROJECT);
  };

  const updateProject = (id: string, patch: Partial<StoredProject>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const updateStatus = (id: string, status: ProjectStatus) => {
    updateProject(id, { status });
  };

  const toggleChecklist = (
    id: string,
    field: 'checkedRequirements' | 'checkedDoneWhen' | 'checkedCleanup',
    index: number
  ) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const current = p[field];
        const next = current.includes(index)
          ? current.filter((i) => i !== index)
          : [...current, index];
        const nextStatus: ProjectStatus =
          p.status === 'not_started' && next.length > 0 ? 'in_progress' : p.status;
        return { ...p, [field]: next, status: nextStatus };
      })
    );
  };

  const updateReflection = (id: string, index: number, answer: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, reflectionAnswers: { ...p.reflectionAnswers, [index]: answer } }
          : p
      )
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cloudops-workspace-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (Array.isArray(parsed)) {
          setProjects(parsed as StoredProject[]);
        } else {
          alert('Backup file must contain a JSON array of projects.');
        }
      } catch {
        alert('Could not parse backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return {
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
  };
}
