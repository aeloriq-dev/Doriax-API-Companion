import { ApiEntry, CategoryId, FilterKey } from '../types/api';

export function matchesFilter(entry: ApiEntry, filter: FilterKey): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'lua':
      return entry.whereToUse.includes('Lua Script') || entry.luaCode.trim().length > 0;
    case 'cpp':
      return entry.whereToUse.includes('C++ Script') || entry.cppCode.trim().length > 0;
    case '2d':
      return entry.category === '2d-tools' || entry.whereToUse.includes('2D Scene') || entry.tags.includes('2d');
    case '3d':
      return (
        entry.category === '3d-physics' ||
        entry.category === 'rendering-env' ||
        entry.whereToUse.includes('3D Scene') ||
        entry.tags.includes('3d')
      );
    case 'graphs':
      return (
        entry.category === 'visual-shaders' ||
        entry.whereToUse.includes('Logic Graph') ||
        entry.whereToUse.includes('Shader Graph')
      );
    case 'physics':
      return entry.whereToUse.includes('Physics') || entry.tags.includes('physics');
    case 'rendering':
      return entry.category === 'rendering-env' || entry.tags.includes('rendering');
    case 'multiplayer':
      return entry.whereToUse.includes('Multiplayer') || entry.tags.includes('multiplayer');
    case 'input':
      return entry.category === 'input' || entry.tags.includes('input');
    case 'audio':
      return entry.category === 'audio' || entry.tags.includes('audio');
    case 'ui':
      return entry.category === 'ui-gui' || entry.whereToUse.includes('UI') || entry.tags.includes('ui');
    case 'data':
      return entry.category === 'data-storage' || entry.tags.includes('storage');
    case 'camera-export':
      return entry.category === 'camera-export' || entry.tags.includes('export') || entry.tags.includes('camera');
    default:
      return true;
  }
}

function fuzzySubsequenceScore(haystack: string, needle: string): number {
  if (!needle) return 1;
  const h = haystack.toLowerCase();
  const n = needle.toLowerCase();

  const exactIdx = h.indexOf(n);
  if (exactIdx === 0) return 120;
  if (exactIdx > 0) return Math.max(60, 100 - exactIdx);

  // Check ordered character subsequence for quick developer typos / initials
  let hi = 0;
  let ni = 0;
  let consecutive = 0;
  let bonus = 0;
  while (hi < h.length && ni < n.length) {
    if (h[hi] === n[ni]) {
      ni++;
      consecutive++;
      bonus += consecutive > 1 ? 6 : 2;
    } else {
      consecutive = 0;
    }
    hi++;
  }
  return ni === n.length ? Math.min(50, 12 + bonus) : 0;
}

export function scoreEntry(entry: ApiEntry, rawQuery: string): number {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return 1;

  const tokens = query.split(/\s+/).filter(Boolean);
  let total = 0;

  for (const token of tokens) {
    const nameScore = fuzzySubsequenceScore(entry.name, token) * 2.2;
    const sigScore = fuzzySubsequenceScore(entry.signature, token) * 1.4;
    const tagScore = entry.tags.some((t) => t.toLowerCase().includes(token)) ? 85 : 0;
    const ctxScore = entry.whereToUse.some((c) => c.toLowerCase().includes(token)) ? 75 : 0;
    const paramScore = entry.parameters.some(
      (p) =>
        p.name.toLowerCase().includes(token) ||
        p.type.toLowerCase().includes(token) ||
        p.meaning.en.toLowerCase().includes(token)
    )
      ? 60
      : 0;
    const bodyScore =
      entry.whatItIs.en.toLowerCase().includes(token) || entry.whatItIs.ml.toLowerCase().includes(token)
        ? 40
        : 0;
    const codeScore =
      entry.luaCode.toLowerCase().includes(token) || entry.cppCode.toLowerCase().includes(token)
        ? 25
        : 0;

    const best = Math.max(nameScore, sigScore, tagScore, ctxScore, paramScore, bodyScore, codeScore);
    if (best === 0) return 0;
    total += best;
  }

  if (entry.isNewInV09) total += 4;
  return total;
}

export interface FilterParams {
  entries: ApiEntry[];
  query: string;
  filter: FilterKey;
  category: CategoryId | 'all' | 'saved';
  savedIds: string[];
}

export function filterEntries({ entries, query, filter, category, savedIds }: FilterParams): ApiEntry[] {
  const savedSet = new Set(savedIds);
  const scored: { entry: ApiEntry; score: number }[] = [];

  for (const entry of entries) {
    if (category === 'saved' && !savedSet.has(entry.id)) continue;
    if (category !== 'all' && category !== 'saved' && entry.category !== category) continue;
    if (!matchesFilter(entry, filter)) continue;

    const s = scoreEntry(entry, query);
    if (s > 0) {
      scored.push({ entry, score: s });
    }
  }

  if (query.trim()) {
    scored.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name));
  }

  return scored.map((item) => item.entry);
}

export function countByCategory(entries: ApiEntry[]): Record<CategoryId, number> {
  const counts: Record<CategoryId, number> = {
    'core-ecs': 0,
    '2d-tools': 0,
    '3d-physics': 0,
    'visual-shaders': 0,
    'rendering-env': 0,
    'networking-tools': 0,
    input: 0,
    audio: 0,
    'ui-gui': 0,
    'data-storage': 0,
    'camera-export': 0,
  };
  for (const entry of entries) {
    counts[entry.category] = (counts[entry.category] ?? 0) + 1;
  }
  return counts;
}
