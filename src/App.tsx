import React from 'react';
import {
  Search,
  Maximize2,
  Minimize2,
  FolderSync,
  X,
  Bookmark,
  RotateCcw,
} from 'lucide-react';
import {
  ApiEntry,
  AppTab,
  CategoryId,
  ChangelogEntry,
  CodeLanguage,
  FilterKey,
  UiLanguage,
} from './types/api';
import { BUILTIN_DORIAX_ENTRIES } from './data/doriaxDataset';
import { BUILTIN_CHANGELOG } from './data/changelogData';
import { BUILTIN_LESSONS } from './data/lessonsData';
import { MASTERCLASS_CHAPTERS } from './data/masterclassData';
import { CATEGORIES, FILTER_OPTIONS, UI_STRINGS } from './data/categories';
import { countByCategory, filterEntries } from './utils/search';
import { mergeEntriesById } from './utils/updates';
import {
  loadCompletedLessons,
  loadCompletedMasterclass,
  loadImportedChangelog,
  loadImportedEntries,
  loadPrefs,
  loadSavedIds,
  saveCompletedLessons,
  saveCompletedMasterclass,
  saveImportedChangelog,
  saveImportedEntries,
  savePrefs,
  saveSavedIds,
} from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { ApiCard } from './components/ApiCard';
import { LanguageMenu } from './components/LanguageMenu';
import { ImportModal } from './components/ImportModal';
import { Toast } from './components/Toast';
import { UpdatesHub } from './components/UpdatesHub';
import { LessonsHub } from './components/LessonsHub';
import { MasterclassHub } from './components/MasterclassHub';

