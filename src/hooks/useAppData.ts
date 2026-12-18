import { useState, useEffect } from 'react';
import type { AppData, CoreStatus, LaterDepthStatus, ProfileData, ProgressNote, ProjectEntry } from '../types';
import { initialData } from '../data/initialData';

const STORAGE_KEY = 'cloud_portfolio_os_v1';

export function useAppData() {
  const [data, setData] = useState<AppData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as AppData;
      }
    } catch (err) {
      console.error('Failed to load saved data, falling back to defaults:', err);
    }
    return initialData;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Failed to save data to localStorage:', err);
    }
  }, [data]);

  const updateTopicCoreStatus = (topicId: string, status: CoreStatus) => {
    setData((prev) => ({
      ...prev,
      topics: prev.topics.map((t) =>
        t.id === topicId ? { ...t, coreStatus: status } : t
      ),
    }));
  };

  const updateTopicLaterDepthStatus = (topicId: string, status: LaterDepthStatus) => {
    setData((prev) => ({
      ...prev,
      topics: prev.topics.map((t) =>
        t.id === topicId ? { ...t, laterDepthStatus: status } : t
      ),
    }));
  };

  const addProject = (project: Omit<ProjectEntry, 'id'>) => {
    const newProject: ProjectEntry = {
      ...project,
      id: crypto.randomUUID(),
    };
    setData((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
      progressNote: {
        ...prev.progressNote,
        projectsDone: prev.projects.length + 1,
      },
    }));
  };

  const deleteProject = (projectId: string) => {
    setData((prev) => {
      const updated = prev.projects.filter((p) => p.id !== projectId);
      return {
        ...prev,
        projects: updated,
        progressNote: {
          ...prev.progressNote,
          projectsDone: updated.length,
        },
      };
    });
  };

  const updateProgressNote = (note: ProgressNote) => {
    setData((prev) => ({ ...prev, progressNote: note }));
  };

  const updateProfile = (profile: ProfileData) => {
    setData((prev) => ({ ...prev, profile }));
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cloud-portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string) as AppData;
        if (parsed.topics && parsed.profile && parsed.projects) {
          setData(parsed);
        } else {
          alert('Invalid backup file format.');
        }
      } catch {
        alert('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const resetData = () => {
    if (window.confirm('Reset all topics, projects, and notes back to initial defaults?')) {
      setData(initialData);
    }
  };

  return {
    data,
    updateTopicCoreStatus,
    updateTopicLaterDepthStatus,
    addProject,
    deleteProject,
    updateProgressNote,
    updateProfile,
    exportData,
    importData,
    resetData,
  };
}
