const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('primary-navigation');
const wideLayout = window.matchMedia('(min-width: 46rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = !wideLayout.matches && !open;
}

function syncLayout() {
  const menuHadFocus = document.activeElement === toggle;
  const navHadFocus = nav.contains(document.activeElement);

  toggle.hidden = wideLayout.matches;
  setMenu(false);

  if (wideLayout.matches && menuHadFocus) {
    nav.querySelector('a').focus();
  } else if (!wideLayout.matches && navHadFocus) {
    toggle.focus();
  }
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

toggle.closest('header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

wideLayout.addEventListener('change', syncLayout);
syncLayout();

document.querySelector('[data-year]').textContent = new Date().getFullYear();
