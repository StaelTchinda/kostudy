import React, { useState } from 'react';
import { FillInTheBlankQuestion } from '../../types/question';

interface Props {
  question: FillInTheBlankQuestion;
  selectedAnswer: string | null;
  onAnswerSelect: (answer: string) => void;
  showResult: boolean;
  usedHint?: boolean; // Flag to track if hint was shown for this question
  onShowHint?: () => void; // Callback when hint is shown
  showHintLabel: string;
  hintLabel: string;
}

const FillInTheBlankDisplay: React.FC<Props> = ({
  question,
  selectedAnswer,
  onAnswerSelect,
  showResult,
  usedHint,
  onShowHint,
  showHintLabel,
  hintLabel,
}) => {
  const [inputValue, setInputValue] = useState('');

  // Hint = first word of correct answer; revealed separately, never blocks answering.
  const getHintText = (): string =>
    question.correctAnswer.toLowerCase().trim().split(' ')[0];

  const handleShowHint = () => {
    if (!usedHint && !showResult) {
      onShowHint?.();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAnswerSelect(inputValue.trim());
    }
  };

  const isCorrect =
    selectedAnswer?.toLowerCase() === question.correctAnswer.toLowerCase();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {question.imageUrl && (
        <img
          src={question.imageUrl}
          alt="Question"
          className="w-full h-auto object-cover rounded-lg mb-4"
        />
      )}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={showResult}
        placeholder="Type your answer..."
        className={`w-full px-4 py-3 rounded-2xl border-2 border-b-4 transition-all duration-200
                  ${showResult ? (isCorrect ? 'border-success' : 'border-error') : 'border-base-300 focus:border-primary'}`}
      />
      {/* Hint button - shows first word of answer, does not prevent answering */}
      {!showResult && !usedHint && (
        <button
          type="button"
          onClick={handleShowHint}
          className="btn btn-sm btn-ghost w-full text-xs"
          aria-label={showHintLabel}
        >
          💡 {showHintLabel}
        </button>
      )}
      {usedHint && !showResult && (
        <p className="text-xs text-base-content/70" aria-live="polite">
          💡 {hintLabel}: {getHintText()}
        </p>
      )}
      <button
        type="submit"
        disabled={showResult || !inputValue.trim()}
        className="btn btn-primary rounded-2xl font-bold border-2 border-b-4 w-full"
      >
        Submit
      </button>
    </form>
  );
};

export default FillInTheBlankDisplay;
