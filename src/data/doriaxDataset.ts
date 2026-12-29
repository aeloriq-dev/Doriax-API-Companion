import { ApiEntry } from '../types/api';
import { ENTRIES_PART_1 } from './entriesPart1';
import { ENTRIES_PART_2 } from './entriesPart2';
import { ENTRIES_PART_3 } from './entriesPart3';

export const BUILTIN_DORIAX_ENTRIES: ApiEntry[] = [
  ...ENTRIES_PART_1,
  ...ENTRIES_PART_2,
  ...ENTRIES_PART_3,
];
