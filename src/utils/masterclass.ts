import { MasterclassChapter, MasterclassModule } from '../types/api';

export interface ChapterProgress {
  chapterId: string;
  total: number;
  completed: number;
  percentage: number;
}

export interface CourseProgress {
  total: number;
  completed: number;
  percentage: number;
  byChapter: Record<string, ChapterProgress>;
}

export function flattenModules(chapters: MasterclassChapter[]): MasterclassModule[] {
  return chapters.flatMap((chapter) => chapter.modules);
}

export function calculateCourseProgress(
  chapters: MasterclassChapter[],
  completedIds: string[]
): CourseProgress {
  const doneSet = new Set(completedIds);
  const byChapter: Record<string, ChapterProgress> = {};
  let total = 0;
  let completed = 0;

  for (const chapter of chapters) {
    const chTotal = chapter.modules.length;
    const chCompleted = chapter.modules.filter((m) => doneSet.has(m.id)).length;
    const chPct = chTotal > 0 ? Math.round((chCompleted / chTotal) * 100) : 0;

    byChapter[chapter.id] = {
      chapterId: chapter.id,
      total: chTotal,
      completed: chCompleted,
      percentage: chPct,
    };

    total += chTotal;
    completed += chCompleted;
  }

  return {
    total,
    completed,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    byChapter,
  };
}

export function getAdjacentModules(
  chapters: MasterclassChapter[],
  moduleId: string
): { prev: MasterclassModule | null; next: MasterclassModule | null } {
  const all = flattenModules(chapters);
  const idx = all.findIndex((m) => m.id === moduleId);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
