import { CodeLanguage } from '../types/api';

export type TokenType = 'plain' | 'comment' | 'string' | 'keyword' | 'number' | 'type' | 'func' | 'preproc';

export interface CodeToken {
  type: TokenType;
  text: string;
}

const LUA_KEYWORDS = new Set([
  'local',
  'function',
  'end',
  'if',
  'then',
  'else',
  'elseif',
  'return',
  'not',
  'and',
  'or',
  'true',
  'false',
  'nil',
  'for',
  'in',
  'do',
  'while',
  'repeat',
  'until',
  'self',
]);

const CPP_KEYWORDS = new Set([
  'include',
  'using',
  'namespace',
  'class',
  'struct',
  'public',
  'private',
  'void',
  'auto',
  'const',
  'return',
  'if',
  'else',
  'for',
  'while',
  'true',
  'false',
  'nullptr',
  'override',
  'float',
  'double',
  'int',
  'bool',
  'size_t',
  'DORIAX_INIT',
]);

export function tokenizeCode(code: string, language: CodeLanguage): CodeToken[] {
  const tokens: CodeToken[] = [];
  const keywords = language === 'lua' ? LUA_KEYWORDS : CPP_KEYWORDS;

  const patterns: [TokenType, string][] =
    language === 'lua'
      ? [
          ['comment', '--[^\\n]*'],
          ['string', '"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\''],
          ['number', '\\b\\d+(?:\\.\\d+)?\\b'],
          ['plain', '[A-Za-z_][A-Za-z0-9_]*'],
        ]
      : [
          ['comment', '//[^\\n]*'],
          ['preproc', '#[a-zA-Z_]+'],
          ['string', '"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\''],
          ['number', '\\b\\d+(?:\\.\\d+)?f?\\b'],
          ['plain', '[A-Za-z_][A-Za-z0-9_]*'],
        ];

  const master = new RegExp(patterns.map(([, pat]) => `(${pat})`).join('|'), 'g');
  let lastIndex = 0;

  for (const match of code.matchAll(master)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      tokens.push({ type: 'plain', text: code.slice(lastIndex, start) });
    }

    const groupIdx = match.slice(1).findIndex((g) => g !== undefined);
    const baseType = groupIdx >= 0 ? patterns[groupIdx][0] : 'plain';
    const text = match[0];

    if (baseType === 'plain') {
      if (keywords.has(text)) {
        tokens.push({ type: 'keyword', text });
      } else if (code[start + text.length] === '(') {
        tokens.push({ type: 'func', text });
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(text)) {
        tokens.push({ type: 'type', text });
      } else {
        tokens.push({ type: 'plain', text });
      }
    } else {
      tokens.push({ type: baseType, text });
    }

    lastIndex = start + text.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', text: code.slice(lastIndex) });
  }

  return tokens;
}
