/* Shared Our Projects dropdown for standalone HTML pages */
(function () {
  const dropdown = document.getElementById('projectsDropdown');
  if (!dropdown || dropdown.dataset.bound === 'true') return;

  const button = dropdown.querySelector('.nav-dropdown-toggle');
  const nav = document.getElementById('mainNav');
  const mobileToggle = document.getElementById('mobileToggle');
  if (!button) return;

  dropdown.dataset.bound = 'true';

  const isDesktop = () => window.matchMedia('(min-width: 1201px)').matches;
  const setOpen = (open) => {
    dropdown.classList.toggle('dropdown-open', open);
    button.setAttribute('aria-expanded', String(open));
  };

  dropdown.addEventListener('mouseenter', () => {
    if (isDesktop()) setOpen(true);
  });
  dropdown.addEventListener('mouseleave', () => {
    if (isDesktop()) setOpen(false);
  });

  button.addEventListener('click', (event) => {
    event.preventDefault();
    setOpen(!dropdown.classList.contains('dropdown-open'));
  });

  document.addEventListener('pointerdown', (event) => {
    if (!dropdown.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dropdown.classList.contains('dropdown-open')) {
      setOpen(false);
      button.focus();
    }
  });

  dropdown.querySelectorAll('.nav-submenu a').forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false);
      if (!isDesktop() && nav) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();
