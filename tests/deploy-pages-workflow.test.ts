import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const workflow = await readFile(
  new URL('../.github/workflows/deploy-pages.yml', import.meta.url),
  'utf8',
);

test('deploy runs when assembly succeeds despite a skipped optional preview build', () => {
  const deployJob = workflow.match(
    /^  deploy:\n((?:^(?!  [\w-]+:).*\n?)*)/m,
  )?.[1];

  assert.ok(deployJob, 'deploy job exists');
  assert.match(
    deployJob,
    /^    if:\s*\$\{\{\s*!cancelled\(\)\s*&&\s*needs\.assemble\.result\s*==\s*'success'\s*\}\}/m,
  );
});
