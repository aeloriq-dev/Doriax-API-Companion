import { ApiEntry, ChangelogEntry, CodeLanguage, UiLanguage } from '../types/api';

const KEYS = {
  prefs: 'doriax-companion-prefs-v1',
  saved: 'doriax-companion-saved-v1',
  imported: 'doriax-companion-imported-v1',
  importedChangelog: 'doriax-companion-changelog-v1',
  completedLessons: 'doriax-companion-lessons-done-v1',
  completedMasterclass: 'doriax-companion-masterclass-done-v1',
};

export interface UserPrefs {
  uiLanguage: UiLanguage;
  codeLanguage: CodeLanguage;
  compactMode: boolean;
  splitCodeView: boolean;
}

const DEFAULT_PREFS: UserPrefs = {
  uiLanguage: 'en',
  codeLanguage: 'lua',
  compactMode: false,
  splitCodeView: false,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode failures cleanly
  }
}

export function loadPrefs(): UserPrefs {
  const merged = { ...DEFAULT_PREFS, ...safeRead<Partial<UserPrefs>>(KEYS.prefs, {}) };
  // Graceful fallback to English if a previously stored language has no built-in offline pack.
  if (merged.uiLanguage !== 'en' && merged.uiLanguage !== 'ml') {
    merged.uiLanguage = 'en';
  }
  return merged;
}

export function savePrefs(prefs: UserPrefs): void {
  safeWrite(KEYS.prefs, prefs);
}

export function loadSavedIds(): string[] {
  const data = safeRead<unknown>(KEYS.saved, []);
  return Array.isArray(data) ? data.filter((v): v is string => typeof v === 'string') : [];
}

export function saveSavedIds(ids: string[]): void {
  safeWrite(KEYS.saved, ids);
}

export function loadImportedEntries(): ApiEntry[] {
  const data = safeRead<unknown>(KEYS.imported, []);
  return Array.isArray(data) ? (data as ApiEntry[]) : [];
}

export function saveImportedEntries(entries: ApiEntry[]): void {
  safeWrite(KEYS.imported, entries);
}

export function loadImportedChangelog(): ChangelogEntry[] {
  const data = safeRead<unknown>(KEYS.importedChangelog, []);
  return Array.isArray(data) ? (data as ChangelogEntry[]) : [];
}

export function saveImportedChangelog(entries: ChangelogEntry[]): void {
  safeWrite(KEYS.importedChangelog, entries);
}

export function loadCompletedLessons(): string[] {
  const data = safeRead<unknown>(KEYS.completedLessons, []);
  return Array.isArray(data) ? data.filter((v): v is string => typeof v === 'string') : [];
}

export function saveCompletedLessons(ids: string[]): void {
  safeWrite(KEYS.completedLessons, ids);
}

export function loadCompletedMasterclass(): string[] {
  const data = safeRead<unknown>(KEYS.completedMasterclass, []);
  return Array.isArray(data) ? data.filter((v): v is string => typeof v === 'string') : [];
}

export function saveCompletedMasterclass(ids: string[]): void {
  safeWrite(KEYS.completedMasterclass, ids);
}
