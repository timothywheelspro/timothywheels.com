(() => {
  'use strict';
  const menu = document.getElementById('siteMenu');
  if (menu) {
    document.body.classList.add('menu-ready');
    const expanded = () => menu.getAttribute('aria-expanded') === 'true';
    menu.onclick = () => menu.setAttribute('aria-expanded', String(!expanded()));
    menu.parentElement.addEventListener('keydown', event => {
      if (event.key === 'Escape' && expanded()) {
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
      }
    });
  }
})();
