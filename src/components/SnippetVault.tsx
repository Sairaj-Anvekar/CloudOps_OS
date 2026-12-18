import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Terminal,
  Plus,
  Search,
  Copy,
  Check,
  Trash2,
  X,
  Sparkles,
  Code2,
} from 'lucide-react';
import type { SnippetEntry } from '../types';

interface SnippetVaultProps {
  snippets: SnippetEntry[];
  onAddSnippet: (entry: Omit<SnippetEntry, 'id' | 'createdAt'>) => void;
  onLoadStarterPack: () => void;
  onDeleteSnippet: (id: string) => void;
}

const CATEGORIES = ['Linux', 'Networking', 'AWS CLI', 'Docker', 'Terraform', 'Git', 'Other'];

export function SnippetVault({
  snippets,
  onAddSnippet,
  onLoadStarterPack,
  onDeleteSnippet,
}: SnippetVaultProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [command, setCommand] = useState('');
  const [notes, setNotes] = useState('');
  const [tagsText, setTagsText] = useState('');

  const filtered = snippets.filter((s) => {
    if (categoryFilter !== 'ALL' && s.category !== categoryFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const hit =
        s.title.toLowerCase().includes(q) ||
        s.command.toLowerCase().includes(q) ||
        s.notes.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      if (!hit) return false;
    }
    return true;
  });

  const handleCopy = (id: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !command.trim()) return;

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAddSnippet({
      title: title.trim(),
      category,
      command: command.trim(),
      notes: notes.trim(),
      tags: parsedTags,
    });

    setTitle('');
    setCategory(CATEGORIES[0]);
    setCommand('');
    setNotes('');
    setTagsText('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-[11px] font-mono text-emerald-300 mb-3">
            <Terminal className="w-3 h-3" />
            REUSABLE OPS COMMANDS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Command & Snippet Vault
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Save verified Linux, AWS CLI, Docker, and troubleshooting one-liners for instant reuse.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          New Snippet
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search commands, flags, or tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/50 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['ALL', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-white/[0.1] text-white border border-white/[0.12]'
                  : 'bg-white/[0.02] text-zinc-400 border border-white/[0.06] hover:text-zinc-200'
              }`}
            >
              {cat === 'ALL' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State OR Snippets Grid */}
      {snippets.length === 0 ? (
        <div className="glass-card rounded-3xl p-14 text-center space-y-5 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-sky-500/10 border border-emerald-400/25 flex items-center justify-center text-emerald-400 mx-auto">
            <Code2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-white">Your Vault is Empty</h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              Add commands as you learn them in your labs, or load a small starter pack of essential Linux, networking, and AWS CLI commands.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Add First Snippet
            </button>
            <button
              onClick={onLoadStarterPack}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 text-xs font-medium cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Load Starter Pack
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 relative overflow-hidden"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-0.5">{item.title}</h3>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm(`Delete "${item.title}"?`)) {
                        onDeleteSnippet(item.id);
                      }
                    }}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    title="Delete snippet"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Terminal Command Box */}
                <div className="relative group rounded-xl bg-black/70 border border-white/[0.08] p-3.5 pr-12">
                  <pre className="font-mono text-xs text-sky-300 overflow-x-auto whitespace-pre-wrap break-all">
                    {item.command}
                  </pre>
                  <button
                    onClick={() => handleCopy(item.id, item.command)}
                    className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.08] text-zinc-300 transition-colors cursor-pointer"
                    title="Copy command"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {item.notes && (
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.notes}</p>
                )}
              </div>

              {item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-zinc-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Snippet Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#0a0c10] border border-white/[0.1] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Save Command Snippet</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-500 hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Title *</label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Check Disk Usage"
                    className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c} className="bg-zinc-950">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Command / Snippet *</label>
                <textarea
                  required
                  rows={3}
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="df -hT"
                  className="w-full p-3 rounded-xl bg-black/60 border border-white/[0.09] font-mono text-xs text-sky-300 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">When to use it</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Short explanation of flags or gotchas..."
                  className="w-full p-3 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Tags (comma-separated)</label>
                <input
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="F2, storage, troubleshooting"
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs text-zinc-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold cursor-pointer"
                >
                  Save Snippet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
