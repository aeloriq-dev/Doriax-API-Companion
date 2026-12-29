import { ApiEntry, CategoryId, ContextTag, DocsImportResult } from '../types/api';

const VALID_CATEGORIES = new Set<CategoryId>([
  'core-ecs',
  '2d-tools',
  '3d-physics',
  'visual-shaders',
  'rendering-env',
  'networking-tools',
  'input',
  'audio',
  'ui-gui',
  'data-storage',
  'camera-export',
]);

const VALID_CONTEXTS = new Set<ContextTag>([
  'Lua Script',
  'C++ Script',
  'Logic Graph',
  'Shader Graph',
  '2D Scene',
  '3D Scene',
  'Editor Tool',
  'UI',
  'Physics',
  'Multiplayer',
]);

function inferCategory(text: string): CategoryId {
  const lower = text.toLowerCase();
  if (/keyboard|mouse|touch|gamepad|input/.test(lower)) return 'input';
  if (/audio|sound|music|soloud|sfx/.test(lower)) return 'audio';
  if (/button|label|panel|progress|anchor|gui|\bui\b/.test(lower)) return 'ui-gui';
  if (/save|load|json|file|storage|assetmanager/.test(lower)) return 'data-storage';
  if (/camera|export|android|ios|html5|windows|macos|linux/.test(lower)) return 'camera-export';
  if (/tilemap|sprite|skeleton2d|box2d|2d/.test(lower)) return '2d-tools';
  if (/jolt|ragdoll|cloth|softbody|terrain|iksolver|3d character/.test(lower)) return '3d-physics';
  if (/shader graph|logic graph|compute|glsl/.test(lower)) return 'visual-shaders';
  if (/ocean|fog|sky|pbr|clustered|ao|render/.test(lower)) return 'rendering-env';
  if (/multiplayer|rpc|network|mcp|plugin|editor/.test(lower)) return 'networking-tools';
  return 'core-ecs';
}

function sanitizeId(raw: string, index: number): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `custom-${slug || 'entry'}-${index}`;
}

function normalizeJsonItem(raw: Record<string, unknown>, index: number): ApiEntry | null {
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : '';
  if (!name) return null;

  const summaryEn =
    typeof raw.whatItIs === 'string'
      ? raw.whatItIs
      : typeof raw.whatItIs === 'object' && raw.whatItIs !== null && 'en' in raw.whatItIs
        ? String((raw.whatItIs as { en?: unknown }).en ?? '')
        : typeof raw.description === 'string'
          ? raw.description
          : `Imported API entry for ${name}.`;

  const summaryMl =
    typeof raw.whatItIs === 'object' && raw.whatItIs !== null && 'ml' in raw.whatItIs
      ? String((raw.whatItIs as { ml?: unknown }).ml ?? summaryEn)
      : summaryEn;

  const rawCat = typeof raw.category === 'string' ? (raw.category as CategoryId) : null;
  const category = rawCat && VALID_CATEGORIES.has(rawCat) ? rawCat : inferCategory(`${name} ${summaryEn}`);

  const rawCtx = Array.isArray(raw.whereToUse) ? raw.whereToUse : [];
  const whereToUse = rawCtx.filter((c): c is ContextTag => typeof c === 'string' && VALID_CONTEXTS.has(c as ContextTag));
  if (whereToUse.length === 0) {
    whereToUse.push('Lua Script', 'C++ Script');
  }

  const howEn = Array.isArray(raw.howToUse)
    ? raw.howToUse.map(String).filter(Boolean)
    : typeof raw.howToUse === 'object' && raw.howToUse !== null && 'en' in raw.howToUse && Array.isArray((raw.howToUse as { en?: unknown }).en)
      ? ((raw.howToUse as { en: unknown[] }).en).map(String).filter(Boolean)
      : ['Import or attach this module in your Doriax v0.9 scene.', 'Configure parameters and call from init() or update(dt).'];

  const howMl =
    typeof raw.howToUse === 'object' && raw.howToUse !== null && 'ml' in raw.howToUse && Array.isArray((raw.howToUse as { ml?: unknown }).ml)
      ? ((raw.howToUse as { ml: unknown[] }).ml).map(String).filter(Boolean)
      : howEn;

  const params = Array.isArray(raw.parameters)
    ? raw.parameters
        .filter((p): p is Record<string, unknown> => typeof p === 'object' && p !== null && typeof (p as { name?: unknown }).name === 'string')
        .map((p) => ({
          name: String(p.name),
          type: typeof p.type === 'string' ? p.type : 'any',
          defaultValue: typeof p.defaultValue === 'string' ? p.defaultValue : '—',
          meaning:
            typeof p.meaning === 'string'
              ? { en: p.meaning, ml: p.meaning }
              : typeof p.meaning === 'object' && p.meaning !== null
                ? {
                    en: String((p.meaning as { en?: unknown }).en ?? ''),
                    ml: String((p.meaning as { ml?: unknown }).ml ?? (p.meaning as { en?: unknown }).en ?? ''),
                  }
                : { en: 'Parameter description', ml: 'Parameter description' },
        }))
    : [];

  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : sanitizeId(name, index),
    name,
    signature: typeof raw.signature === 'string' && raw.signature.trim() ? raw.signature.trim() : name,
    kind:
      raw.kind === 'class' ||
      raw.kind === 'component' ||
      raw.kind === 'system' ||
      raw.kind === 'hook' ||
      raw.kind === 'node' ||
      raw.kind === 'tool'
        ? raw.kind
        : 'class',
    category,
    isNewInV09: Boolean(raw.isNewInV09),
    header: typeof raw.header === 'string' ? raw.header : undefined,
    source: 'imported',
    whatItIs: { en: summaryEn, ml: summaryMl },
    whereToUse,
    howToUse: { en: howEn, ml: howMl },
    luaCode:
      typeof raw.luaCode === 'string' && raw.luaCode.trim()
        ? raw.luaCode
        : `-- Example usage for ${name}\nlocal obj = ${name.replace(/[^a-zA-Z0-9_]/g, '')}(self.scene)`,
    cppCode:
      typeof raw.cppCode === 'string' && raw.cppCode.trim()
        ? raw.cppCode
        : `#include "Doriax.h"\nusing namespace doriax;\n// Example usage for ${name}`,
    parameters: params,
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [category, 'imported'],
  };
}

