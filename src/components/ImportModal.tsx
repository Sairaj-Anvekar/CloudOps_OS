import { useState, useRef } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { X, Upload, FileJson, Copy, Check, Code2 } from 'lucide-react';
import type { ImportedProjectJSON } from '../types';

interface ImportModalProps {
  onClose: () => void;
  onImport: (project: ImportedProjectJSON) => void;
}

const CLAUDE_PROMPT_TEMPLATE = `Output this project as a valid JSON object matching this exact schema (no markdown commentary outside the JSON):
{
  "title": "Short clear project title",
  "category": "Cloud | DevOps | Fundamentals",
  "tags": ["F2", "C3", "AWS"],
  "estimatedTime": "4-6 hours",
  "environment": "Ubuntu VM / WSL2 / Floci / AWS",
  "ramDiskBudget": "2 GB RAM, 4 GB Disk",
  "scenario": "Realistic engineering scenario and why it matters",
  "whatYouWillLearn": ["Concept 1", "Concept 2"],
  "requirements": ["Requirement 1", "Requirement 2"],
  "thingsToResearch": [
    { "topic": "Required concept", "required": true },
    { "topic": "Optional choice", "required": false }
  ],
  "doneWhen": ["Verifiable check 1", "Verifiable check 2"],
  "readmeAndCleanup": ["README requirement", "Cleanup / cost warning"],
  "reflect": ["Reflection question 1", "Reflection question 2"]
}`;

export function ImportModal({ onClose, onImport }: ImportModalProps) {
  const [mode, setMode] = useState<'upload' | 'paste'>('upload');
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseAndSubmit = (rawString: string) => {
    setError(null);
    try {
      const cleaned = rawString
        .trim()
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/, '');
      const parsed = JSON.parse(cleaned) as ImportedProjectJSON;
      if (!parsed || typeof parsed !== 'object' || typeof parsed.title !== 'string' || !parsed.title.trim()) {
        setError('JSON must be an object containing at least a "title" field.');
        return;
      }
      const stringFields = ['scenario','category','estimatedTime','environment','ramDiskBudget'] as const;
      const listFields = ['tags','requirements','whatYouWillLearn','reflect','readmeAndCleanup','doneWhen'] as const;
      for (const key of stringFields) {
        if (key in parsed && typeof parsed[key] !== 'string') return setError(key+' must be text.')
      }
      for (const key of listFields) {
        if (key in parsed && (!Array.isArray(parsed[key]) || parsed[key].some(item=>typeof item!=='string'))) return setError(key+' must be an array of text entries.')
      }
      if ('thingsToResearch' in parsed && (!Array.isArray(parsed.thingsToResearch) ||
        parsed.thingsToResearch.some(r=>!r || typeof r.topic!=='string' || typeof r.required!=='boolean'))) {
        return setError('Each research item needs a topic and a true or false required field.')
      }
      onImport(parsed);
      onClose();
    } catch {
      setError('Invalid JSON syntax. Please check the file or pasted text.');
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      parseAndSubmit(String(e.target?.result || ''));
    };
    reader.readAsText(file);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(CLAUDE_PROMPT_TEMPLATE);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <FileJson className="w-4 h-4"/>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">Import Project JSON</h3>
              <p className="text-xs text-zinc-500">Drop a project file or paste your assignment</p>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 cursor-pointer">
            <X className="w-5 h-5"/>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Mode Switcher + Copy Claude Prompt */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex p-1 rounded-lg bg-zinc-900 border border-zinc-800">
              <button
                onClick={() => { setMode('upload'); setError(null); }}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'upload' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Upload File
              </button>
              <button
                onClick={() => { setMode('paste'); setError(null); }}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'paste' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Paste JSON
              </button>
            </div>

            <button
              onClick={copyPrompt}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-sky-400 transition-colors cursor-pointer"
            >
              {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400"/> : <Copy className="w-3.5 h-3.5"/>}
              {copiedPrompt ? 'Copied Schema!' : 'Copy JSON schema'}
            </button>
          </div>

          {mode === 'upload' ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-10 rounded-xl border-2 border-dashed text-center transition-colors cursor-pointer ${
                isDragging
                  ? 'border-sky-400 bg-sky-500/10'
                  : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/70'
              }`}
            >
              <Upload className="w-8 h-8 text-zinc-400 mx-auto mb-3"/>
              <p className="text-sm font-medium text-zinc-200">
                Drop your <span className="font-mono text-sky-400">.json</span> project file here
              </p>
              <p className="text-xs text-zinc-500 mt-1">or click to browse from your computer</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={onFileChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <textarea
                rows={10}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                placeholder='{ "title": "My Cloud Project", "scenario": "..." }'
                className="w-full p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-sky-500/50"
              />
              <button
                onClick={() => parseAndSubmit(jsonText)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Code2 className="w-4 h-4"/>
                Create Project Workspace
              </button>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
