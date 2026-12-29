import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import {
  ApiEntry,
  CodeLanguage,
  MasterclassChapter,
  MasterclassNode,
  UiLanguage,
} from '../types/api';
import { UiStrings } from '../data/categories';
import { calculateCourseProgress, flattenModules, getAdjacentModules } from '../utils/masterclass';
import { tokenizeCode } from '../utils/highlight';
import { CodeBlock } from './CodeBlock';

interface MasterclassHubProps {
  chapters: MasterclassChapter[];
  allApis: ApiEntry[];
  completedIds: string[];
  onToggleComplete: (moduleId: string) => void;
  onResetProgress: () => void;
  uiLanguage: UiLanguage;
  strings: UiStrings;
  codeLanguage: CodeLanguage;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  splitCodeView: boolean;
  onToggleSplitView: () => void;
  onCopy: (code: string, lang: CodeLanguage) => void;
  onCopyText: (text: string, label: string) => void;
  copiedLang: CodeLanguage | null;
  onJumpToApi: (apiId: string) => void;
  compact?: boolean;
}

const NODE_ROLE_STYLES: Record<MasterclassNode['role'], string> = {
  input: 'bg-[#3B82F6]/12 border-[#3B82F6]/35 text-[#93C5FD]',
  logic: 'bg-slate-800/80 border-slate-600/70 text-slate-100',
  physics: 'bg-amber-500/12 border-amber-500/35 text-[#FDBA74]',
  action: 'bg-[#F97316]/12 border-[#F97316]/35 text-[#FDBA74]',
  output: 'bg-[#10B981]/12 border-[#10B981]/35 text-[#6EE7B7]',
};

