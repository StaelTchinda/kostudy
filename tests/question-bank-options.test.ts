import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const questionBank = await readFile(
  new URL('../src/screens/QuestionBankScreen.tsx', import.meta.url),
  'utf8',
);

test('question bank import and export options use a touch-operable disclosure', () => {
  assert.match(
    questionBank,
    /<details[^>]*className="dropdown dropdown-end"[\s\S]*?<summary[\s\S]*?questionBankScreen\.options[\s\S]*?<\/summary>[\s\S]*?questionBankScreen\.import[\s\S]*?questionBankScreen\.export[\s\S]*?<\/details>/,
  );
});
