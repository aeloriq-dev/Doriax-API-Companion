import { ApiEntry, ChangelogEntry, UpdatePackResult, UpdateTag } from '../types/api';
import { parseImportedDocs } from './importer';

const VALID_UPDATE_TAGS = new Set<UpdateTag>([
  'v0.9',
  'upcoming',
  'deprecated',
  'breaking',
  'feature',
]);

function normalizeUpdateTags(raw: unknown, version: string): UpdateTag[] {
  const tags: UpdateTag[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === 'string' && VALID_UPDATE_TAGS.has(item as UpdateTag)) {
        tags.push(item as UpdateTag);
      }
    }
  }
  if (tags.length === 0) {
    if (/0\.9/.test(version)) tags.push('v0.9', 'feature');
    else tags.push('upcoming', 'feature');
  }
  return Array.from(new Set(tags));
}

function normalizeChangelogItem(raw: Record<string, unknown>, idx: number): ChangelogEntry | null {
  const title =
    typeof raw.title === 'string' && raw.title.trim()
      ? raw.title.trim()
      : typeof raw.name === 'string' && raw.name.trim()
        ? raw.name.trim()
        : '';
  if (!title) return null;

  const version =
    typeof raw.version === 'string' && raw.version.trim()
      ? raw.version.trim()
      : typeof raw.tag_name === 'string' && raw.tag_name.trim()
        ? raw.tag_name.trim()
        : 'v0.10';

  const summaryEn =
    typeof raw.whatChanged === 'string'
      ? raw.whatChanged
      : typeof raw.whatChanged === 'object' && raw.whatChanged !== null && 'en' in raw.whatChanged
        ? String((raw.whatChanged as { en?: unknown }).en ?? '')
        : typeof raw.body === 'string'
          ? raw.body.slice(0, 600).trim()
          : `Release update entry for ${title}.`;

  const summaryMl =
    typeof raw.whatChanged === 'object' && raw.whatChanged !== null && 'ml' in raw.whatChanged
      ? String((raw.whatChanged as { ml?: unknown }).ml ?? summaryEn)
      : summaryEn;

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const oldApi =
    raw.oldApi && typeof raw.oldApi === 'object'
      ? {
          luaCode: String((raw.oldApi as { luaCode?: unknown }).luaCode ?? ''),
          cppCode: String((raw.oldApi as { cppCode?: unknown }).cppCode ?? ''),
        }
      : undefined;

  const newApi =
    raw.newApi && typeof raw.newApi === 'object'
      ? {
          luaCode: String((raw.newApi as { luaCode?: unknown }).luaCode ?? ''),
          cppCode: String((raw.newApi as { cppCode?: unknown }).cppCode ?? ''),
        }
      : undefined;

  const date =
    typeof raw.date === 'string'
      ? raw.date
      : typeof raw.published_at === 'string'
        ? raw.published_at.slice(0, 10)
        : undefined;

  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `upd-custom-${slug || idx}-${idx}`,
    version,
    title,
    date,
    tags: normalizeUpdateTags(raw.tags, version),
    source: 'imported',
    whatChanged: { en: summaryEn, ml: summaryMl },
    oldApi: oldApi && (oldApi.luaCode || oldApi.cppCode) ? oldApi : undefined,
    newApi: newApi && (newApi.luaCode || newApi.cppCode) ? newApi : undefined,
    relatedApiId: typeof raw.relatedApiId === 'string' ? raw.relatedApiId : undefined,
  };
}

