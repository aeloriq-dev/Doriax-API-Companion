import React from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  RefreshCw,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ChangelogEntry, CodeLanguage, UiLanguage, UpdateTag } from '../types/api';
import { UPDATE_TAG_FILTERS, UPDATE_TAG_STYLES, UiStrings } from '../data/categories';
import { filterChangelog } from '../utils/updates';

interface UpdatesHubProps {
  entries: ChangelogEntry[];
  uiLanguage: UiLanguage;
  strings: UiStrings;
  codeLanguage: CodeLanguage;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  onCopy: (code: string, lang: CodeLanguage) => void;
  copiedLang: CodeLanguage | null;
  onOpenImport: (initialTab?: 'paste' | 'sync') => void;
  onJumpToApi: (apiId: string) => void;
  compact?: boolean;
}

export function UpdatesHub({
  entries,
  uiLanguage,
  strings,
  codeLanguage,
  onChangeCodeLanguage,
  onCopy,
  copiedLang,
  onOpenImport,
  onJumpToApi,
  compact = false,
}: UpdatesHubProps) {
  const [selectedTag, setSelectedTag] = React.useState<'all' | UpdateTag>('all');
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(
    () => filterChangelog(entries, selectedTag, query),
    [entries, selectedTag, query]
  );

  const getTagLabel = (tag: UpdateTag): string => {
    const match = UPDATE_TAG_FILTERS.find((f) => f.key === tag);
    return match ? match.label[uiLanguage] : tag;
  };

  return (
    <main
      data-testid="updates-hub"
      className={`flex-1 w-full mx-auto ${
        compact ? 'max-w-[420px] px-3 py-4 space-y-4' : 'max-w-5xl px-4 lg:px-6 py-6 space-y-6'
      }`}
    >
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="space-y-1.5 max-w-2xl">
          <h1
            className={`${
              compact ? 'text-xl' : 'text-2xl'
            } font-semibold tracking-tight text-white`}
          >
            {strings.updatesHeading}
          </h1>
          <p className="text-[13.5px] leading-relaxed text-slate-400">
            {strings.updatesSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenImport('sync')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#161B22] border border-slate-700/80 text-slate-200 hover:text-white hover:border-slate-600 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>{strings.checkForUpdates}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenImport('paste')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{strings.importUpdatePack}</span>
          </button>
        </div>
      </div>

      {/* Search & Version/Tag Filters */}
      <div className="space-y-3">
        <div className="relative max-w-lg">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.searchPlaceholder}
            aria-label={strings.searchPlaceholder}
            className="w-full rounded-lg bg-[#161B22] border border-slate-800 pl-9 pr-8 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full">
            {UPDATE_TAG_FILTERS.map((f) => {
              const active = selectedTag === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setSelectedTag(f.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? f.key === 'breaking'
                        ? 'bg-[#F97316] text-white'
                        : f.key === 'feature'
                          ? 'bg-[#10B981] text-slate-950 font-semibold'
                          : 'bg-[#3B82F6] text-white'
                      : 'bg-[#161B22] text-slate-400 hover:text-slate-100 border border-slate-800'
                  }`}
                >
                  {f.label[uiLanguage]}
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Migration snippet language"
            className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#161B22] border border-slate-800 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={codeLanguage === 'lua'}
              onClick={() => onChangeCodeLanguage('lua')}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded transition-colors ${
                codeLanguage === 'lua' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Lua
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codeLanguage === 'cpp'}
              onClick={() => onChangeCodeLanguage('cpp')}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded transition-colors ${
                codeLanguage === 'cpp' ? 'bg-[#F97316] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              C++
            </button>
          </div>
        </div>
      </div>

      {/* Changelog Feed */}
      {filtered.length === 0 ? (
        <div className="p-8 text-center rounded-xl bg-[#161B22] border border-slate-800 space-y-3">
          <p className="text-sm font-semibold text-white">{strings.noUpdatesTitle}</p>
          <p className="text-xs text-slate-400">{strings.noUpdatesBody}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag('all');
              setQuery('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{strings.clearFilters}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4" data-testid="changelog-list">
          {filtered.map((item) => {
            const summary = uiLanguage === 'ml' ? item.whatChanged.ml : item.whatChanged.en;
            const note = item.notes
              ? uiLanguage === 'ml'
                ? item.notes.ml
                : item.notes.en
              : '';
            const oldCode = item.oldApi
              ? codeLanguage === 'lua'
                ? item.oldApi.luaCode
                : item.oldApi.cppCode
              : '';
            const newCode = item.newApi
              ? codeLanguage === 'lua'
                ? item.newApi.luaCode
                : item.newApi.cppCode
              : '';
            const hasMigration = Boolean(oldCode && newCode);

            return (
              <article
                key={item.id}
                className={`${
                  compact ? 'p-4' : 'p-5 lg:p-6'
                } rounded-xl bg-[#161B22] border border-slate-800/90 space-y-4`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span className="font-mono font-medium text-slate-200 tabular-nums">
                        {item.version}
                      </span>
                      {item.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.date}</span>
                        </>
                      )}
                      {item.source === 'imported' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#FDBA74] font-medium">{strings.importedBadge}</span>
                        </>
                      )}
                    </div>

                    <h2 className="text-base sm:text-[17px] font-semibold text-white leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded border ${UPDATE_TAG_STYLES[tag]}`}
                      >
                        {getTagLabel(tag)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* What changed */}
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold text-slate-300">{strings.whatChanged}</h3>
                  <p className="text-[14px] leading-relaxed text-slate-300 max-w-[76ch]">
                    {summary}
                  </p>
                </div>

                {/* Old vs New API migration diff */}
                {hasMigration && (
                  <div
                    className={`grid grid-cols-1 ${
                      compact ? '' : 'md:grid-cols-2'
                    } gap-3 pt-1`}
                  >
                    <div className="rounded-lg bg-[#0D1117] border border-rose-500/20 overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-rose-500/10 border-b border-rose-500/20">
                        <span className="text-[11px] font-mono font-medium text-rose-300">
                          {strings.oldApiLabel} ({codeLanguage === 'lua' ? 'Lua' : 'C++'})
                        </span>
                      </div>
                      <pre className="p-3 overflow-x-auto text-[12px] leading-relaxed font-mono text-slate-300">
                        <code>{oldCode}</code>
                      </pre>
                    </div>

                    <div className="rounded-lg bg-[#0D1117] border border-emerald-500/25 overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-emerald-500/10 border-b border-emerald-500/20">
                        <span className="text-[11px] font-mono font-medium text-emerald-300">
                          {strings.newApiLabel} ({codeLanguage === 'lua' ? 'Lua' : 'C++'})
                        </span>
                        <button
                          type="button"
                          onClick={() => onCopy(newCode, codeLanguage)}
                          aria-label={`${strings.copyCode} ${strings.newApiLabel}`}
                          className="inline-flex items-center gap-1 text-[11px] text-emerald-200 hover:text-white transition-colors"
                        >
                          {copiedLang === codeLanguage ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{strings.copyCode}</span>
                        </button>
                      </div>
                      <pre className="p-3 overflow-x-auto text-[12px] leading-relaxed font-mono text-slate-200">
                        <code>{newCode}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {note && (
                  <p className="text-xs text-slate-400 pt-1 border-t border-slate-800/70">
                    {note}
                  </p>
                )}

                {item.relatedApiId && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onJumpToApi(item.relatedApiId!)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:text-white transition-colors"
                    >
                      <span>{strings.viewRelatedApi}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
