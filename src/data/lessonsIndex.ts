import { LessonContent } from '../types/lesson';
import { HLD_LESSONS } from './hldLessons';
import { LLD_LESSONS } from './lldLessons';

const ALL_LESSONS: Record<string, LessonContent> = {
  ...HLD_LESSONS,
  ...LLD_LESSONS,
};

export function getLessonContent(subtopicId: string): LessonContent | null {
  return ALL_LESSONS[subtopicId] ?? null;
}

export function hasLessonContent(subtopicId: string): boolean {
  return Boolean(ALL_LESSONS[subtopicId]);
}
