import React from 'react';
import { Globe } from 'lucide-react';
import { UiLanguage } from '../types/api';
import { LANGUAGE_OPTIONS } from '../data/categories';

interface LanguageMenuProps {
  value: UiLanguage;
  onChange: (lang: UiLanguage) => void;
}

export function LanguageMenu({ value, onChange }: LanguageMenuProps) {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = event.target.value as UiLanguage;
    const option = LANGUAGE_OPTIONS.find((o) => o.code === selected);
    if (!option || !option.builtIn) {
      onChange('en');
      return;
    }
    onChange(selected);
  };

  return (
    <label className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#161B22] border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer shrink-0">
      <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
      <span className="sr-only">Interface language</span>
      <select
        aria-label="Interface language"
        value={value === 'ml' ? 'ml' : 'en'}
        onChange={handleChange}
        className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-0.5 max-w-[74px] sm:max-w-none truncate"
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option
            key={opt.code}
            value={opt.code}
            disabled={!opt.builtIn}
            className={
              opt.builtIn
                ? 'bg-[#161B22] text-slate-100'
                : 'bg-[#161B22] text-slate-500'
            }
          >
            {opt.builtIn ? opt.native : `${opt.native} (Offline pack required)`}
          </option>
        ))}
      </select>
    </label>
  );
}
