import React from 'react';
import { Bookmark, BookmarkCheck, AlertTriangle } from 'lucide-react';
import { ApiEntry, CodeLanguage, UiLanguage } from '../types/api';
import { CATEGORIES, CONTEXT_BADGE_STYLES, UiStrings } from '../data/categories';
import { CodeBlock } from './CodeBlock';

interface ApiCardProps {
  entry: ApiEntry;
  uiLanguage: UiLanguage;
  strings: UiStrings;
  codeLanguage: CodeLanguage;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  splitCodeView: boolean;
  onToggleSplitView: () => void;
  onCopy: (code: string, lang: CodeLanguage) => void;
  copiedLang: CodeLanguage | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  compact?: boolean;
}

export function ApiCard({
  entry,
  uiLanguage,
  strings,
  codeLanguage,
  onChangeCodeLanguage,
  splitCodeView,
  onToggleSplitView,
  onCopy,
  copiedLang,
  isSaved,
  onToggleSave,
  compact = false,
}: ApiCardProps) {
  const categoryMeta = CATEGORIES.find((c) => c.id === entry.category);
  const categoryLabel =
    uiLanguage === 'ml'
      ? categoryMeta?.label.ml ?? entry.category
      : categoryMeta?.label.en ?? entry.category;

  // Strict language isolation: prose switches between built-in EN/ML; identifiers/types/code NEVER translate.
  const useBuiltInMl = uiLanguage === 'ml';

  const whatItIs = useBuiltInMl ? entry.whatItIs.ml : entry.whatItIs.en;
  const whereNote = entry.whereNote
    ? useBuiltInMl
      ? entry.whereNote.ml
      : entry.whereNote.en
    : '';
  const howToUse = useBuiltInMl ? entry.howToUse.ml : entry.howToUse.en;
  const notes = entry.notes
    ? useBuiltInMl
      ? entry.notes.ml
      : entry.notes.en
    : '';

  const deprecationText = entry.deprecationNote
    ? useBuiltInMl
      ? entry.deprecationNote.ml
      : entry.deprecationNote.en
    : '';

  const includedItems = entry.includedItems?.filter(Boolean) ?? [];

  return (
    <article
      data-testid="api-detail-card"
      className={`${
        compact ? 'p-4 space-y-5' : 'p-6 lg:p-8 space-y-7'
      } bg-[#161B22] border border-slate-800/90 rounded-xl`}
    >
      {/* Header */}
      <header className="space-y-2.5 pb-5 border-b border-slate-800/80">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span>{categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{entry.kind}</span>
              </span>
              {entry.header && (
                <span className={`font-mono text-slate-300 ${compact ? 'basis-full' : 'inline-flex items-center gap-2'}`}>
                  {!compact && <span aria-hidden="true" className="text-slate-400 font-sans">·</span>}
                  <span>{entry.header}</span>
                </span>
              )}
              {entry.isNewInV09 && (
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-[#10B981]">
                  {!compact && <span aria-hidden="true" className="text-slate-400 font-normal">·</span>}
                  <span>{strings.newInV09}</span>
                </span>
              )}
              {entry.source === 'imported' && (
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-[#FDBA74]">
                  {!compact && <span aria-hidden="true" className="text-slate-400 font-normal">·</span>}
                  <span>{strings.importedBadge}</span>
                </span>
              )}
            </div>

            <h2
              className={`${
                compact ? 'text-xl' : 'text-2xl lg:text-[26px]'
              } font-semibold tracking-tight text-white leading-tight break-words`}
            >
              {entry.name}
            </h2>

            <p className="font-mono text-xs sm:text-[13px] text-[#93C5FD] break-words">
              {entry.signature}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(entry.id)}
            aria-label={isSaved ? strings.bookmarkRemove : strings.bookmarkAdd}
            title={isSaved ? strings.bookmarkRemove : strings.bookmarkAdd}
            className={`p-2 rounded-lg border transition-colors shrink-0 ${
              isSaved
                ? 'bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[#93C5FD]'
                : 'bg-[#0F172A] border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700'
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Deprecation warning (strict zero-space if empty) */}
      {deprecationText && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-sm text-amber-200">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
          <p>{deprecationText}</p>
        </div>
      )}

      {/* 1. What it is / What's included ("Enthokke und") */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-100">{strings.whatItIs}</h3>
        <p className="text-[14.5px] leading-[1.65] text-slate-300 max-w-[72ch]">{whatItIs}</p>

        {includedItems.length > 0 && (
          <div className="pt-1 text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span className="font-medium text-slate-300">{strings.whatsIncluded}:</span>
            {includedItems.map((item, idx) => (
              <React.Fragment key={item}>
                <code className="font-mono text-slate-200">{item}</code>
                {idx < includedItems.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </section>

      {/* 2. Where to use ("Evide upayogikkanam") */}
      <section className="space-y-2.5">
        <h3 className="text-sm font-semibold text-slate-100">{strings.whereToUse}</h3>
        <div className="flex flex-wrap gap-2">
          {entry.whereToUse.map((ctx) => (
            <span
              key={ctx}
              className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${
                CONTEXT_BADGE_STYLES[ctx] ?? 'bg-slate-800 text-slate-200 border-slate-700'
              }`}
            >
              {ctx}
            </span>
          ))}
        </div>
        {whereNote && <p className="text-xs leading-relaxed text-slate-400 pt-0.5">{whereNote}</p>}
      </section>

      {/* 3. Dual Language Code Toggle + Snippet Box */}
      <section className="space-y-2.5">
        <CodeBlock
          luaCode={entry.luaCode}
          cppCode={entry.cppCode}
          activeLang={codeLanguage}
          onChangeLang={onChangeCodeLanguage}
          splitView={splitCodeView}
          onToggleSplit={onToggleSplitView}
          onCopy={onCopy}
          copiedLang={copiedLang}
          strings={strings}
          compact={compact}
        />
      </section>

      {/* 4. How to use ("Engane upayogikkanam") */}
      {howToUse.length > 0 && (
        <section className="space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-100">{strings.howToUse}</h3>
          <ol className="space-y-2 text-[14px] leading-[1.6] text-slate-300">
            {howToUse.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs text-slate-500 mt-1 tabular-nums shrink-0 w-4">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 5. Parameter Meanings Table */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-100">{strings.parameters}</h3>
        {entry.parameters.length === 0 ? (
          <p className="text-xs text-slate-400">{strings.noParametersNote}</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-800/90">
            <table className="w-full text-left border-collapse min-w-[320px]">
              <thead>
                <tr className="bg-[#0F172A]/90 text-xs font-medium text-slate-400 border-b border-slate-800">
                  <th className="py-2.5 px-3 whitespace-nowrap">{strings.paramName}</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">{strings.paramType}</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">{strings.paramDefault}</th>
                  <th className="py-2.5 px-3">{strings.paramMeaning}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-[13px]">
                {entry.parameters.map((param) => {
                  const meaning = useBuiltInMl ? param.meaning.ml : param.meaning.en;
                  return (
                    <tr key={param.name} className="hover:bg-slate-800/25 transition-colors">
                      <td className="py-2.5 px-3 font-mono text-[#93C5FD] align-top whitespace-nowrap">
                        {param.name}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#FDBA74] align-top whitespace-nowrap">
                        {param.type}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-400 align-top whitespace-nowrap tabular-nums">
                        {param.defaultValue}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 align-top leading-relaxed">
                        {meaning}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Optional Notes (strict zero-space if empty) */}
      {notes && (
        <section className="pt-4 border-t border-slate-800/80 space-y-1.5">
          <h3 className="text-xs font-semibold text-slate-300">{strings.notesHeading}</h3>
          <p className="text-[13.5px] leading-relaxed text-slate-400">{notes}</p>
        </section>
      )}
    </article>
  );
}
