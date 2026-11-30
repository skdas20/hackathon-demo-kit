export const defaults = [
  { title: 'Problem', seconds: 30, note: 'Show who has the problem and what they do today.' },
  { title: 'Walkthrough', seconds: 90, note: 'Use one sample input and show what changes on screen.' },
  { title: 'Result', seconds: 45, note: 'Describe what worked, with one concrete example.' },
  { title: 'Close', seconds: 15, note: 'Name one limitation and what you would try next.' },
];

export function validDuration(value) {
  return Number.isInteger(value) && value >= 1 && value <= 900;
}

export function totalSeconds(steps) {
  return steps.reduce((sum, step) => sum + step.seconds, 0);
}

export function activeStep(steps, elapsed) {
  let end = 0;
  return steps.find((step) => {
    end += step.seconds;
    return elapsed < end;
  }) ?? null;
}

export function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function escapeMarkdown(value) {
  return value.replace(/[\\`*_{}\[\]()#+.!<>]/g, '\\$&').replace(/\r?\n/g, ' ');
}

export function exportPlan({ project, steps, fallback, showCredit }) {
  let elapsed = 0;
  const output = [`# ${escapeMarkdown(project.trim()) || 'Demo rehearsal'}`,
    '', `Budget: ${formatTime(totalSeconds(steps))}`, '', '## Run of show', ''];
  for (const step of steps) {
    const start = formatTime(elapsed);
    elapsed += step.seconds;
    output.push(`- **${start}–${formatTime(elapsed)} · ${step.title}** — ${escapeMarkdown(step.note)}`);
  }
  output.push('', '## Fallback', '', escapeMarkdown(fallback.trim()) || 'Add a fallback before presenting.', '');
  if (showCredit) output.push('Built with [hackathon-demo-kit by skdas20](https://github.com/skdas20/hackathon-demo-kit).', '');
  return output.join('\n');
}
