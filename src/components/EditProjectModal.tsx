import { useState } from 'react';
import type { FormEvent } from 'react';
import { X, Plus, Trash2, Check } from 'lucide-react';
import type { StoredProject } from '../types';

interface EditProjectModalProps {
  creating?: boolean;
  project: StoredProject;
  onClose: () => void;
  onSave: (patch: Partial<StoredProject>) => void;
}

export function EditProjectModal({ project, onClose, onSave, creating }: EditProjectModalProps) {
  const [title, setTitle] = useState(project.title);
  const [category, setCategory] = useState(project.category || 'Cloud');
  const [environment, setEnvironment] = useState(project.environment || '');
  const [estimatedTime, setEstimatedTime] = useState(project.estimatedTime || '');
  const [ramDiskBudget, setRamDiskBudget] = useState(project.ramDiskBudget || '');
  const [localPath, setLocalPath] = useState(project.localPath || '');
  const [tagsText, setTagsText] = useState((project.tags || []).join(', '));
  const [scenario, setScenario] = useState(project.scenario || '');
  const [requirements, setRequirements] = useState<string[]>(project.requirements || []);
  const [checked,setChecked] = useState(project.checkedRequirements)
  const [newReq, setNewReq] = useState('');

  const handleAddRequirement = () => {
    if (!newReq.trim()) return;
    setRequirements((prev) => [...prev, newReq.trim()]);
    setNewReq('');
  };

  const handleRemoveRequirement = (index: number) => {
    setChecked(prev=>prev.filter(i=>i!==index).map(i=>i>index?i-1:i))
    setRequirements((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSave({
      title: title.trim(),
      category: category.trim() || 'Cloud',
      environment: environment.trim() || 'Local Lab',
      estimatedTime: estimatedTime.trim() || 'Unestimated',
      ramDiskBudget: ramDiskBudget.trim() || 'Standard',
      localPath: localPath.trim(),
      tags,
      scenario: scenario.trim(),
      requirements: newReq.trim() ? [...requirements,newReq.trim()] : requirements,
      checkedRequirements: checked,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0a0c10] border border-white/[0.1] shadow-2xl">
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between sticky top-0 bg-[#0a0c10] z-10">
          <h3 className="text-sm font-semibold text-white">{creating?'New project':'Edit project details'}</h3>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs text-zinc-400 mb-1">Project Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Category</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Cloud / DevOps / Fundamentals"
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Environment</label>
              <input
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
                placeholder="Ubuntu VM / WSL2 / Floci / AWS"
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Estimated Time</label>
              <input
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">RAM / Disk Budget</label>
              <input
                value={ramDiskBudget}
                onChange={(e) => setRamDiskBudget(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-100 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-zinc-400 mb-1">
                Local Repo / Lab Folder Path
              </label>
              <input
                value={localPath}
                onChange={(e) => setLocalPath(e.target.value)}
                placeholder="e.g. ~/labs/01-systemd-hardening or D:\Labs\project-01"
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] font-mono text-xs text-sky-300 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-zinc-400 mb-1">Tags (comma-separated)</label>
              <input
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="F2, F9, Linux, systemd"
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/[0.09] font-mono text-xs text-zinc-200 focus:outline-none focus:border-sky-400/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-zinc-400 mb-1">Scenario</label>
              <textarea
                rows={3}
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className="w-full p-3 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 focus:outline-none focus:border-sky-400/50"
              />
            </div>
          </div>

          {/* Requirements Editor */}
          <div className="space-y-2 pt-2 border-t border-white/[0.08]">
            <label className="block text-xs font-medium text-zinc-300">
              Requirements ({requirements.length})
            </label>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {requirements.map((req, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/40 border border-white/[0.07] text-xs text-zinc-300"
                >
                  <span className="truncate">{req}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveRequirement(idx)}
                    className="text-zinc-500 hover:text-red-400 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newReq}
                onChange={(e) => setNewReq(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddRequirement();
                  }
                }}
                placeholder="Add another requirement..."
                className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/[0.09] text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-400/50"
              />
              <button
                type="button"
                onClick={handleAddRequirement}
                className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.09] text-xs text-zinc-200 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs text-zinc-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              {creating?'Create project':'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
