document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
}));

document.querySelectorAll('[data-compare]').forEach(compare => {
  compare.querySelector('input[type="range"]').addEventListener('input', event => {
    compare.style.setProperty('--position', `${event.target.value}%`);
  });
});

const dialog = document.getElementById('lead-dialog');
const firstField = dialog.querySelector('input[name="name"]');
document.querySelectorAll('[data-open-form]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
    firstField.focus();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.getElementById('lead-form').addEventListener('submit', event => event.preventDefault());
