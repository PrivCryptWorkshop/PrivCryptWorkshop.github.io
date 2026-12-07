const nav = document.querySelector('.site-nav');
const menuButton = document.querySelector('.menu-toggle');
const archive = nav.querySelector('.archive-menu');

menuButton.hidden = false;
nav.classList.add('collapsible');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  if (!open) archive.open = false;
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('click', (event) => {
  if (!archive.contains(event.target)) archive.open = false;
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (archive.open) {
    archive.open = false;
    archive.querySelector('summary').focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

window.matchMedia('(max-width: 1050px)').addEventListener('change', () => setMenu(false));
