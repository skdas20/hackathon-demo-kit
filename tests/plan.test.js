import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeStep, defaults, exportPlan, totalSeconds, validDuration } from '../site/plan.js';

test('timer switches at exact segment boundaries', () => {
  assert.equal(totalSeconds(defaults), 180);
  assert.equal(activeStep(defaults, 29).title, 'Problem');
  assert.equal(activeStep(defaults, 30).title, 'Walkthrough');
  assert.equal(activeStep(defaults, 179).title, 'Close');
  assert.equal(activeStep(defaults, 180), null);
});

test('exports precise boundaries and removes optional attribution', () => {
  const input = { project: '# Sample', steps: defaults, fallback: 'Open the recording', showCredit: false };
  const output = exportPlan(input);
  assert.match(output, /^# \\# Sample/);
  assert.match(output, /0:30–2:00 · Walkthrough/);
  assert.match(output, /Open the recording/);
  assert.doesNotMatch(output, /Built with/);
  assert.match(exportPlan({ ...input, showCredit: true }), /Built with/);
});

test('rejects missing or invalid time budgets', () => {
  for (const invalid of [NaN, 0, -1, 1.5, 901, '90']) assert.equal(validDuration(invalid), false);
  assert.equal(validDuration(1), true);
});

test('exports brackets, backslashes and heading text literally in the project and fallback', () => {
  const output = exportPlan({
    project: 'Plan [A] at C:\\demo\n## backup',
    steps: defaults,
    fallback: 'Open [clip] at C:\\recordings\r\n## next steps',
    showCredit: false,
  });

  const lines = output.split('\n');
  const heading = '# Plan \\[A\\] at C:\\\\demo \\#\\# backup';
  assert.equal(lines[0], heading);
  assert.deepEqual(lines.filter(line => line.startsWith('#')), [
    heading,
    '## Run of show',
    '## Fallback',
  ]);
  assert.equal(lines.at(-2), 'Open \\[clip\\] at C:\\\\recordings \\#\\# next steps');
});