export function parseUpdatePack(rawInput: string): UpdatePackResult {
  const input = rawInput.trim();
  if (!input) {
    return {
      entries: [],
      changelog: [],
      warnings: ['Paste or upload a JSON/Markdown update pack first.'],
      format: 'json',
    };
  }

  // Try JSON (Update Pack, API Snapshot, or GitHub Releases API array/object)
  if (input.startsWith('{') || input.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(input);

      // GitHub Releases API array or single release object
      const isGhReleaseItem = (item: unknown): item is Record<string, unknown> =>
        typeof item === 'object' && item !== null && 'tag_name' in item && 'body' in item;

      if (Array.isArray(parsed) && parsed.length > 0 && isGhReleaseItem(parsed[0])) {
        const changelog = parsed
          .filter(isGhReleaseItem)
          .slice(0, 15)
          .map((rel, i) =>
            normalizeChangelogItem(
              {
                id: `gh-rel-${String(rel.tag_name)}`,
                version: String(rel.tag_name),
                title: String(rel.name || rel.tag_name),
                date: typeof rel.published_at === 'string' ? rel.published_at.slice(0, 10) : undefined,
                body: typeof rel.body === 'string' ? rel.body : 'Release notes published on GitHub.',
                tags: /0\.9/.test(String(rel.tag_name)) ? ['v0.9', 'feature'] : ['upcoming', 'feature'],
              },
              i
            )
          )
          .filter((c): c is ChangelogEntry => c !== null);

        return { entries: [], changelog, warnings: [], format: 'github-release' };
      }

      if (isGhReleaseItem(parsed)) {
        const single = normalizeChangelogItem(
          {
            id: `gh-rel-${String(parsed.tag_name)}`,
            version: String(parsed.tag_name),
            title: String(parsed.name || parsed.tag_name),
            date: typeof parsed.published_at === 'string' ? parsed.published_at.slice(0, 10) : undefined,
            body: typeof parsed.body === 'string' ? parsed.body : 'Release notes published on GitHub.',
            tags: /0\.9/.test(String(parsed.tag_name)) ? ['v0.9', 'feature'] : ['upcoming', 'feature'],
          },
          0
        );
        return {
          entries: [],
          changelog: single ? [single] : [],
          warnings: [],
          format: 'github-release',
        };
      }

      // Combined Update Pack { version?, changelog?: [...], entries?: [...] }
      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) && 'changelog' in parsed) {
        const pack = parsed as { changelog?: unknown; entries?: unknown };
        const rawLog = Array.isArray(pack.changelog) ? pack.changelog : [];
        const changelog = rawLog
          .filter((x): x is Record<string, unknown> => typeof x === 'object' && x !== null)
          .map((item, idx) => normalizeChangelogItem(item, idx))
          .filter((c): c is ChangelogEntry => c !== null);

        const apiRes = Array.isArray(pack.entries)
          ? parseImportedDocs(JSON.stringify(pack.entries), 'json')
          : { entries: [], warnings: [], format: 'json' as const };

        return {
          entries: apiRes.entries,
          changelog,
          warnings: apiRes.warnings,
          format: 'json',
        };
      }

      // Standard API Snapshot fallback
      const apiRes = parseImportedDocs(input, 'json');
      return {
        entries: apiRes.entries,
        changelog: [],
        warnings: apiRes.warnings,
        format: apiRes.format,
      };
    } catch (err) {
      return {
        entries: [],
        changelog: [],
        warnings: [`Invalid JSON syntax: ${err instanceof Error ? err.message : 'parse error'}`],
        format: 'json',
      };
    }
  }

  // Markdown / HTML fallback: extract changelog sections + API snippets
  const apiRes = parseImportedDocs(input);
  const changelog: ChangelogEntry[] = apiRes.entries.slice(0, 12).map((entry, idx) => ({
    id: `upd-md-${entry.id}-${idx}`,
    version: 'Imported',
    title: entry.name,
    tags: ['feature'],
    source: 'imported',
    whatChanged: entry.whatItIs,
    relatedApiId: entry.id,
  }));

  return {
    entries: apiRes.entries,
    changelog,
    warnings: apiRes.warnings,
    format: apiRes.format,
  };
}

export function filterChangelog(
  items: ChangelogEntry[],
  tag: 'all' | UpdateTag,
  query: string
): ChangelogEntry[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (tag !== 'all' && !item.tags.includes(tag)) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.version.toLowerCase().includes(q) ||
      item.whatChanged.en.toLowerCase().includes(q) ||
      item.whatChanged.ml.toLowerCase().includes(q)
    );
  });
}

export function mergeEntriesById<T extends { id: string }>(imported: T[], builtin: T[]): T[] {
  if (imported.length === 0) return builtin;
  const importedIds = new Set(imported.map((item) => item.id));
  return [...imported, ...builtin.filter((item) => !importedIds.has(item.id))];
}