export function MasterclassHub({
  chapters,
  allApis,
  completedIds,
  onToggleComplete,
  onResetProgress,
  uiLanguage,
  strings,
  codeLanguage,
  onChangeCodeLanguage,
  splitCodeView,
  onToggleSplitView,
  onCopy,
  onCopyText,
  copiedLang,
  onJumpToApi,
  compact = false,
}: MasterclassHubProps) {
  const allModules = React.useMemo(() => flattenModules(chapters), [chapters]);
  const [selectedId, setSelectedId] = React.useState<string>(allModules[0]?.id ?? '');
  const [copiedCheatId, setCopiedCheatId] = React.useState<string | null>(null);
  const cheatTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (cheatTimerRef.current) window.clearTimeout(cheatTimerRef.current);
    };
  }, []);

  const activeModule = allModules.find((m) => m.id === selectedId) ?? allModules[0];
  const isMl = uiLanguage === 'ml';

  const progress = React.useMemo(
    () => calculateCourseProgress(chapters, completedIds),
    [chapters, completedIds]
  );

  const { prev, next } = React.useMemo(
    () => (activeModule ? getAdjacentModules(chapters, activeModule.id) : { prev: null, next: null }),
    [chapters, activeModule]
  );

  if (!activeModule) return null;

  const activeChapter = chapters.find((ch) => ch.id === activeModule.chapterId) ?? chapters[0];
  const isCompleted = completedIds.includes(activeModule.id);
  const relatedApis = activeModule.relatedApiIds
    .map((id) => allApis.find((a) => a.id === id))
    .filter((a): a is ApiEntry => Boolean(a));

  const levelTone =
    activeModule.level === 'Zero to Hero'
      ? 'text-[#10B981]'
      : activeModule.level === 'Beginner'
        ? 'text-[#93C5FD]'
        : activeModule.level === 'Intermediate'
          ? 'text-sky-300'
          : 'text-[#FDBA74]';

  const handleCopyCheat = (id: string, code: string, title: string) => {
    onCopyText(code, title);
    setCopiedCheatId(id);
    if (cheatTimerRef.current) window.clearTimeout(cheatTimerRef.current);
    cheatTimerRef.current = window.setTimeout(() => setCopiedCheatId(null), 1500);
  };

  const renderCheatCode = (code: string, lang: 'lua' | 'cpp' | 'shell') => {
    if (lang === 'shell') {
      return code;
    }
    const tokens = tokenizeCode(code, lang);
    return tokens.map((t, idx) => {
      const cls =
        t.type === 'comment'
          ? 'text-slate-500 italic'
          : t.type === 'keyword'
            ? lang === 'lua'
              ? 'text-[#60A5FA]'
              : 'text-[#FB923C]'
            : t.type === 'string'
              ? 'text-[#6EE7B7]'
              : t.type === 'number'
                ? 'text-amber-300'
                : t.type === 'type'
                  ? 'text-sky-300'
                  : t.type === 'func'
                    ? 'text-[#93C5FD]'
                    : t.type === 'preproc'
                      ? 'text-rose-300'
                      : 'text-slate-200';
      return (
        <span key={idx} className={cls}>
          {t.text}
        </span>
      );
    });
  };

  const moduleCard = (
    <article
      data-testid="masterclass-detail-card"
      className={`${
        compact ? 'p-4 space-y-5' : 'p-6 lg:p-8 space-y-7'
      } rounded-xl bg-[#161B22] border border-slate-800/90`}
    >
      {/* Header */}
      <header className="pb-5 border-b border-slate-800/80 flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="font-mono tabular-nums text-slate-200 font-semibold">
                {activeModule.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Ch {activeChapter.number}: {isMl ? activeChapter.title.ml : activeChapter.title.en}
              </span>
            </span>
            <span className={`inline-flex items-center gap-2 whitespace-nowrap ${compact ? 'basis-full' : ''}`}>
              {!compact && <span aria-hidden="true">·</span>}
              <span className={`font-medium ${levelTone}`}>{activeModule.level}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{activeModule.duration}</span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#10B981] font-medium">{strings.completedBadge}</span>
                </>
              )}
            </span>
          </div>
          <h2 className={`${compact ? 'text-xl' : 'text-2xl'} font-semibold tracking-tight text-white`}>
            {isMl ? activeModule.title.ml : activeModule.title.en}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {isMl ? activeModule.subtitle.ml : activeModule.subtitle.en}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(activeModule.id)}
          aria-pressed={isCompleted}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20'
              : 'bg-[#0F172A] border-slate-700 text-slate-200 hover:border-[#10B981] hover:text-white'
          }`}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
          ) : (
            <Circle className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span>{isCompleted ? strings.markIncomplete : strings.markComplete}</span>
        </button>
      </header>

      {/* 1. Enthinu */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEnthinu}</h3>
        <p className="text-[14.5px] leading-[1.65] text-slate-300 max-w-[74ch]">
          {isMl ? activeModule.enthinu.ml : activeModule.enthinu.en}
        </p>
      </section>

      {/* 2. Enthukond */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEnthukond}</h3>
        <p className="text-[14.5px] leading-[1.65] text-slate-300 max-w-[74ch]">
          {isMl ? activeModule.enthukond.ml : activeModule.enthukond.en}
        </p>
      </section>

      {/* 3. Eppo */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEppo}</h3>
        <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
          <div className="p-4 rounded-lg bg-[#0F172A] border border-emerald-500/20 space-y-2">
            <h4 className="text-xs font-semibold text-[#10B981]">{strings.lessonUseWhen}</h4>
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-slate-300">
              {activeModule.eppoUse.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1 shrink-0">+</span>
                  <span>{isMl ? item.ml : item.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-[#0F172A] border border-rose-500/20 space-y-2">
            <h4 className="text-xs font-semibold text-rose-300">{strings.lessonAvoidWhen}</h4>
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-slate-300">
              {activeModule.eppoAvoid.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 mt-1 shrink-0">−</span>
                  <span>{isMl ? item.ml : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Engane (Steps + Optional Visual Logic Graph + Dual Code) */}
      <section className="space-y-3.5">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEngane}</h3>
        <ol className="space-y-2 text-[14px] leading-[1.6] text-slate-300">
          {(isMl ? activeModule.enganeSteps.ml : activeModule.enganeSteps.en).map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs text-slate-500 mt-1 tabular-nums shrink-0 w-4">
                {idx + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {activeModule.graphNodes && activeModule.graphNodes.length > 0 && (
          <div className="p-4 rounded-lg bg-[#0D1117] border border-slate-800 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
              <Workflow className="w-3.5 h-3.5 shrink-0" />
              <span>{strings.masterclassGraphTitle}</span>
            </div>
            <div className={`flex ${compact ? 'flex-col' : 'flex-col sm:flex-row sm:flex-wrap'} items-stretch sm:items-center gap-2`}>
              {activeModule.graphNodes.map((node, idx) => (
                <React.Fragment key={node.id}>
                  <div
                    className={`px-3 py-2 rounded-lg border text-xs ${NODE_ROLE_STYLES[node.role]} ${
                      compact ? 'w-full' : 'min-w-[132px]'
                    }`}
                  >
                    <div className="font-semibold font-mono">{node.label}</div>
                    {node.detail && (
                      <div className="text-[11px] opacity-85 mt-0.5">
                        {isMl ? node.detail.ml : node.detail.en}
                      </div>
                    )}
                  </div>
                  {idx < activeModule.graphNodes!.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-500 shrink-0 ${
                        compact ? 'rotate-90 self-center' : 'rotate-90 sm:rotate-0 self-center'
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <CodeBlock
          luaCode={activeModule.luaCode}
          cppCode={activeModule.cppCode}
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

      {/* 5. Rules, Pro Tips & Lazy Dev Hacks */}
      <section className="space-y-3">
        <div className="p-4 rounded-lg bg-emerald-500/8 border border-emerald-500/25 space-y-2.5">
          <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{strings.masterclassRulesTitle}</span>
          </h3>
          <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-slate-200">
            {(isMl ? activeModule.rules.ml : activeModule.rules.en).map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#10B981] mt-1 tabular-nums shrink-0">
                  {idx + 1}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-lg bg-[#F97316]/10 border border-[#F97316]/30 space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FDBA74]">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>{isMl ? activeModule.proTip.label.ml : activeModule.proTip.label.en}</span>
          </div>
          <p className="text-[13.5px] leading-relaxed text-slate-200">
            {isMl ? activeModule.proTip.body.ml : activeModule.proTip.body.en}
          </p>
        </div>
      </section>

      {/* Lazy Dev Cheat Sheets / Pettennu Copy Cheyyan */}
      {activeModule.cheatSheet.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="space-y-0.5">
            <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <Zap className="w-4 h-4 text-[#FDBA74] shrink-0" />
              <span>{strings.masterclassCheatSheetTitle}</span>
            </h3>
            <p className="text-xs text-slate-400">{strings.masterclassCheatSheetSub}</p>
          </div>
          <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
            {activeModule.cheatSheet.map((item) => {
              const title = isMl ? item.title.ml : item.title.en;
              const isCopied = copiedCheatId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-lg bg-[#0D1117] border border-slate-800 overflow-hidden flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-800/80 bg-[#161B22]/60">
                    <span className="text-xs font-medium text-slate-200 truncate">{title}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCheat(item.id, item.code, title)}
                      aria-label={`${strings.copyCode} ${title}`}
                      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors shrink-0 ${
                        isCopied
                          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                          : 'bg-[#0F172A] border-slate-700 text-slate-300 hover:border-[#3B82F6] hover:text-white'
                      }`}
                    >
                      {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopied ? strings.copied : strings.copyCode}</span>
                    </button>
                  </div>
                  <pre className="p-3 text-[12px] leading-relaxed font-mono overflow-x-auto text-slate-200">
                    <code>{renderCheatCode(item.code, item.lang)}</code>
                  </pre>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Jump to Related APIs */}
      {relatedApis.length > 0 && (
        <section className="pt-4 border-t border-slate-800/80 space-y-2.5">
          <h3 className="text-xs font-semibold text-slate-400">{strings.jumpToRelatedApi}</h3>
          <div className="flex flex-wrap gap-2">
            {relatedApis.map((api) => (
              <button
                key={api.id}
                type="button"
                onClick={() => onJumpToApi(api.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#0F172A] border border-slate-700/80 text-[#93C5FD] hover:border-[#3B82F6] hover:text-white transition-colors"
              >
                <span>{api.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Module Navigation */}
      <footer className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
        {prev ? (
          <button
            type="button"
            onClick={() => setSelectedId(prev.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#0F172A] border border-slate-700 text-slate-300 hover:border-[#3B82F6] hover:text-white transition-colors min-w-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {prev.code} {strings.masterclassPrev}
            </span>
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => setSelectedId(next.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-colors min-w-0"
          >
            <span className="truncate">
              {strings.masterclassNext}: {next.code}
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (!isCompleted) onToggleComplete(activeModule.id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#10B981] hover:bg-emerald-400 text-slate-950 font-semibold transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{strings.masterclassCompleteCourse}</span>
          </button>
        )}
      </footer>
    </article>
  );

  if (compact) {
    return (
      <main data-testid="masterclass-hub" className="flex-1 w-full max-w-[420px] mx-auto px-3 py-4 space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="font-semibold text-white truncate">{strings.masterclassHeading}</span>
            <span className="font-mono tabular-nums text-[#10B981] shrink-0">
              {progress.completed}/{progress.total} ({progress.percentage}%)
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#161B22] overflow-hidden">
            <div
              className="h-full bg-[#10B981] transition-all duration-300"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {allModules.map((m) => {
            const active = m.id === activeModule.id;
            const done = completedIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C2330] border-[#3B82F6]/60 text-white font-medium'
                    : 'bg-[#161B22] border-slate-800 text-slate-400'
                }`}
              >
                {done && <CheckCircle2 className="w-3 h-3 text-[#10B981]" />}
                <span>
                  {m.code} {isMl ? m.title.ml : m.title.en}
                </span>
              </button>
            );
          })}
        </div>

        {moduleCard}
      </main>
    );
  }

  return (
    <main data-testid="masterclass-hub" className="flex-1 flex flex-col lg:flex-row min-h-0">
      {/* Course Chapters Sidebar */}
      <aside
        aria-label={strings.masterclassHeading}
        className="w-full lg:w-80 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-[#0F172A] lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto"
      >
        <div className="p-5 border-b border-slate-800/80 space-y-3">
          <div>
            <h1 className="text-lg font-semibold text-white leading-snug">
              {strings.masterclassHeading}
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">
              {strings.masterclassSubtitle}
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">{strings.progressLabel}</span>
              <span className="font-mono tabular-nums text-[#10B981]">
                {progress.completed}/{progress.total} · {progress.percentage}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#161B22] overflow-hidden">
              <div
                className="h-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
            {progress.completed > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-300 transition-colors pt-0.5"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{strings.masterclassResetProgress}</span>
              </button>
            )}
          </div>
        </div>

        <div data-testid="masterclass-chapter-list" className="divide-y divide-slate-800/70">
          {chapters.map((chapter) => {
            const chProg = progress.byChapter[chapter.id];
            return (
              <section key={chapter.id} className="py-2">
                <div className="px-5 py-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#93C5FD]">
                      Chapter {chapter.number}
                    </div>
                    <div className="text-xs font-semibold text-slate-200 leading-snug mt-0.5">
                      {isMl ? chapter.title.ml : chapter.title.en}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0 mt-0.5">
                    {chProg.completed}/{chProg.total}
                  </span>
                </div>

                <ul>
                  {chapter.modules.map((m) => {
                    const active = m.id === activeModule.id;
                    const done = completedIds.includes(m.id);
                    return (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(m.id)}
                          aria-current={active ? 'true' : undefined}
                          className={`w-full text-left pl-5 pr-4 py-2.5 transition-colors flex items-start gap-2.5 ${
                            active ? 'bg-[#161B22]' : 'hover:bg-[#161B22]/50'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0 w-6">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                            ) : (
                              <span className="font-mono text-[11.5px] text-slate-500 tabular-nums">
                                {m.code}
                              </span>
                            )}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div
                              className={`text-[13px] leading-snug ${
                                active ? 'font-semibold text-white' : 'font-medium text-slate-300'
                              }`}
                            >
                              {isMl ? m.title.ml : m.title.en}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {m.level} · {m.duration}
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </aside>

      {/* Active Module Detail */}
      <section className="flex-1 p-4 lg:p-6 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
        <div className="max-w-4xl">{moduleCard}</div>
      </section>
    </main>
  );
}
