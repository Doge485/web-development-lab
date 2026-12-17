const root = document.documentElement;
const toggle = document.querySelector('#theme');
function setTheme(dark) {
  if (root.hasAttribute('data-bs-theme')) root.dataset.bsTheme = dark ? 'dark' : 'light';
  else root.classList.toggle('dark', dark);
  toggle.textContent = dark ? '☀ Гэрэлтэй' : '☾ Харанхуй';
  toggle.setAttribute('aria-pressed', dark);
}
setTheme(localStorage.getItem('veloce9') !== 'light');
toggle.onclick = () => {
  const dark = toggle.getAttribute('aria-pressed') !== 'true';
  setTheme(dark);
  localStorage.setItem('veloce9', dark ? 'dark' : 'light');
};
document.querySelectorAll('.shot').forEach(button => {
  button.onclick = () => button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
});
const filter = document.querySelector('select');
filter.onchange = () => {
  document.querySelectorAll('article').forEach(card => {
    card.hidden = filter.value !== 'all' && card.dataset.type !== filter.value;
  });
};

const form = document.querySelector('#feedback');
const output = form.querySelector('output');
const checks = {
  name: [validateName, 'Нэр 2–50 тэмдэгттэй, тоо агуулаагүй байна.'],
  email: [validateEmail, 'Зайгүй, нэр@домэйн.өргөтгөл хэлбэртэй хаяг оруулна уу.'],
  password: [validatePassword, 'Зайгүй, 8-аас доошгүй тэмдэгттэй, үсэг ба тоо агуулсан байна.'],
  message: [validateMessage, 'Хоёр захын зайг хасахад 10–500 тэмдэгт шаардлагатай.']
};

function checkField(field) {
  const [validate, error] = checks[field.id];
  const valid = validate(field.value);
  field.setAttribute('aria-invalid', String(!valid));
  document.getElementById(field.id + '-error').textContent = valid ? '' : error;
  return valid;
}

for (const key of Object.keys(checks)) {
  const field = document.getElementById(key);
  field.onblur = () => checkField(field);
  field.oninput = () => {
    output.textContent = '';
    if (field.hasAttribute('aria-invalid')) checkField(field);
    if (key === 'message') document.getElementById('count').textContent = field.value.trim().length + ' / 500';
  };
}

form.onsubmit = event => {
  event.preventDefault();
  let firstInvalid = null;
  for (const key of Object.keys(checks)) {
    const field = document.getElementById(key);
    if (!checkField(field) && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    output.textContent = '';
    firstInvalid.focus();
    return;
  }
  output.textContent = 'Бүх талбар зөв байна. Мэдээллийг сервер рүү илгээгээгүй.';
};
