import { activeStep, defaults, exportPlan, formatTime, totalSeconds, validDuration } from './plan.js';

const elements = Object.fromEntries(
  ['project','steps','fallback','credit-toggle','credit','clock','current','start','reset','export','feedback']
    .map((id) => [id, document.getElementById(id)]),
);
const storageKey = 'demo-kit-plan-v1';
let plan = { project: '', steps: structuredClone(defaults), fallback: '', showCredit: true };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && typeof stored.project === 'string' && typeof stored.fallback === 'string') {
    plan = {
      project: stored.project.slice(0, 100),
      fallback: stored.fallback.slice(0, 1500),
      showCredit: stored.showCredit !== false,
      steps: defaults.map((step, index) => {
        const saved = stored.steps?.[index];
        return {
          ...step,
          seconds: validDuration(saved?.seconds) ? saved.seconds : step.seconds,
          note: typeof saved?.note === 'string' ? saved.note.slice(0, 300) : step.note,
        };
      }),
    };
  }
} catch {
  // The planner also works when browser storage is unavailable.
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(plan)); } catch {}
}

let deadline;
let interval;
let rehearsedSteps = [];

function refresh() {
  const running = deadline !== undefined;
  const left = running
    ? Math.max(0, Math.ceil((deadline - performance.now()) / 1000))
    : totalSeconds(plan.steps);
  elements.clock.textContent = formatTime(left);
  if (!running) return;
  if (left === 0) {
    clearInterval(interval);
    elements.current.textContent = 'Time is up';
    elements.start.disabled = false;
    return;
  }
  const current = activeStep(rehearsedSteps, totalSeconds(rehearsedSteps) - left);
  if (current && elements.current.textContent !== current.title) {
    elements.current.textContent = current.title;
  }
}

function reset() {
  clearInterval(interval);
  deadline = undefined;
  elements.start.disabled = false;
  elements.reset.disabled = true;
  elements.current.textContent = 'Ready to rehearse';
  refresh();
}

elements.project.value = plan.project;
elements.fallback.value = plan.fallback;
elements['credit-toggle'].checked = plan.showCredit;
elements.credit.hidden = !plan.showCredit;
for (const [index, step] of plan.steps.entries()) {
  const field = document.createElement('fieldset');
  field.innerHTML = `<legend></legend><label for="note-${index}">Talking point
  <input id="note-${index}" maxlength="300"></label><label for="time-${index}">Seconds
  <input id="time-${index}" type="number" min="1" max="900" required></label>`;
  field.querySelector('legend').textContent = step.title;
  const note = field.querySelector('#note-' + index);
  const time = field.querySelector('#time-' + index);
  note.value = step.note;
  time.value = step.seconds;
  note.addEventListener('input', () => { step.note = note.value; save(); });
  time.addEventListener('input', () => {
    if (!validDuration(time.valueAsNumber)) return;
    step.seconds = time.valueAsNumber;
    save();
    if (deadline === undefined) refresh();
  });
  elements.steps.append(field);
}

function validPlan() {
  return Array.from(elements.steps.querySelectorAll('input[type=number]'))
    .every((input) => input.reportValidity());
}

elements.project.addEventListener('input', () => { plan.project = elements.project.value; save(); });
elements.fallback.addEventListener('input', () => { plan.fallback = elements.fallback.value; save(); });
elements['credit-toggle'].addEventListener('change', () => {
  plan.showCredit = elements['credit-toggle'].checked;
  elements.credit.hidden = !plan.showCredit;
  save();
});
elements.start.addEventListener('click', () => {
  if (!validPlan()) return;
  rehearsedSteps = structuredClone(plan.steps);
  deadline = performance.now() + totalSeconds(rehearsedSteps) * 1000;
  elements.start.disabled = true;
  elements.reset.disabled = false;
  refresh();
  interval = setInterval(refresh, 150);
});
elements.reset.addEventListener('click', reset);
elements.export.addEventListener('click', () => {
  if (!validPlan()) return;
  const url = URL.createObjectURL(new Blob([exportPlan(plan)], { type: 'text/markdown' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'demo-plan.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  elements.feedback.textContent = 'Downloaded demo-plan.md.';
});
refresh();