export default function App() {
  const initialPrefs = React.useMemo(() => loadPrefs(), []);
  const [uiLanguage, setUiLanguage] = React.useState<UiLanguage>(initialPrefs.uiLanguage);
  const [codeLanguage, setCodeLanguage] = React.useState<CodeLanguage>(initialPrefs.codeLanguage);
  const [compactMode, setCompactMode] = React.useState<boolean>(initialPrefs.compactMode);
  const [splitCodeView, setSplitCodeView] = React.useState<boolean>(initialPrefs.splitCodeView);

  const [activeTab, setActiveTab] = React.useState<AppTab>('api');
  const [importedEntries, setImportedEntries] = React.useState<ApiEntry[]>(() => loadImportedEntries());
  const [importedChangelog, setImportedChangelog] = React.useState<ChangelogEntry[]>(() =>
    loadImportedChangelog()
  );
  const [savedIds, setSavedIds] = React.useState<string[]>(() => loadSavedIds());
  const [completedLessons, setCompletedLessons] = React.useState<string[]>(() =>
    loadCompletedLessons()
  );
  const [completedMasterclass, setCompletedMasterclass] = React.useState<string[]>(() =>
    loadCompletedMasterclass()
  );

  const [query, setQuery] = React.useState('');
  const [activeFilter, setActiveFilter] = React.useState<FilterKey>('all');
  const [selectedCategory, setSelectedCategory] = React.useState<CategoryId | 'all' | 'saved'>('all');
  const [selectedId, setSelectedId] = React.useState<string>(BUILTIN_DORIAX_ENTRIES[0].id);

  const [importOpen, setImportOpen] = React.useState(false);
  const [importInitialTab, setImportInitialTab] = React.useState<'paste' | 'sync'>('paste');
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [copiedLang, setCopiedLang] = React.useState<CodeLanguage | null>(null);

  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const toastTimerRef = React.useRef<number | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);

  const strings = UI_STRINGS[uiLanguage];

  const allEntries = React.useMemo(
    () => mergeEntriesById(importedEntries, BUILTIN_DORIAX_ENTRIES),
    [importedEntries]
  );

  const allChangelog = React.useMemo(
    () => mergeEntriesById(importedChangelog, BUILTIN_CHANGELOG),
    [importedChangelog]
  );

  const categoryCounts = React.useMemo(() => countByCategory(allEntries), [allEntries]);

  const filteredEntries = React.useMemo(
    () =>
      filterEntries({
        entries: allEntries,
        query,
        filter: activeFilter,
        category: selectedCategory,
        savedIds,
      }),
    [allEntries, query, activeFilter, selectedCategory, savedIds]
  );

  const activeEntry = React.useMemo(() => {
    if (filteredEntries.length === 0) return null;
    return filteredEntries.find((e) => e.id === selectedId) ?? filteredEntries[0];
  }, [filteredEntries, selectedId]);

  React.useEffect(() => {
    if (activeEntry && activeEntry.id !== selectedId) {
      setSelectedId(activeEntry.id);
    }
  }, [activeEntry, selectedId]);

  // Persist user preferences
  React.useEffect(() => {
    savePrefs({ uiLanguage, codeLanguage, compactMode, splitCodeView });
  }, [uiLanguage, codeLanguage, compactMode, splitCodeView]);

  // Persist bookmarks & imported entries
  React.useEffect(() => {
    saveSavedIds(savedIds);
  }, [savedIds]);

  React.useEffect(() => {
    saveImportedEntries(importedEntries);
  }, [importedEntries]);

  React.useEffect(() => {
    saveImportedChangelog(importedChangelog);
  }, [importedChangelog]);

  React.useEffect(() => {
    saveCompletedLessons(completedLessons);
  }, [completedLessons]);

  React.useEffect(() => {
    saveCompletedMasterclass(completedMasterclass);
  }, [completedMasterclass]);

  const showToast = React.useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 1800);
  }, []);

  const handleCopyCode = React.useCallback(
    async (code: string, lang: CodeLanguage) => {
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        const el = document.createElement('textarea');
        el.value = code;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedLang(lang);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedLang(null), 1600);
      showToast(`${strings.copied} (${lang === 'lua' ? 'Lua' : 'C++'})`);
    },
    [showToast, strings.copied]
  );

  // Auto-focus search on compact mode entry
  React.useEffect(() => {
    if (compactMode) {
      searchInputRef.current?.focus();
    }
  }, [compactMode]);

  // Keyboard-first shortcuts: '/', Enter, Esc, ArrowUp/ArrowDown
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTextField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (event.key === 'Escape') {
        if (importOpen) {
          setImportOpen(false);
          return;
        }
        if (query || activeFilter !== 'all' || selectedCategory !== 'all') {
          setQuery('');
          setActiveFilter('all');
          setSelectedCategory('all');
        }
        if (isTextField && target === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
        return;
      }

      if (importOpen) return;

      if (event.key === '/' && !isTextField) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
        return;
      }

      if (event.key === 'ArrowDown' && filteredEntries.length > 0 && (!isTextField || target === searchInputRef.current)) {
        event.preventDefault();
        const idx = filteredEntries.findIndex((e) => e.id === activeEntry?.id);
        const next = filteredEntries[(idx + 1) % filteredEntries.length];
        if (next) setSelectedId(next.id);
        return;
      }

      if (event.key === 'ArrowUp' && filteredEntries.length > 0 && (!isTextField || target === searchInputRef.current)) {
        event.preventDefault();
        const idx = filteredEntries.findIndex((e) => e.id === activeEntry?.id);
        const prev = filteredEntries[(idx - 1 + filteredEntries.length) % filteredEntries.length];
        if (prev) setSelectedId(prev.id);
        return;
      }

      if (
        event.key === 'Enter' &&
        activeEntry &&
        (target === searchInputRef.current || (!isTextField && target?.tagName !== 'BUTTON'))
      ) {
        event.preventDefault();
        const snippet = codeLanguage === 'lua' ? activeEntry.luaCode : activeEntry.cppCode;
        void handleCopyCode(snippet, codeLanguage);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    importOpen,
    query,
    activeFilter,
    selectedCategory,
    filteredEntries,
    activeEntry,
    codeLanguage,
    handleCopyCode,
  ]);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleImportPack = (newEntries: ApiEntry[], newChangelog: ChangelogEntry[]) => {
    if (newEntries.length > 0) {
      setImportedEntries((prev) => {
        const byId = new Map(prev.map((e) => [e.id, e]));
        for (const entry of newEntries) {
          byId.set(entry.id, entry);
        }
        return Array.from(byId.values());
      });
      setSelectedId(newEntries[0].id);
      setQuery('');
      setActiveFilter('all');
      setSelectedCategory('all');
    }
    if (newChangelog.length > 0) {
      setImportedChangelog((prev) => {
        const byId = new Map(prev.map((c) => [c.id, c]));
        for (const item of newChangelog) {
          byId.set(item.id, item);
        }
        return Array.from(byId.values());
      });
    }
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleToggleMasterclassComplete = (moduleId: string) => {
    setCompletedMasterclass((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleCopyPlainText = React.useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      showToast(`${strings.copied} (${label})`);
    },
    [showToast, strings.copied]
  );

  const handleJumpToApi = (apiId: string) => {
    const exists = allEntries.some((e) => e.id === apiId);
    if (!exists) return;
    setQuery('');
    setActiveFilter('all');
    setSelectedCategory('all');
    setSelectedId(apiId);
    setActiveTab('api');
  };

  const openImportModal = (tab: 'paste' | 'sync' = 'paste') => {
    setImportInitialTab(tab);
    setImportOpen(true);
  };

  const handleClearFilters = () => {
    setQuery('');
    setActiveFilter('all');
    setSelectedCategory('all');
    setActiveTab('api');
    searchInputRef.current?.focus();
  };

  return (
    <div
      data-testid="app-shell"
      data-mode={compactMode ? 'compact' : 'full'}
      className="min-h-screen flex flex-col bg-[#0F172A] text-slate-100 overflow-x-hidden"
    >
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-30 h-14 px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-6 bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800/90">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleClearFilters();
          }}
          className="text-[14px] sm:text-[16px] font-semibold tracking-tight text-white whitespace-nowrap min-w-0 truncate"
        >
          Doriax API Companion
        </a>

        {/* Primary desktop navigation tabs (hidden in compact mode) */}
        {!compactMode && (
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 h-full shrink-0"
          >
            {(['api', 'updates', 'lessons', 'masterclass'] as AppTab[]).map((tab) => {
              const label =
                tab === 'api'
                  ? strings.tabApi
                  : tab === 'updates'
                    ? strings.tabUpdates
                    : tab === 'lessons'
                      ? strings.tabLessons
                      : strings.tabMasterclass;
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-full inline-flex items-center text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#3B82F6] text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageMenu value={uiLanguage} onChange={setUiLanguage} />

          <button
            type="button"
            onClick={() => setCompactMode((prev) => !prev)}
            aria-pressed={compactMode}
            title={compactMode ? strings.fullMode : strings.compactMode}
            aria-label={compactMode ? strings.fullMode : strings.compactMode}
            className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              compactMode
                ? 'bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[#93C5FD]'
                : 'bg-[#161B22] border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            {compactMode ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {compactMode ? strings.fullMode : strings.compactMode}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openImportModal('paste')}
            aria-label={strings.importDocs}
            title={strings.importDocs}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <FolderSync className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{strings.importDocs}</span>
          </button>
        </div>
      </header>

      {/* Secondary section switcher for narrow mobile & Spotlight Compact Mode */}
      <nav
        aria-label="Section switcher"
        className={`${
          compactMode ? 'flex justify-center' : 'flex md:hidden'
        } px-3 py-2 border-b border-slate-800/80 bg-[#0F172A]`}
      >
        <div
          className={`inline-flex items-center gap-1 p-1 rounded-lg bg-[#161B22] border border-slate-800 ${
            compactMode ? 'w-full max-w-[420px]' : 'w-full'
          }`}
        >
          {(['api', 'updates', 'lessons', 'masterclass'] as AppTab[]).map((tab) => {
            const label =
              tab === 'api'
                ? 'API'
                : tab === 'updates'
                  ? strings.tabUpdates
                  : tab === 'lessons'
                    ? strings.tabLessons
                    : compactMode
                      ? strings.tabMasterclassShort
                      : strings.tabMasterclass;
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex-1 px-2 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                  isActive
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      {activeTab === 'updates' ? (
        <UpdatesHub
          entries={allChangelog}
          uiLanguage={uiLanguage}
          strings={strings}
          codeLanguage={codeLanguage}
          onChangeCodeLanguage={setCodeLanguage}
          onCopy={handleCopyCode}
          copiedLang={copiedLang}
          onOpenImport={openImportModal}
          onJumpToApi={handleJumpToApi}
          compact={compactMode}
        />
      ) : activeTab === 'lessons' ? (
        <LessonsHub
          lessons={BUILTIN_LESSONS}
          allApis={allEntries}
          completedIds={completedLessons}
          onToggleComplete={handleToggleLessonComplete}
          uiLanguage={uiLanguage}
          strings={strings}
          codeLanguage={codeLanguage}
          onChangeCodeLanguage={setCodeLanguage}
          splitCodeView={splitCodeView}
          onToggleSplitView={() => setSplitCodeView((prev) => !prev)}
          onCopy={handleCopyCode}
          copiedLang={copiedLang}
          onJumpToApi={handleJumpToApi}
          compact={compactMode}
        />
      ) : activeTab === 'masterclass' ? (
        <MasterclassHub
          chapters={MASTERCLASS_CHAPTERS}
          allApis={allEntries}
          completedIds={completedMasterclass}
          onToggleComplete={handleToggleMasterclassComplete}
          onResetProgress={() => setCompletedMasterclass([])}
          uiLanguage={uiLanguage}
          strings={strings}
          codeLanguage={codeLanguage}
          onChangeCodeLanguage={setCodeLanguage}
          splitCodeView={splitCodeView}
          onToggleSplitView={() => setSplitCodeView((prev) => !prev)}
          onCopy={handleCopyCode}
          onCopyText={handleCopyPlainText}
          copiedLang={copiedLang}
          onJumpToApi={handleJumpToApi}
          compact={compactMode}
        />
      ) : compactMode ? (
        <main className="flex-1 w-full max-w-[420px] mx-auto px-3 py-4 space-y-3">
          {/* Spotlight Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={strings.searchPlaceholder}
              aria-label={strings.searchPlaceholder}
              className="w-full rounded-lg bg-[#161B22] border border-slate-700/80 pl-9 pr-9 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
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

          {/* Filter strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {FILTER_OPTIONS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-[#161B22] text-slate-400 hover:text-slate-100 border border-slate-800'
                  }`}
                >
                  {f.label[uiLanguage]}
                </button>
              );
            })}
          </div>

          {/* Compact Entry Selector */}
          {filteredEntries.length === 0 ? (
            <div className="p-6 text-center rounded-xl bg-[#161B22] border border-slate-800 space-y-3">
              <p className="text-sm font-medium text-slate-200">{strings.noResultsTitle}</p>
              <p className="text-xs text-slate-400">{strings.noResultsBody}</p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{strings.clearFilters}</span>
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {filteredEntries.slice(0, 12).map((entry) => {
                  const isSelected = activeEntry?.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#1C2330] border-[#3B82F6]/60 text-white font-medium'
                          : 'bg-[#161B22] border-slate-800 text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {entry.name}
                    </button>
                  );
                })}
              </div>

              {activeEntry && (
                <ApiCard
                  entry={activeEntry}
                  uiLanguage={uiLanguage}
                  strings={strings}
                  codeLanguage={codeLanguage}
                  onChangeCodeLanguage={setCodeLanguage}
                  splitCodeView={false}
                  onToggleSplitView={() => {}}
                  onCopy={handleCopyCode}
                  copiedLang={copiedLang}
                  isSaved={savedIds.includes(activeEntry.id)}
                  onToggleSave={handleToggleSave}
                  compact
                />
              )}
            </>
          )}

          {/* Compact shortcut bar */}
          <div className="flex items-center justify-center gap-3 pt-1 text-[11px] text-slate-500">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#161B22] border border-slate-800 text-slate-300">/</kbd>{' '}
              {strings.shortcutSearch}
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#161B22] border border-slate-800 text-slate-300">Enter</kbd>{' '}
              {strings.shortcutCopy}
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#161B22] border border-slate-800 text-slate-300">Esc</kbd>{' '}
              {strings.shortcutClear}
            </span>
          </div>
        </main>
      ) : (
        <div className="flex-1 flex min-h-0">
          <Sidebar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            counts={categoryCounts}
            totalCount={allEntries.length}
            savedCount={savedIds.length}
            uiLanguage={uiLanguage}
            strings={strings}
          />

          <div className="flex-1 flex flex-col min-w-0">
            {/* Search & Filter Toolbar */}
            <div className="px-4 lg:px-6 py-4 border-b border-slate-800/80 bg-[#0F172A] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1 max-w-xl">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={strings.searchPlaceholder}
                    aria-label={strings.searchPlaceholder}
                    className="w-full rounded-lg bg-[#161B22] border border-slate-800 pl-10 pr-16 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none transition-colors"
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                        className="p-1 text-slate-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono rounded bg-[#0F172A] border border-slate-800 text-slate-500">
                        /
                      </kbd>
                    )}
                  </div>
                </div>

                <div className="hidden xl:flex items-center gap-3 text-xs text-slate-500 shrink-0">
                  <span>
                    <span className="font-mono text-slate-300 tabular-nums">{filteredEntries.length}</span>{' '}
                    {strings.entriesCount}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-[#161B22] border border-slate-800 text-slate-400">
                      Enter
                    </kbd>{' '}
                    {strings.shortcutCopy}
                  </span>
                </div>
              </div>

              {/* Filter Pills + Mobile Category Selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                {FILTER_OPTIONS.map((f) => {
                  const active = activeFilter === f.key;
                  const activeStyle =
                    f.key === 'cpp'
                      ? 'bg-[#F97316] text-white'
                      : f.key === 'physics' || f.key === 'multiplayer' || f.key === 'graphs'
                        ? 'bg-[#10B981] text-slate-950 font-semibold'
                        : 'bg-[#3B82F6] text-white';
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? activeStyle
                          : 'bg-[#161B22] text-slate-400 hover:text-slate-100 border border-slate-800/90'
                      }`}
                    >
                      {f.label[uiLanguage]}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setSelectedCategory(selectedCategory === 'saved' ? 'all' : 'saved')}
                  className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === 'saved'
                      ? 'bg-[#10B981] text-slate-950 font-semibold'
                      : 'bg-[#161B22] text-slate-400 border border-slate-800/90'
                  }`}
                >
                  <Bookmark className="w-3 h-3" />
                  <span>{strings.bookmarks}</span>
                </button>
              </div>

              {/* Mobile / Tablet category strip */}
              <div className="flex lg:hidden items-center gap-3 overflow-x-auto pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
                    selectedCategory === 'all'
                      ? 'border-[#3B82F6] text-white font-medium'
                      : 'border-transparent text-slate-400'
                  }`}
                >
                  {strings.allEntries}
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
                      selectedCategory === cat.id
                        ? 'border-[#3B82F6] text-white font-medium'
                        : 'border-transparent text-slate-400'
                    }`}
                  >
                    {uiLanguage === 'ml' ? cat.shortLabel.ml : cat.shortLabel.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Master-Detail Workspace */}
            <main className="flex-1 grid grid-cols-1 md:grid-cols-[290px_1fr] xl:grid-cols-[320px_1fr] min-h-0">
              {/* Entry List */}
              <section
                aria-label="API entries list"
                className="border-b md:border-b-0 md:border-r border-slate-800/80 md:max-h-[calc(100vh-14.5rem)] md:overflow-y-auto bg-[#0F172A]"
              >
                {filteredEntries.length === 0 ? (
                  <div className="p-6 text-center space-y-3">
                    <p className="text-sm font-medium text-slate-200">{strings.noResultsTitle}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{strings.noResultsBody}</p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{strings.clearFilters}</span>
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-800/60" data-testid="api-entry-list">
                    {filteredEntries.map((entry) => {
                      const isActive = activeEntry?.id === entry.id;
                      const isSaved = savedIds.includes(entry.id);
                      const cat = CATEGORIES.find((c) => c.id === entry.category);
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedId(entry.id)}
                            aria-current={isActive ? 'true' : undefined}
                            className={`w-full text-left px-4 py-3.5 transition-colors space-y-1 ${
                              isActive ? 'bg-[#161B22]' : 'hover:bg-[#161B22]/55'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-sm truncate ${
                                  isActive ? 'font-semibold text-white' : 'font-medium text-slate-200'
                                }`}
                              >
                                {entry.name}
                              </span>
                              {isSaved && (
                                <Bookmark
                                  className="w-3.5 h-3.5 shrink-0 text-[#10B981]"
                                  aria-label="Saved"
                                />
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 text-[11.5px] text-slate-500 truncate">
                              <span>{uiLanguage === 'ml' ? cat?.shortLabel.ml : cat?.shortLabel.en}</span>
                              <span aria-hidden="true">·</span>
                              <span className="capitalize">{entry.kind}</span>
                              {entry.isNewInV09 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#10B981] font-medium">{strings.newInV09}</span>
                                </>
                              )}
                              {entry.source === 'imported' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#FDBA74]">{strings.importedBadge}</span>
                                </>
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              {/* Detail Card Pane */}
              <section className="p-4 lg:p-6 md:max-h-[calc(100vh-14.5rem)] md:overflow-y-auto">
                {activeEntry ? (
                  <div className="max-w-4xl">
                    <ApiCard
                      entry={activeEntry}
                      uiLanguage={uiLanguage}
                      strings={strings}
                      codeLanguage={codeLanguage}
                      onChangeCodeLanguage={setCodeLanguage}
                      splitCodeView={splitCodeView}
                      onToggleSplitView={() => setSplitCodeView((prev) => !prev)}
                      onCopy={handleCopyCode}
                      copiedLang={copiedLang}
                      isSaved={savedIds.includes(activeEntry.id)}
                      onToggleSave={handleToggleSave}
                    />
                  </div>
                ) : (
                  <div className="max-w-md mx-auto mt-16 p-8 text-center rounded-xl bg-[#161B22] border border-slate-800 space-y-3">
                    <h2 className="text-base font-semibold text-white">{strings.noResultsTitle}</h2>
                    <p className="text-sm text-slate-400">{strings.noResultsBody}</p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{strings.clearFilters}</span>
                    </button>
                  </div>
                )}
              </section>
            </main>
          </div>
        </div>
      )}

      {/* Minimal Free Community Footer */}
      <footer className="border-t border-slate-800/80 bg-[#0F172A] px-4 lg:px-6 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-[11.5px] text-slate-500">
          <p>{strings.footerText}</p>
          <p className="shrink-0">{strings.footerAttribution}</p>
        </div>
      </footer>

      <ImportModal
        open={importOpen}
        initialTab={importInitialTab}
        onClose={() => setImportOpen(false)}
        onImportPack={handleImportPack}
        importedCount={importedEntries.length}
        importedChangelogCount={importedChangelog.length}
        onClearImported={() => {
          setImportedEntries([]);
          setImportedChangelog([]);
        }}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
