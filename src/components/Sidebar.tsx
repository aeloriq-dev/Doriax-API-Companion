import React from 'react';
import { Bookmark, Layers } from 'lucide-react';
import { CategoryId, UiLanguage } from '../types/api';
import { CATEGORIES, UiStrings } from '../data/categories';

interface SidebarProps {
  selectedCategory: CategoryId | 'all' | 'saved';
  onSelectCategory: (cat: CategoryId | 'all' | 'saved') => void;
  counts: Record<CategoryId, number>;
  totalCount: number;
  savedCount: number;
  uiLanguage: UiLanguage;
  strings: UiStrings;
}

export function Sidebar({
  selectedCategory,
  onSelectCategory,
  counts,
  totalCount,
  savedCount,
  uiLanguage,
  strings,
}: SidebarProps) {
  return (
    <aside
      aria-label={strings.categoriesHeading}
      className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-800/80 bg-[#0F172A] py-5 px-3 space-y-6"
    >
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
            selectedCategory === 'all'
              ? 'bg-[#3B82F6]/15 text-white font-medium'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <span className="inline-flex items-center gap-2.5 truncate">
            <Layers className="w-4 h-4 shrink-0 text-[#60A5FA]" />
            <span className="truncate">{strings.allEntries}</span>
          </span>
          <span className="font-mono text-xs text-slate-400 tabular-nums">{totalCount}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectCategory('saved')}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
            selectedCategory === 'saved'
              ? 'bg-[#3B82F6]/15 text-white font-medium'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <span className="inline-flex items-center gap-2.5 truncate">
            <Bookmark className="w-4 h-4 shrink-0 text-[#10B981]" />
            <span className="truncate">{strings.bookmarks}</span>
          </span>
          <span className="font-mono text-xs text-slate-400 tabular-nums">{savedCount}</span>
        </button>
      </div>

      <div className="space-y-1.5">
        <h2 className="px-3 text-xs font-medium text-slate-500">{strings.categoriesHeading}</h2>
        <nav aria-label="API categories" className="space-y-0.5">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const label = uiLanguage === 'ml' ? cat.label.ml : cat.label.en;
            return (
              <button
                key={cat.id}
                type="button"
                title={label}
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] text-left transition-colors ${
                  isActive
                    ? 'bg-[#161B22] text-white font-medium border border-slate-700/70'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent'
                }`}
              >
                <span className="truncate">{label}</span>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                  {counts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
