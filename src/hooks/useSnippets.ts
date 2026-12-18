import { useState, useEffect } from 'react';
import type { SnippetEntry } from '../types';

const SNIPPETS_KEY = 'cloudops_os_snippets_v1';

const STARTER_SNIPPETS: Omit<SnippetEntry, 'id' | 'createdAt'>[] = [
  {
    title: 'Inspect Listening Ports & Processes',
    category: 'Networking',
    command: 'sudo ss -tulpn',
    notes: 'Lists all active TCP/UDP listening sockets along with the owning PID and process name.',
    tags: ['F4', 'linux', 'ports', 'troubleshooting'],
  },
  {
    title: 'Follow Live systemd Service Logs',
    category: 'Linux',
    command: 'sudo journalctl -u <service-name> -f --since "10 minutes ago"',
    notes: 'Streams recent logs for a specific systemd unit in real time.',
    tags: ['F2', 'systemd', 'logs'],
  },
  {
    title: 'Verify Active AWS CLI Identity',
    category: 'AWS CLI',
    command: 'aws sts get-caller-identity',
    notes: 'Confirms which IAM user or role your terminal is currently authenticated as before running changes.',
    tags: ['C4', 'C6', 'iam', 'aws'],
  },
];

export function useSnippets() {
  const [snippets, setSnippets] = useState<SnippetEntry[]>(() => {
    try {
      const saved = localStorage.getItem(SNIPPETS_KEY);
      if (saved) return JSON.parse(saved) as SnippetEntry[];
    } catch (err) {
      console.error('Failed to load snippets:', err);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(SNIPPETS_KEY, JSON.stringify(snippets));
    } catch (err) {
      console.error('Failed to save snippets:', err);
    }
  }, [snippets]);

  const addSnippet = (entry: Omit<SnippetEntry, 'id' | 'createdAt'>) => {
    const created: SnippetEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setSnippets((prev) => [created, ...prev]);
  };

  const loadStarterPack = () => {
    const today = new Date().toISOString().split('T')[0];
    const hydrated: SnippetEntry[] = STARTER_SNIPPETS.map((s) => ({
      ...s,
      id: crypto.randomUUID(),
      createdAt: today,
    }));
    setSnippets((prev) => [...hydrated, ...prev]);
  };

  const deleteSnippet = (id: string) => {
    setSnippets((prev) => prev.filter((s) => s.id !== id));
  };

  const replaceSnippets = (next: SnippetEntry[]) => {
    setSnippets(next);
  };

  return {
    snippets,
    addSnippet,
    loadStarterPack,
    deleteSnippet,
    replaceSnippets,
  };
}
