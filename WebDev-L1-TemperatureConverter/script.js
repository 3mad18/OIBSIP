(function () {
  const form = document.getElementById('form');
  const input = document.getElementById('value');
  const unit = document.getElementById('unit');
  const error = document.getElementById('error');
  const results = document.getElementById('results');
  const out = { C: document.getElementById('rC'), F: document.getElementById('rF'), K: document.getElementById('rK') };
  const ABS_ZERO_C = -273.15;

  function toCelsius(v, u) {
    if (u === 'F') return (v - 32) * 5 / 9;
    if (u === 'K') return v - 273.15;
    return v;
  }
  function fromCelsius(c) {
    return { C: c, F: c * 9 / 5 + 32, K: c + 273.15 };
  }
  function fmt(n, symbol) {
    const r = Math.round(n * 100) / 100;
    return (Object.is(r, -0) ? 0 : r).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + symbol;
  }
  function showError(msg) {
    error.textContent = msg;
    input.classList.add('invalid');
    results.hidden = true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    error.textContent = '';
    input.classList.remove('invalid');
    const raw = input.value.trim().replace(',', '.');
    if (raw === '') return showError('Please enter a temperature.');
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(raw)) return showError('"' + input.value.trim() + '" is not a number. Use digits only, for example 36.6 or -40.');
    const value = parseFloat(raw);
    const c = toCelsius(value, unit.value);
    if (c < ABS_ZERO_C - 1e-9) {
      return showError('That is below absolute zero (-273.15 °C, -459.67 °F, 0 K). Nothing can be colder, so please enter a higher value.');
    }
    const r = fromCelsius(c);
    out.C.textContent = fmt(r.C, '°C');
    out.F.textContent = fmt(r.F, '°F');
    out.K.textContent = fmt(r.K, 'K');
    Object.keys(out).forEach(k => out[k].parentElement.classList.toggle('active', k === unit.value));
    results.hidden = false;
  });
  input.addEventListener('input', function () { error.textContent = ''; input.classList.remove('invalid'); });
})();