function parseMarkdownSnapshot(source: string): DocsImportResult {
  const sections = source.split(/^##\s+/m).map((s) => s.trim()).filter(Boolean);
  const entries: ApiEntry[] = [];
  const warnings: string[] = [];

  for (let i = 0; i < sections.length; i++) {
    const block = sections[i];
    const lines = block.split('\n');
    const heading = lines[0].replace(/^#+\s*/, '').trim();
    if (!heading || heading.length > 80) continue;

    const luaMatch = block.match(/```lua\s*\n([\s\S]*?)```/i);
    const cppMatch = block.match(/```(?:cpp|c\+\+|cxx)\s*\n([\s\S]*?)```/i);

    const prose = block
      .slice(lines[0].length)
      .replace(/```[\s\S]*?```/g, '')
      .replace(/[#*_>`]/g, '')
      .trim()
      .split(/\n{2,}/)
      .map((p) => p.replace(/\s+/g, ' ').trim())
      .filter(Boolean);

    const summary = prose[0] || `Documentation imported from Markdown section "${heading}".`;
    const whereToUse: ContextTag[] = [];
    if (luaMatch) whereToUse.push('Lua Script');
    if (cppMatch) whereToUse.push('C++ Script');
    if (whereToUse.length === 0) whereToUse.push('Lua Script', 'C++ Script');

    entries.push({
      id: sanitizeId(heading, i),
      name: heading,
      signature: heading,
      kind: 'class',
      category: inferCategory(`${heading} ${summary}`),
      source: 'imported',
      whatItIs: { en: summary, ml: summary },
      whereToUse,
      howToUse: {
        en: prose.length > 1 ? prose.slice(1, 4) : ['Review the imported snippet below and adjust paths for your scene.'],
        ml: prose.length > 1 ? prose.slice(1, 4) : ['താഴെയുള്ള കോഡ് ഉദാഹരണം പരിശോധിച്ച് നിങ്ങളുടെ സീനിൽ ചേർക്കുക.'],
      },
      luaCode: luaMatch ? luaMatch[1].trim() : `-- No Lua block provided for ${heading}`,
      cppCode: cppMatch ? cppMatch[1].trim() : `// No C++ block provided for ${heading}`,
      parameters: [],
      tags: ['imported', 'markdown'],
    });
  }

  if (entries.length === 0) {
    warnings.push('No "## Heading" sections were found in the Markdown content.');
  }

  return { entries, warnings, format: 'markdown' };
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function parseHtmlSnapshot(source: string): DocsImportResult {
  const entries: ApiEntry[] = [];
  const warnings: string[] = [];
  const headingRegex = /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi;
  const matches = [...source.matchAll(headingRegex)];

  for (let i = 0; i < matches.length; i++) {
    const title = stripHtmlTags(matches[i][1]);
    if (!title || title.length > 80) continue;
    const start = (matches[i].index ?? 0) + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index ?? source.length : source.length;
    const chunk = source.slice(start, end);

    const codeMatches = [...chunk.matchAll(/<pre[^>]*>[\s\S]*?<code[^>]*>([\s\S]*?)<\/code>[\s\S]*?<\/pre>/gi)];
    const firstCode = codeMatches[0] ? stripHtmlTags(codeMatches[0][1]) : '';
    const textOnly = stripHtmlTags(chunk.replace(/<pre[\s\S]*?<\/pre>/gi, '')).slice(0, 320);

    entries.push({
      id: sanitizeId(title, i),
      name: title,
      signature: title,
      kind: 'class',
      category: inferCategory(`${title} ${textOnly}`),
      source: 'imported',
      whatItIs: { en: textOnly || `Imported HTML doc section for ${title}.`, ml: textOnly || `Imported HTML doc section for ${title}.` },
      whereToUse: ['Lua Script', 'C++ Script'],
      howToUse: {
        en: ['Verify imported parameters and code syntax against your local Doriax v0.9 headers.'],
        ml: ['നിങ്ങളുടെ Doriax v0.9 headers-നൊപ്പം ഈ വിവരങ്ങൾ പരിശോധിക്കുക.'],
      },
      luaCode: firstCode || `-- Imported from HTML docs: ${title}`,
      cppCode: firstCode && /#include|::|;/.test(firstCode) ? firstCode : `// Imported from HTML docs: ${title}`,
      parameters: [],
      tags: ['imported', 'html'],
    });
  }

  if (entries.length === 0) {
    warnings.push('No HTML heading blocks (<h1>–<h3>) could be extracted.');
  }

  return { entries, warnings, format: 'html' };
}

export function parseImportedDocs(rawInput: string, hintFormat?: 'json' | 'markdown' | 'html'): DocsImportResult {
  const input = rawInput.trim();
  if (!input) {
    return { entries: [], warnings: ['Paste or upload JSON, Markdown, or HTML docs content first.'], format: 'json' };
  }

  const detected: 'json' | 'markdown' | 'html' =
    hintFormat ??
    (input.startsWith('{') || input.startsWith('[')
      ? 'json'
      : /<h[1-3][\s>]/i.test(input) || /<!doctype html/i.test(input)
        ? 'html'
        : 'markdown');

  if (detected === 'json') {
    try {
      const parsed: unknown = JSON.parse(input);
      const list = Array.isArray(parsed)
        ? parsed
        : typeof parsed === 'object' && parsed !== null && 'entries' in parsed && Array.isArray((parsed as { entries?: unknown }).entries)
          ? (parsed as { entries: unknown[] }).entries
          : [parsed];
      const entries: ApiEntry[] = [];
      const warnings: string[] = [];

      list.forEach((item, idx) => {
        if (typeof item === 'object' && item !== null) {
          const normalized = normalizeJsonItem(item as Record<string, unknown>, idx);
          if (normalized) {
            entries.push(normalized);
          } else {
            warnings.push(`Skipped item #${idx + 1} because it was missing a "name" field.`);
          }
        }
      });

      if (entries.length === 0 && warnings.length === 0) {
        warnings.push('JSON contained no valid API entries.');
      }
      return { entries, warnings, format: 'json' };
    } catch (err) {
      return {
        entries: [],
        warnings: [`Invalid JSON syntax: ${err instanceof Error ? err.message : 'parse error'}`],
        format: 'json',
      };
    }
  }

  if (detected === 'html') {
    return parseHtmlSnapshot(input);
  }

  return parseMarkdownSnapshot(input);
}
