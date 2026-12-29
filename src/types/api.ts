export type CodeLanguage = 'lua' | 'cpp';

export type UiLanguage = 'en' | 'ml' | 'es' | 'ru' | 'de' | 'zh';

export type CategoryId =
  | 'core-ecs'
  | '2d-tools'
  | '3d-physics'
  | 'visual-shaders'
  | 'rendering-env'
  | 'networking-tools'
  | 'input'
  | 'audio'
  | 'ui-gui'
  | 'data-storage'
  | 'camera-export';

export type ContextTag =
  | 'Lua Script'
  | 'C++ Script'
  | 'Logic Graph'
  | 'Shader Graph'
  | '2D Scene'
  | '3D Scene'
  | 'Editor Tool'
  | 'UI'
  | 'Physics'
  | 'Multiplayer';

export type FilterKey =
  | 'all'
  | 'lua'
  | 'cpp'
  | '2d'
  | '3d'
  | 'graphs'
  | 'physics'
  | 'rendering'
  | 'multiplayer'
  | 'input'
  | 'audio'
  | 'ui'
  | 'data'
  | 'camera-export';

export interface LocalizedText {
  en: string;
  ml: string;
}

export interface ApiParameter {
  name: string;
  type: string;
  defaultValue: string;
  meaning: LocalizedText;
}

export interface ApiEntry {
  id: string;
  name: string;
  signature: string;
  kind: 'class' | 'component' | 'system' | 'hook' | 'node' | 'tool';
  category: CategoryId;
  isNewInV09?: boolean;
  header?: string;
  source?: 'builtin' | 'imported';
  whatItIs: LocalizedText;
  includedItems?: string[];
  whereToUse: ContextTag[];
  whereNote?: LocalizedText;
  howToUse: {
    en: string[];
    ml: string[];
  };
  luaCode: string;
  cppCode: string;
  parameters: ApiParameter[];
  notes?: LocalizedText;
  deprecationNote?: LocalizedText;
  tags: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

export interface DocsImportResult {
  entries: ApiEntry[];
  warnings: string[];
  format: 'json' | 'markdown' | 'html';
}

export type AppTab = 'api' | 'updates' | 'lessons' | 'masterclass';

export type UpdateTag =
  | 'v0.9'
  | 'upcoming'
  | 'deprecated'
  | 'breaking'
  | 'feature';

export interface ChangelogEntry {
  id: string;
  version: string;
  title: string;
  date?: string;
  tags: UpdateTag[];
  source?: 'builtin' | 'imported';
  whatChanged: LocalizedText;
  oldApi?: {
    luaCode: string;
    cppCode: string;
  };
  newApi?: {
    luaCode: string;
    cppCode: string;
  };
  relatedApiId?: string;
  notes?: LocalizedText;
}

export interface UpdatePackResult {
  entries: ApiEntry[];
  changelog: ChangelogEntry[];
  warnings: string[];
  format: 'json' | 'markdown' | 'github-release' | 'html';
}

export interface LessonParameter {
  name: string;
  type: string;
  meaning: LocalizedText;
}

export interface LessonEntry {
  id: string;
  order: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enthinu: LocalizedText;
  enthukond: LocalizedText;
  eppoUse: LocalizedText[];
  eppoAvoid: LocalizedText[];
  enganeSteps: {
    en: string[];
    ml: string[];
  };
  luaCode: string;
  cppCode: string;
  parameters: LessonParameter[];
  rules: {
    en: string[];
    ml: string[];
  };
  relatedApiIds: string[];
}

export interface MasterclassNode {
  id: string;
  label: string;
  role: 'input' | 'logic' | 'physics' | 'action' | 'output';
  detail?: LocalizedText;
}

export interface CheatSheetItem {
  id: string;
  title: LocalizedText;
  lang: 'lua' | 'cpp' | 'shell';
  code: string;
}

export interface MasterclassModule {
  id: string;
  chapterId: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  duration: string;
  level: 'Zero to Hero' | 'Beginner' | 'Intermediate' | 'Pro Ship';
  enthinu: LocalizedText;
  enthukond: LocalizedText;
  eppoUse: LocalizedText[];
  eppoAvoid: LocalizedText[];
  enganeSteps: {
    en: string[];
    ml: string[];
  };
  graphNodes?: MasterclassNode[];
  luaCode: string;
  cppCode: string;
  rules: {
    en: string[];
    ml: string[];
  };
  proTip: {
    label: LocalizedText;
    body: LocalizedText;
  };
  cheatSheet: CheatSheetItem[];
  relatedApiIds: string[];
}

export interface MasterclassChapter {
  id: string;
  number: number;
  title: LocalizedText;
  tagline: LocalizedText;
  modules: MasterclassModule[];
}

