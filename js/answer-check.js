function parseAnswer(raw) {
  let s = raw.trim().replace(/\s+/g, '').replace(/\\[dt]frac/g, '\\frac');

  // \frac{a}{b}
  let m = s.match(/^(-?)\\frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}$/);
  if (m) return (m[1] ? -1 : 1) * parseFloat(m[2]) / parseFloat(m[3]);

  // a/b or (a)/(b)
  m = s.match(/^\(?(-?[\d.]+)\)?\/\(?(-?[\d.]+)\)?$/);
  if (m) return parseFloat(m[1]) / parseFloat(m[2]);

  // plain number
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);

  return NaN;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.answer-check').forEach(box => {
    const input = box.querySelector('input');
    const button = box.querySelector('button');
    const feedback = box.querySelector('.feedback');
    const expected = parseAnswer(box.dataset.answer);

    function check() {
      const got = parseAnswer(input.value);
      if (isNaN(got)) {
        feedback.textContent = 'Enter a number or fraction, like 5/3.';
        feedback.style.color = '#b36b00';
      } else if (Math.abs(got - expected) < 0.01) {
        feedback.textContent = '✓ Correct!';
        feedback.style.color = 'green';
      } else {
        feedback.textContent = '✗ Not quite. Check your setup and try again.';
        feedback.style.color = 'crimson';
      }
    }

    button.addEventListener('click', check);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  });
});