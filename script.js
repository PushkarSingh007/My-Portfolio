// =============================================================
// Mobile nav toggle
// =============================================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// =============================================================
// Footer year
// =============================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =============================================================
// Terminal typewriter
// PUSHKAR-EDIT: change these lines to match your own intro
// =============================================================
const terminalLines = [
  { prompt: '$ who am i', output: 'pushkar-singh.dev' },
  { prompt: '$ cat role.txt', output: 'Web Developer — HTML/CSS/JS · React · Node.js' },
  { prompt: '$ status --current', output: 'Fresher · actively seeking full-time opportunities' }
];

const terminalEl = document.getElementById('terminalBody');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderStatic() {
  const text = terminalLines
    .map(l => `${l.prompt}\n${l.output}`)
    .join('\n\n');
  terminalEl.textContent = text;
}

function typeWriter() {
  let lineIndex = 0;
  let charIndex = 0;
  let phase = 'prompt'; // 'prompt' -> pause -> 'output'
  let buffer = '';

  function step() {
    if (lineIndex >= terminalLines.length) return;

    const line = terminalLines[lineIndex];
    const target = phase === 'prompt' ? line.prompt : line.output;

    if (charIndex < target.length) {
      buffer += target[charIndex];
      charIndex++;
      terminalEl.textContent = buffer;
      setTimeout(step, phase === 'prompt' ? 35 : 18);
      return;
    }

    if (phase === 'prompt') {
      buffer += '\n';
      phase = 'output';
      charIndex = 0;
      setTimeout(step, 250);
      return;
    }

    // finished this line's output
    buffer += '\n\n';
    lineIndex++;
    phase = 'prompt';
    charIndex = 0;
    setTimeout(step, 400);
  }

  step();
}

if (prefersReducedMotion) {
  renderStatic();
} else {
  typeWriter();
}
