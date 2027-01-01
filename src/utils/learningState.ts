import type { QuestionLearningState } from '../types/question';

export type { QuestionLearningState } from '../types/question';

export type LearningState = Record<string, QuestionLearningState>;

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const CORRECT_INTERVALS = [DAY, 3 * DAY, 7 * DAY, 14 * DAY, 30 * DAY];

/** Number of consecutive correct answers (no mistake, no hint) needed to be exam-ready. */
export const EXAM_READY_THRESHOLD = 2;

/**
 * Check if a question is exam-ready based on consecutiveCorrect streak.
 * Returns true when last element of array >= threshold (default 3).
 */
export const isExamReady = (
  state: Partial<QuestionLearningState> | null | undefined,
): boolean => {
  const streak = state?.consecutiveCorrect;
  if (!streak || streak.length === 0) return false;
  return streak[streak.length - 1] >= EXAM_READY_THRESHOLD;
};

/**
 * Record a question attempt and update the learning state.
 * Correct answers append to consecutiveCorrect array.
 * Incorrect/wrong answers reset the array (streak broken) and count as incorrect.
 * Using hint resets the array but doesn't record as incorrect attempt.
 */
export const recordQuestionAttempt = (
  state: LearningState,
  questionId: string,
  isCorrect: boolean,
  options: { now?: number; responseTimeSec?: number; usedHint?: boolean } = {},
): LearningState => {
  const now = options.now ?? Date.now();
  const current = state[questionId];
  const usedHint = options.usedHint ?? false;
  // Exam-ready streak counts only correct answers with no hint.
  const streakedCorrect = isCorrect && !usedHint;

  const attempts = (current?.attempts ?? 0) + 1;
  const correctAttempts = (current?.correctAttempts ?? 0) + (isCorrect ? 1 : 0);

  // Update consecutiveCorrect array: append (streak length + 1) on correct-without-hint, reset on mistake/hint
  const previousStreak = current?.consecutiveCorrect ?? [];
  const newConsecutiveCorrect = streakedCorrect
    ? [...previousStreak, (previousStreak.length ?? 0) + 1]
    : [];

  // Calculate review stage (only advances for correct answers without hints)
  const baseStage =
    current?.reviewStage ?? current?.consecutiveCorrect?.length ?? 0;
  const reviewStage = streakedCorrect
    ? Math.min(baseStage + 1, CORRECT_INTERVALS.length)
    : 0;

  // Calculate next review interval
  const nextReviewAt = streakedCorrect
    ? now + CORRECT_INTERVALS[Math.max(0, reviewStage - 1)]
    : now + 10 * MINUTE; // wrong answer or hint used: reset to immediate review (10 minutes)

  // Calculate lapses (only for wrong answers, not hints)
  const newLapses =
    (current?.lapses ?? 0) +
    (!isCorrect && (current?.correctAttempts ?? 0) > 0 ? 1 : 0);

  const responseTime = options.responseTimeSec;
  const previousAverage = current?.averageResponseTimeSec;
  const averageResponseTimeSec: number =
    responseTime === undefined
      ? (previousAverage ?? current?.lastResponseTimeSec ?? 0)
      : Math.round(
          (((previousAverage ?? 0) * (attempts - 1) + responseTime) /
            attempts) *
            10,
        ) / 10;

  return {
    ...state,
    [questionId]: {
      attempts,
      correctAttempts,
      incorrectAttempts:
        (current?.incorrectAttempts ?? 0) + (!isCorrect ? 1 : 0),
      consecutiveCorrect: newConsecutiveCorrect,
      reviewStage,
      lapses: newLapses,
      lastAttemptAt: now,
      lastResult: isCorrect ? 'correct' : 'incorrect',
      nextReviewAt,
      usedHint,
      lastResponseTimeSec: responseTime ?? current?.lastResponseTimeSec,
      averageResponseTimeSec,
    },
  };
};

/**
 * Get question IDs that are due for review (attempts > 0 and nextReviewAt <= now)
 */
export const getDueQuestionIds = (
  state: LearningState,
  now = Date.now(),
): string[] =>
  Object.entries(state)
    .filter(
      ([, item]) =>
        item.attempts > 0 && item.nextReviewAt <= now && !isExamReady(item),
    )
    .sort(([, a], [, b]) => a.nextReviewAt - b.nextReviewAt)
    .map(([questionId]) => questionId);

/**
 * Get questions that are NOT exam-ready (need review).
 * These are candidates for the review queue.
 */
export const getNotExamReadyQuestionIds = (state: LearningState): string[] =>
  Object.entries(state)
    .filter(([, item]) => !isExamReady(item))
    .map(([questionId]) => questionId);

/**
 * Get all question IDs that still need review, including questions with no recorded attempts.
 */
export const getReviewQuestionIds = (
  questionIds: string[],
  state: LearningState,
): string[] =>
  questionIds.filter((questionId) => !isExamReady(state[questionId]));

/**
 * Get questions that ARE exam-ready (mastered).
 * These can be excluded from review queues.
 */
export const getExamReadyQuestionIds = (state: LearningState): string[] =>
  Object.entries(state)
    .filter(([, item]) => isExamReady(item))
    .map(([questionId]) => questionId);
