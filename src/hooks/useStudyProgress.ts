import { useCallback, useEffect, useMemo, useState } from 'react';
import { HSK3_LESSONS } from '../data/hsk3Lessons';
import { HSK4_LESSONS } from '../data/hsk4Lessons';
import type { CourseId, Lesson, StudyProgress } from '../types/hsk';

const STORAGE_KEYS: Record<CourseId, string> = {
  hsk3: 'hsk3_study_hub_progress_v1',
  hsk4: 'hsk4_study_hub_progress_v1',
};

const EMPTY_PROGRESS: StudyProgress = {
  masteredWords: {},
  starredWords: {},
  quizScores: {},
};

function loadSavedProgress(course: CourseId): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[course]);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredWords: parsed.masteredWords ?? {},
      starredWords: parsed.starredWords ?? {},
      quizScores: parsed.quizScores ?? {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function useStudyProgress(course: CourseId = 'hsk3') {
  const [progressByCourse, setProgressByCourse] = useState<Record<CourseId, StudyProgress>>(() => ({
    hsk3: loadSavedProgress('hsk3'),
    hsk4: loadSavedProgress('hsk4'),
  }));

  const progress = progressByCourse[course];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS[course], JSON.stringify(progress));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [course, progress]);

  const toggleMastered = useCallback(
    (lessonId: number, word: string): boolean => {
      const key = `${lessonId}_${word}`;
      let nextState = false;
      setProgressByCourse((prevAll) => {
        const prev = prevAll[course];
        const nextMastered = { ...prev.masteredWords };
        if (nextMastered[key]) {
          delete nextMastered[key];
          nextState = false;
        } else {
          nextMastered[key] = true;
          nextState = true;
        }
        return {
          ...prevAll,
          [course]: { ...prev, masteredWords: nextMastered },
        };
      });
      return nextState;
    },
    [course]
  );

  const toggleStarred = useCallback(
    (lessonId: number, word: string): boolean => {
      const key = `${lessonId}_${word}`;
      let nextState = false;
      setProgressByCourse((prevAll) => {
        const prev = prevAll[course];
        const nextStarred = { ...prev.starredWords };
        if (nextStarred[key]) {
          delete nextStarred[key];
          nextState = false;
        } else {
          nextStarred[key] = true;
          nextState = true;
        }
        return {
          ...prevAll,
          [course]: { ...prev, starredWords: nextStarred },
        };
      });
      return nextState;
    },
    [course]
  );

  const recordQuizScore = useCallback(
    (lessonId: number, pct: number) => {
      setProgressByCourse((prevAll) => {
        const prev = prevAll[course];
        const prevBest = prev.quizScores[lessonId] ?? 0;
        if (pct < prevBest) return prevAll;
        return {
          ...prevAll,
          [course]: {
            ...prev,
            quizScores: { ...prev.quizScores, [lessonId]: pct },
          },
        };
      });
    },
    [course]
  );

  const resetAllProgress = useCallback(() => {
    setProgressByCourse((prevAll) => ({
      ...prevAll,
      [course]: EMPTY_PROGRESS,
    }));
  }, [course]);

  const getLessonMastery = useCallback(
    (lesson: Lesson): { masteredCount: number; totalCount: number; percentage: number } => {
      const totalCount = lesson.vocab.length;
      if (totalCount === 0) return { masteredCount: 0, totalCount: 0, percentage: 0 };
      let masteredCount = 0;
      for (const item of lesson.vocab) {
        if (progress.masteredWords[`${lesson.id}_${item.w}`]) {
          masteredCount += 1;
        }
      }
      return {
        masteredCount,
        totalCount,
        percentage: Math.round((masteredCount / totalCount) * 100),
      };
    },
    [progress.masteredWords]
  );

  const overallStats = useMemo(() => {
    const courseLessons = course === 'hsk4' ? HSK4_LESSONS : HSK3_LESSONS;
    let totalWords = 0;
    let totalMastered = 0;
    for (const lesson of courseLessons) {
      totalWords += lesson.vocab.length;
      for (const item of lesson.vocab) {
        if (progress.masteredWords[`${lesson.id}_${item.w}`]) {
          totalMastered += 1;
        }
      }
    }
    const starredCount = Object.values(progress.starredWords).filter(Boolean).length;
    const percentage = totalWords > 0 ? Math.round((totalMastered / totalWords) * 100) : 0;
    return { totalWords, totalMastered, starredCount, percentage };
  }, [course, progress.masteredWords, progress.starredWords]);

  return {
    progress,
    overallStats,
    toggleMastered,
    toggleStarred,
    recordQuizScore,
    resetAllProgress,
    getLessonMastery,
  };
}
