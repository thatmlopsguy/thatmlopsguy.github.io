// Mobile navigation dialog
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.mobile-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu || typeof menu.showModal !== 'function') return;

  function close() {
    if (menu.open) menu.close();
  }

  toggle.addEventListener('click', function () {
    if (menu.open) {
      close();
      return;
    }
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation');
    var first = menu.querySelector('.mobile-nav-link');
    if (first) first.focus();
  });

  menu.addEventListener('close', function () {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    toggle.focus();
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', close);
  });

  window.matchMedia('(min-width: 1101px)').addEventListener('change', function (event) {
    if (event.matches) close();
  });
});
