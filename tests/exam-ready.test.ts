import assert from 'node:assert/strict';
import test from 'node:test';
import { isExamReady } from '../src/utils/learningState.ts';

// Test isExamReady helper function
test('isExamReady returns false when consecutiveCorrect array is empty', () => {
  const state = {
    attempts: 0,
    correctAttempts: 0,
    incorrectAttempts: 0,
    consecutiveCorrect: [],
    reviewStage: 0,
    lapses: 0,
    lastAttemptAt: Date.now(),
    lastResult: 'correct',
    nextReviewAt: Date.now(),
  };

  assert.strictEqual(isExamReady(state), false);
});

test('isExamReady returns false when consecutive streak is less than threshold', () => {
  const state = {
    attempts: 5,
    correctAttempts: 5,
    incorrectAttempts: 0,
    consecutiveCorrect: [1, 2],
    reviewStage: 2,
    lapses: 0,
    lastAttemptAt: Date.now(),
    lastResult: 'correct',
    nextReviewAt: Date.now() + 86400000, // 1 day from now
  };

  assert.strictEqual(isExamReady(state), false);
});

test('isExamReady returns true when consecutive streak is exactly threshold (3)', () => {
  const state = {
    attempts: 5,
    correctAttempts: 5,
    incorrectAttempts: 0,
    consecutiveCorrect: [1, 2, 3],
    reviewStage: 3,
    lapses: 0,
    lastAttemptAt: Date.now(),
    lastResult: 'correct',
    nextReviewAt: Date.now() + 86400000, // 1 day from now
  };

  assert.strictEqual(isExamReady(state), true);
});

test('isExamReady returns true when consecutive streak exceeds threshold', () => {
  const state = {
    attempts: 7,
    correctAttempts: 7,
    incorrectAttempts: 0,
    consecutiveCorrect: [1, 2, 3, 4, 5],
    reviewStage: 5,
    lapses: 0,
    lastAttemptAt: Date.now(),
    lastResult: 'correct',
    nextReviewAt: Date.now() + 1609459200000, // 30 days from now
  };

  assert.strictEqual(isExamReady(state), true);
});

// ---- recordQuestionAttempt streak semantics ----
import {
  recordQuestionAttempt,
  getDueQuestionIds,
  getExamReadyQuestionIds,
  getNotExamReadyQuestionIds,
  getReviewQuestionIds,
  EXAM_READY_THRESHOLD,
} from '../src/utils/learningState.ts';
import type { LearningState } from '../src/utils/learningState.ts';

test('EXAM_READY_THRESHOLD is 3', () => {
  assert.strictEqual(EXAM_READY_THRESHOLD, 3);
});

test('three correct answers in a row produce consecutiveCorrect=[1,2,3] and exam-ready', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1]);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1, 2]);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1, 2, 3]);
  assert.strictEqual(isExamReady(state.q1), true);
  assert.strictEqual(state.q1.incorrectAttempts, 0);
});

test('a 4th wrong answer after exam-ready resets consecutiveCorrect to []', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.strictEqual(isExamReady(state.q1), true);
  state = recordQuestionAttempt(state, 'q1', false);
  assert.deepEqual(state.q1.consecutiveCorrect, []);
  assert.strictEqual(isExamReady(state.q1), false);
  assert.strictEqual(state.q1.incorrectAttempts, 1);
});

test('wrong answer resets streak and then correct starts again at [1]', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', false);
  assert.deepEqual(state.q1.consecutiveCorrect, []);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1]);
});

test('hint on correct answer resets streak but does NOT count as incorrect', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1, 2]);
  const incorrectBefore = state.q1.incorrectAttempts;
  state = recordQuestionAttempt(state, 'q1', true, { usedHint: true });
  assert.deepEqual(state.q1.consecutiveCorrect, []);
  assert.strictEqual(isExamReady(state.q1), false);
  assert.strictEqual(state.q1.incorrectAttempts, incorrectBefore);
  // attempt is still counted, and correctness still tracked
  assert.strictEqual(state.q1.attempts, 3);
  assert.strictEqual(state.q1.correctAttempts, 3);
});

test('after a hint, a plain correct answer starts streak at [1] again', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', true, { usedHint: true });
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1]);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1, 2]);
  state = recordQuestionAttempt(state, 'q1', true);
  assert.deepEqual(state.q1.consecutiveCorrect, [1, 2, 3]);
  assert.strictEqual(isExamReady(state.q1), true);
});

test('getExamReadyQuestionIds and getNotExamReadyQuestionIds partition questions', () => {
  let state: LearningState = {};
  // ready: 3 in a row
  state = recordQuestionAttempt(state, 'ready', true);
  state = recordQuestionAttempt(state, 'ready', true);
  state = recordQuestionAttempt(state, 'ready', true);
  // not ready: only 2
  state = recordQuestionAttempt(state, 'review', true);
  state = recordQuestionAttempt(state, 'review', true);
  assert.deepEqual(getExamReadyQuestionIds(state), ['ready']);
  assert.deepEqual(getNotExamReadyQuestionIds(state), ['review']);
});

test('review question ids include every question that is not exam-ready', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'ready', true);
  state = recordQuestionAttempt(state, 'ready', true);
  state = recordQuestionAttempt(state, 'ready', true);
  state = recordQuestionAttempt(state, 'review', true);

  assert.deepEqual(getReviewQuestionIds(['new', 'review', 'ready'], state), [
    'new',
    'review',
  ]);
});

test('scheduled review excludes questions that are already exam-ready', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'ready', true, { now: 0 });
  state = recordQuestionAttempt(state, 'ready', true, { now: 0 });
  state = recordQuestionAttempt(state, 'ready', true, { now: 0 });
  state = recordQuestionAttempt(state, 'review', false, { now: 0 });
  state = {
    ...state,
    ready: { ...state.ready, nextReviewAt: 0 },
    review: { ...state.review, nextReviewAt: 0 },
  };

  assert.deepEqual(getDueQuestionIds(state, 1), ['review']);
});

test('hint usage is not counted as an incorrect answer', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true); // no prior incorrect
  // correct answer while using a hint: streak resets, but incorrectAttempts does not increase
  state = recordQuestionAttempt(state, 'q1', true, { usedHint: true });
  assert.strictEqual(state.q1.incorrectAttempts, 0);
  assert.deepEqual(state.q1.consecutiveCorrect, []);
  // a hint never itself creates an incorrect event
  const incorrectBefore = state.q1.incorrectAttempts;
  state = recordQuestionAttempt(state, 'q1', true, { usedHint: true });
  assert.strictEqual(state.q1.incorrectAttempts, incorrectBefore);
});

test('a wrong answer with a hint resets the streak and counts as a mistake', () => {
  let state: LearningState = {};
  state = recordQuestionAttempt(state, 'q1', true);
  state = recordQuestionAttempt(state, 'q1', false, { usedHint: true });

  assert.deepEqual(state.q1.consecutiveCorrect, []);
  assert.strictEqual(state.q1.incorrectAttempts, 1);
  assert.strictEqual(state.q1.usedHint, true);
});
