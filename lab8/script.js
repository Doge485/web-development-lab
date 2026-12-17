const root = document.documentElement;
const toggle = document.querySelector('#theme');
function setTheme(dark) {
  if (root.hasAttribute('data-bs-theme')) root.dataset.bsTheme = dark ? 'dark' : 'light';
  else root.classList.toggle('dark', dark);
  toggle.textContent = dark ? '☀ Гэрэлтэй' : '☾ Харанхуй';
  toggle.setAttribute('aria-pressed', dark);
}
setTheme(localStorage.getItem('orbit8') !== 'light');
toggle.onclick = () => {
  const dark = toggle.getAttribute('aria-pressed') !== 'true';
  setTheme(dark);
  localStorage.setItem('orbit8', dark ? 'dark' : 'light');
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
const form = document.querySelector('form');
const statusText = document.querySelector('output');
form.onsubmit = event => {
  event.preventDefault();
  form.classList.add('was-validated', 'checked');
  statusText.textContent = form.checkValidity() ? 'Мэдээлэл зөв байна. Туршилтын маягт тул илгээгээгүй.' : 'Нэр болон имэйл хаягаа зөв бөглөнө үү.';
  if (!form.checkValidity()) form.querySelector(':invalid').focus();
};
form.oninput = () => {statusText.textContent = '';};
