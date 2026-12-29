import React from 'react';
import { X, Upload, Link2, Trash2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { ApiEntry, ChangelogEntry } from '../types/api';
import { parseUpdatePack } from '../utils/updates';

interface ImportModalProps {
  open: boolean;
  initialTab?: 'paste' | 'sync';
  onClose: () => void;
  onImportPack: (entries: ApiEntry[], changelog: ChangelogEntry[]) => void;
  importedCount: number;
  importedChangelogCount: number;
  onClearImported: () => void;
}

const ALLOWED_SYNC_HOSTS = new Set(['api.github.com', 'raw.githubusercontent.com']);
const MAX_REMOTE_BYTES = 1_500_000;

const SAMPLE_UPDATE_PACK = `{
  "version": "v0.10",
  "changelog": [
    {
      "version": "v0.10",
      "title": "NavMesh3D Dynamic Pathfinding",
      "date": "Upcoming",
      "tags": ["upcoming", "feature"],
      "whatChanged": "Adds real-time Jolt terrain NavMesh baking and crowd avoidance for AI agents.",
      "oldApi": {
        "luaCode": "-- Manual waypoint array steering\\nlocal wp = waypoints[idx]",
        "cppCode": "// Manual waypoint array steering\\nVector3 wp = waypoints[idx];"
      },
      "newApi": {
        "luaCode": "local nav = NavMesh3D(self.scene)\\nnav:bake()\\nlocal path = nav:findPath(startPos, goalPos)",
        "cppCode": "NavMesh3D nav(&scene);\\nnav.bake();\\nauto path = nav.findPath(startPos, goalPos);"
      },
      "relatedApiId": "custom-navmesh3d-0"
    }
  ],
  "entries": [
    {
      "name": "NavMesh3D",
      "signature": "NavMesh3D(scene)",
      "category": "3d-physics",
      "isNewInV09": false,
      "whatItIs": "Dynamic 3D navigation mesh generator for AI pathfinding over terrains and static geometry.",
      "whereToUse": ["Lua Script", "C++ Script", "3D Scene"],
      "howToUse": [
        "Attach NavMesh3D to a scene and configure agent radius/height.",
        "Call bake() after loading terrain or moving large obstacles.",
        "Query paths at runtime with findPath(startPos, goalPos)."
      ],
      "luaCode": "local nav = NavMesh3D(self.scene)\\nnav:setAgentRadius(0.4)\\nnav:bake()\\nlocal path = nav:findPath(startPos, goalPos)",
      "cppCode": "NavMesh3D nav(&scene);\\nnav.setAgentRadius(0.4f);\\nnav.bake();\\nauto path = nav.findPath(startPos, goalPos);",
      "parameters": [
        { "name": "agentRadius", "type": "float", "defaultValue": "0.4", "meaning": "Minimum walkable clearance around obstacles." }
      ]
    }
  ]
}`;

export function ImportModal({
  open,
  initialTab = 'paste',
  onClose,
  onImportPack,
  importedCount,
  importedChangelogCount,
  onClearImported,
}: ImportModalProps) {
  const [tab, setTab] = React.useState<'paste' | 'sync'>(initialTab);
  const [rawText, setRawText] = React.useState('');
  const [remoteUrl, setRemoteUrl] = React.useState(
    'https://api.github.com/repos/doriaxengine/doriax/releases'
  );
  const [status, setStatus] = React.useState<{ type: 'ok' | 'error'; message: string } | null>(null);
  const [syncing, setSyncing] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) {
      setTab(initialTab);
      setStatus(null);
    }
  }, [open, initialTab]);

  if (!open) return null;

  const totalCustom = importedCount + importedChangelogCount;

  const handleParseAndImport = (content: string) => {
    const result = parseUpdatePack(content);
    if (result.entries.length === 0 && result.changelog.length === 0) {
      setStatus({
        type: 'error',
        message: result.warnings[0] || 'No valid API or changelog entries could be parsed.',
      });
      return;
    }

    onImportPack(result.entries, result.changelog);
    const parts: string[] = [];
    if (result.entries.length > 0) parts.push(`${result.entries.length} API`);
    if (result.changelog.length > 0) parts.push(`${result.changelog.length} changelog`);
    setStatus({
      type: 'ok',
      message: `Merged ${parts.join(' + ')} ${
        result.entries.length + result.changelog.length === 1 ? 'entry' : 'entries'
      } (${result.format}). Saved bookmarks preserved.${
        result.warnings.length ? ` ${result.warnings[0]}` : ''
      }`,
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setRawText(text);
      handleParseAndImport(text);
    };
    reader.readAsText(file);
  };

  const handleSyncRemote = async (event: React.FormEvent) => {
    event.preventDefault();
    const raw = remoteUrl.trim();
    if (!raw) {
      setStatus({
        type: 'error',
        message: 'Enter an HTTPS GitHub Releases API or raw.githubusercontent.com URL.',
      });
      return;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(raw);
    } catch {
      setStatus({
        type: 'error',
        message: 'Invalid URL format. Paste a JSON/Markdown file or use an HTTPS GitHub URL.',
      });
      return;
    }

    if (parsedUrl.protocol !== 'https:' || !ALLOWED_SYNC_HOSTS.has(parsedUrl.hostname)) {
      setStatus({
        type: 'error',
        message:
          'Direct browser sync supports HTTPS URLs from api.github.com and raw.githubusercontent.com. For other hosts, download and import the file.',
      });
      return;
    }

    setSyncing(true);
    setStatus(null);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(parsedUrl.toString(), {
        signal: controller.signal,
        headers: { Accept: 'application/json, text/plain, text/markdown' },
      });
      if (!res.ok) {
        setStatus({
          type: 'error',
          message: `Remote source returned HTTP ${res.status}. Built-in offline v0.9 dataset remains active.`,
        });
        return;
      }
      const text = await res.text();
      if (text.length > MAX_REMOTE_BYTES) {
        setStatus({
          type: 'error',
          message: 'Remote snapshot exceeds the 1.5 MB client safety limit.',
        });
        return;
      }
      handleParseAndImport(text);
    } catch {
      setStatus({
        type: 'error',
        message:
          'Offline or remote CORS blocked. Built-in v0.9 dataset stays active — you can still upload a .json or .md file under Paste / File.',
      });
    } finally {
      window.clearTimeout(timer);
      setSyncing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-[#161B22] border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div>
            <h2 id="import-modal-title" className="text-base font-semibold text-white">
              Docs Sync &amp; Update Pack Import
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Merge future v0.10+ APIs and release notes from JSON, Markdown, HTML, or GitHub Releases (CC BY 4.0).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close import dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-4 flex items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-lg bg-[#0F172A] border border-slate-800">
            <button
              type="button"
              onClick={() => setTab('paste')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === 'paste' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Paste / File
            </button>
            <button
              type="button"
              onClick={() => setTab('sync')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === 'sync' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              GitHub Sync
            </button>
          </div>

          {totalCustom > 0 && (
            <button
              type="button"
              onClick={() => {
                onClearImported();
                setStatus({
                  type: 'ok',
                  message: 'Cleared imported updates. Built-in v0.9 dataset and bookmarks kept.',
                });
              }}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-300 transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset ({totalCustom})</span>
            </button>
          )}
        </div>

        <div className="p-5 space-y-4">
          {tab === 'paste' ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="docs-snapshot-input" className="text-xs font-medium text-slate-300">
                  Update Pack JSON, API snapshot, Markdown, or HTML
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRawText(SAMPLE_UPDATE_PACK)}
                    className="text-xs text-[#93C5FD] hover:underline"
                  >
                    Load sample v0.10 pack
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload file</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,.md,.markdown,.html,.htm,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>

              <textarea
                id="docs-snapshot-input"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={7}
                placeholder='Paste v0.10+ Update Pack JSON, API snapshot array, "## Heading" Markdown, or HTML docs...'
                className="w-full rounded-lg bg-[#0D1117] border border-slate-800 p-3 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none resize-y"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleParseAndImport(rawText)}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg transition-colors"
                >
                  Import snapshot
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleSyncRemote} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="docs-remote-url" className="text-xs font-medium text-slate-300">
                  GitHub Releases API, GitHub Raw, or docs.doriax.org URL
                </label>
                <div className="relative">
                  <Link2 className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="docs-remote-url"
                    type="url"
                    value={remoteUrl}
                    onChange={(e) => setRemoteUrl(e.target.value)}
                    placeholder="https://api.github.com/repos/doriaxengine/doriax/releases"
                    className="w-full rounded-lg bg-[#0D1117] border border-slate-800 pl-9 pr-3 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() =>
                      setRemoteUrl('https://api.github.com/repos/doriaxengine/doriax/releases')
                    }
                    className="text-[#93C5FD] hover:underline"
                  >
                    Use GitHub Releases
                  </button>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setRemoteUrl(
                        'https://raw.githubusercontent.com/doriaxengine/doriax-docs/main/README.md'
                      )
                    }
                    className="text-[#93C5FD] hover:underline"
                  >
                    Use doriax-docs Raw
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Direct client-side HTTPS fetch with zero backend proxy; falls back gracefully to the built-in offline dataset.
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={syncing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 rounded-lg transition-colors"
                >
                  {syncing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Sync now</span>
                </button>
              </div>
            </form>
          )}

          {status && (
            <div
              className={`flex items-start gap-2 rounded-lg p-3 text-xs border ${
                status.type === 'ok'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
              }`}
            >
              {status.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              )}
              <span>{status.message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
