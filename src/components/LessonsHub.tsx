import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ShieldCheck,
} from 'lucide-react';
import { ApiEntry, CodeLanguage, LessonEntry, UiLanguage } from '../types/api';
import { UiStrings } from '../data/categories';
import { CodeBlock } from './CodeBlock';

interface LessonsHubProps {
  lessons: LessonEntry[];
  allApis: ApiEntry[];
  completedIds: string[];
  onToggleComplete: (lessonId: string) => void;
  uiLanguage: UiLanguage;
  strings: UiStrings;
  codeLanguage: CodeLanguage;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  splitCodeView: boolean;
  onToggleSplitView: () => void;
  onCopy: (code: string, lang: CodeLanguage) => void;
  copiedLang: CodeLanguage | null;
  onJumpToApi: (apiId: string) => void;
  compact?: boolean;
}

export function LessonsHub({
  lessons,
  allApis,
  completedIds,
  onToggleComplete,
  uiLanguage,
  strings,
  codeLanguage,
  onChangeCodeLanguage,
  splitCodeView,
  onToggleSplitView,
  onCopy,
  copiedLang,
  onJumpToApi,
  compact = false,
}: LessonsHubProps) {
  const [selectedId, setSelectedId] = React.useState<string>(lessons[0]?.id ?? '');
  const activeLesson = lessons.find((l) => l.id === selectedId) ?? lessons[0];
  const isMl = uiLanguage === 'ml';

  const completedCount = lessons.filter((l) => completedIds.includes(l.id)).length;
  const progressPct = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  if (!activeLesson) return null;

  const isCompleted = completedIds.includes(activeLesson.id);
  const relatedApis = activeLesson.relatedApiIds
    .map((id) => allApis.find((a) => a.id === id))
    .filter((a): a is ApiEntry => Boolean(a));

  const levelTone =
    activeLesson.level === 'Beginner'
      ? 'text-[#10B981]'
      : activeLesson.level === 'Intermediate'
        ? 'text-[#93C5FD]'
        : 'text-[#FDBA74]';

  const lessonCard = (
    <article
      data-testid="lesson-detail-card"
      className={`${
        compact ? 'p-4 space-y-5' : 'p-6 lg:p-8 space-y-7'
      } rounded-xl bg-[#161B22] border border-slate-800/90`}
    >
      {/* Header */}
      <header className="pb-5 border-b border-slate-800/80 flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span className="font-mono tabular-nums">{String(activeLesson.order).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span className={`font-medium ${levelTone}`}>{activeLesson.level}</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#10B981] font-medium">{strings.completedBadge}</span>
              </>
            )}
          </div>
          <h2 className={`${compact ? 'text-xl' : 'text-2xl'} font-semibold tracking-tight text-white`}>
            {isMl ? activeLesson.title.ml : activeLesson.title.en}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {isMl ? activeLesson.subtitle.ml : activeLesson.subtitle.en}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(activeLesson.id)}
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
          {isMl ? activeLesson.enthinu.ml : activeLesson.enthinu.en}
        </p>
      </section>

      {/* 2. Enthukond */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEnthukond}</h3>
        <p className="text-[14.5px] leading-[1.65] text-slate-300 max-w-[74ch]">
          {isMl ? activeLesson.enthukond.ml : activeLesson.enthukond.en}
        </p>
      </section>

      {/* 3. Eppo */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEppo}</h3>
        <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
          <div className="p-4 rounded-lg bg-[#0F172A] border border-emerald-500/20 space-y-2">
            <h4 className="text-xs font-semibold text-[#10B981]">{strings.lessonUseWhen}</h4>
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-slate-300">
              {activeLesson.eppoUse.map((item, idx) => (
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
              {activeLesson.eppoAvoid.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 mt-1 shrink-0">−</span>
                  <span>{isMl ? item.ml : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Engane */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-white">{strings.lessonEngane}</h3>
        <ol className="space-y-2 text-[14px] leading-[1.6] text-slate-300">
          {(isMl ? activeLesson.enganeSteps.ml : activeLesson.enganeSteps.en).map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs text-slate-500 mt-1 tabular-nums shrink-0 w-4">
                {idx + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <CodeBlock
          luaCode={activeLesson.luaCode}
          cppCode={activeLesson.cppCode}
          activeLang={codeLanguage}
          onChangeLang={onChangeCodeLanguage}
          splitView={splitCodeView}
          onToggleSplit={onToggleSplitView}
          onCopy={onCopy}
          copiedLang={copiedLang}
          strings={strings}
          compact={compact}
        />

        {activeLesson.parameters.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-slate-800/90 mt-2">
            <table className="w-full text-left border-collapse min-w-[280px]">
              <thead>
                <tr className="bg-[#0F172A]/90 text-xs font-medium text-slate-400 border-b border-slate-800">
                  <th className="py-2 px-3 whitespace-nowrap">{strings.paramName}</th>
                  <th className="py-2 px-3 whitespace-nowrap">{strings.paramType}</th>
                  <th className="py-2 px-3">{strings.paramMeaning}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-[13px]">
                {activeLesson.parameters.map((p) => (
                  <tr key={p.name}>
                    <td className="py-2 px-3 font-mono text-[#93C5FD] align-top whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="py-2 px-3 font-mono text-[#FDBA74] align-top whitespace-nowrap">
                      {p.type}
                    </td>
                    <td className="py-2 px-3 text-slate-300 align-top">
                      {isMl ? p.meaning.ml : p.meaning.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 5. Rules & Best Practices */}
      <section className="p-4 rounded-lg bg-emerald-500/8 border border-emerald-500/25 space-y-2.5">
        <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{strings.lessonRules}</span>
        </h3>
        <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-slate-200">
          {(isMl ? activeLesson.rules.ml : activeLesson.rules.en).map((rule, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#10B981] mt-1 tabular-nums shrink-0">
                {idx + 1}.
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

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
    </article>
  );

  if (compact) {
    return (
      <main data-testid="lessons-hub" className="flex-1 w-full max-w-[420px] mx-auto px-3 py-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold text-white">{strings.lessonsHeading}</span>
          <span className="font-mono tabular-nums text-[#10B981]">
            {completedCount}/{lessons.length} ({progressPct}%)
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-[#161B22] overflow-hidden">
          <div
            className="h-full bg-[#10B981] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {lessons.map((l) => {
            const active = l.id === activeLesson.id;
            const done = completedIds.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setSelectedId(l.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C2330] border-[#3B82F6]/60 text-white font-medium'
                    : 'bg-[#161B22] border-slate-800 text-slate-400'
                }`}
              >
                {done && <CheckCircle2 className="w-3 h-3 text-[#10B981]" />}
                <span>
                  {l.order}. {isMl ? l.title.ml : l.title.en}
                </span>
              </button>
            );
          })}
        </div>

        {lessonCard}
      </main>
    );
  }

  return (
    <main data-testid="lessons-hub" className="flex-1 flex flex-col lg:flex-row min-h-0">
      {/* Lesson Curriculum Sidebar */}
      <aside
        aria-label={strings.lessonsHeading}
        className="w-full lg:w-80 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-[#0F172A] lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto"
      >
        <div className="p-5 border-b border-slate-800/80 space-y-3">
          <div>
            <h1 className="text-lg font-semibold text-white">{strings.lessonsHeading}</h1>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">{strings.lessonsSubtitle}</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">{strings.progressLabel}</span>
              <span className="font-mono tabular-nums text-[#10B981]">
                {completedCount}/{lessons.length} · {progressPct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#161B22] overflow-hidden">
              <div
                className="h-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <ul className="divide-y divide-slate-800/60" data-testid="lesson-list">
          {lessons.map((l) => {
            const active = l.id === activeLesson.id;
            const done = completedIds.includes(l.id);
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(l.id)}
                  aria-current={active ? 'true' : undefined}
                  className={`w-full text-left px-5 py-3.5 transition-colors flex items-start gap-3 ${
                    active ? 'bg-[#161B22]' : 'hover:bg-[#161B22]/50'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {String(l.order).padStart(2, '0')}
                      </span>
                    )}
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <div
                      className={`text-sm leading-snug ${
                        active ? 'font-semibold text-white' : 'font-medium text-slate-200'
                      }`}
                    >
                      {isMl ? l.title.ml : l.title.en}
                    </div>
                    <div className="text-[11.5px] text-slate-500 truncate">{l.level}</div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Active Lesson Content */}
      <section className="flex-1 p-4 lg:p-6 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
        <div className="max-w-4xl">{lessonCard}</div>
      </section>
    </main>
  );
}
