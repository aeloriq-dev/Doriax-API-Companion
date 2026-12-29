import React from 'react';
import { Check, Copy } from 'lucide-react';
import { CodeLanguage } from '../types/api';
import { UiStrings } from '../data/categories';
import { tokenizeCode, TokenType } from '../utils/highlight';

const TOKEN_CLASSES: Record<TokenType, string> = {
  plain: 'text-slate-200',
  comment: 'text-slate-500 italic',
  string: 'text-emerald-300',
  keyword: 'text-[#93C5FD] font-medium',
  number: 'text-amber-300',
  type: 'text-[#FDBA74]',
  func: 'text-sky-200',
  preproc: 'text-orange-400',
};

interface HighlightedCodeProps {
  code: string;
  language: CodeLanguage;
}

function HighlightedCode({ code, language }: HighlightedCodeProps) {
  const tokens = React.useMemo(() => tokenizeCode(code, language), [code, language]);
  return (
    <pre className="overflow-x-auto p-4 text-[13px] leading-[1.6] font-mono text-slate-200 tabular-nums">
      <code>
        {tokens.map((tok, idx) => (
          <span key={idx} className={TOKEN_CLASSES[tok.type]}>
            {tok.text}
          </span>
        ))}
      </code>
    </pre>
  );
}

interface CodeBlockProps {
  luaCode: string;
  cppCode: string;
  activeLang: CodeLanguage;
  onChangeLang: (lang: CodeLanguage) => void;
  splitView: boolean;
  onToggleSplit: () => void;
  onCopy: (code: string, lang: CodeLanguage) => void;
  copiedLang: CodeLanguage | null;
  strings: UiStrings;
  compact?: boolean;
}

export function CodeBlock({
  luaCode,
  cppCode,
  activeLang,
  onChangeLang,
  splitView,
  onToggleSplit,
  onCopy,
  copiedLang,
  strings,
  compact = false,
}: CodeBlockProps) {
  const showSplit = splitView && !compact;

  if (showSplit) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="font-medium text-[#60A5FA]">Lua</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#FB923C]">C++</span>
          </div>
          <button
            type="button"
            onClick={onToggleSplit}
            className="text-xs text-slate-400 hover:text-slate-100 px-2.5 py-1 rounded-md border border-slate-700/70 hover:border-slate-600 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.singleTab}
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
          {(['lua', 'cpp'] as CodeLanguage[]).map((lang) => {
            const code = lang === 'lua' ? luaCode : cppCode;
            const isCopied = copiedLang === lang;
            const isLua = lang === 'lua';
            return (
              <div
                key={lang}
                className="rounded-lg bg-[#0D1117] border border-slate-800 overflow-hidden flex flex-col"
              >
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800/80 bg-[#131922]">
                  <span
                    className={`text-xs font-mono font-medium ${
                      isLua ? 'text-[#60A5FA]' : 'text-[#FB923C]'
                    }`}
                  >
                    {isLua ? 'Lua' : 'C++'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopy(code, lang)}
                    aria-label={`${strings.copyCode} ${isLua ? 'Lua' : 'C++'}`}
                    className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isCopied
                        ? 'text-emerald-300 bg-emerald-500/15'
                        : isLua
                          ? 'text-slate-300 hover:text-white hover:bg-[#3B82F6]/20'
                          : 'text-slate-300 hover:text-white hover:bg-[#F97316]/20'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? strings.copied : strings.copyCode}</span>
                  </button>
                </div>
                <HighlightedCode code={code} language={lang} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const activeCode = activeLang === 'lua' ? luaCode : cppCode;
  const isCopied = copiedLang === activeLang;
  const isLua = activeLang === 'lua';

  return (
    <div className="rounded-lg bg-[#0D1117] border border-slate-800 overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-800/80 bg-[#131922]">
        <div role="tablist" aria-label="Code language" className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#0B0F17]">
          <button
            type="button"
            role="tab"
            aria-selected={isLua}
            onClick={() => onChangeLang('lua')}
            className={`px-3 py-1 text-xs font-mono font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              isLua
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Lua
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLua}
            onClick={() => onChangeLang('cpp')}
            className={`px-3 py-1 text-xs font-mono font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              !isLua
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            C++
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!compact && (
            <button
              type="button"
              onClick={onToggleSplit}
              className="text-xs text-slate-400 hover:text-slate-100 px-2.5 py-1 rounded-md border border-slate-700/70 hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 hidden xl:inline-flex"
            >
              {strings.sideBySide}
            </button>
          )}
          <button
            type="button"
            onClick={() => onCopy(activeCode, activeLang)}
            aria-label={`${strings.copyCode} ${isLua ? 'Lua' : 'C++'}`}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
              isCopied
                ? 'bg-emerald-500/20 text-emerald-300'
                : isLua
                  ? 'bg-[#3B82F6]/15 text-[#93C5FD] hover:bg-[#3B82F6]/25'
                  : 'bg-[#F97316]/15 text-[#FDBA74] hover:bg-[#F97316]/25'
            }`}
          >
            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? strings.copied : strings.copyCode}</span>
          </button>
        </div>
      </div>

      <HighlightedCode code={activeCode} language={activeLang} />
    </div>
  );
}
