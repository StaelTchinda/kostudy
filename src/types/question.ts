// The type of question, which will determine how it's rendered and graded.
export type QuestionType =
  'multiple-choice' | 'true-false' | 'fill-in-the-blank';

// Base interface with properties common to all question types.
export interface QuestionBase {
  id: string;
  type: QuestionType;
  category: string;
  question: string;
  imageUrl?: string; // Optional image for the question
  explanation: string;
  hint?: string; // Optional hint shown before answering
  difficulty: 'easy' | 'medium' | 'hard';
  source?: 'default' | 'custom'; // Optional property to track question origin
}

// Specific interface for Multiple Choice questions.
export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: string | string[]; // Can be a single answer or multiple
}

// Specific interface for True/False questions.
export interface TrueFalseQuestion extends QuestionBase {
  type: 'true-false';
  correctAnswer: boolean; // Use boolean for clarity
}

// Specific interface for Fill-in-the-Blank questions.
export interface FillInTheBlankQuestion extends QuestionBase {
  type: 'fill-in-the-blank';
  correctAnswer: string; // The exact string to match
}

// A union of all possible question types.
export type Question =
  MultipleChoiceQuestion | TrueFalseQuestion | FillInTheBlankQuestion;
// Per-question learning progress tracked across quiz attempts.
export interface QuestionLearningState {
  attempts: number;
  correctAttempts: number;
  incorrectAttempts: number;
  // Each consecutive correct answer in sequence, e.g. [1,2,3]. Reset to [] on a mistake or hint.
  consecutiveCorrect: number[];
  reviewStage: number;
  lapses: number;
  lastAttemptAt: number;
  lastResult: 'correct' | 'incorrect';
  nextReviewAt: number;
  // True when a hint was shown for the most recent attempt on this question.
  usedHint?: boolean;
  lastResponseTimeSec?: number;
  averageResponseTimeSec?: number;
}
