import { LessonContent } from '../types/lesson';
import { HLD_LESSONS } from './hldLessons';
import { HLD_UNIT1_LESSONS } from './hldUnit1Lessons';
import { LLD_LESSONS } from './lldLessons';
import { LLD_UNIT2_LESSONS } from './lldUnit2Lessons';

const ALL_LESSONS: Record<string, LessonContent> = {
  ...HLD_LESSONS,
  ...HLD_UNIT1_LESSONS,
  ...LLD_LESSONS,
  ...LLD_UNIT2_LESSONS,
};

export function getLessonContent(subtopicId: string): LessonContent | null {
  return ALL_LESSONS[subtopicId] ?? null;
}

export function hasLessonContent(subtopicId: string): boolean {
  return Boolean(ALL_LESSONS[subtopicId]);
}
