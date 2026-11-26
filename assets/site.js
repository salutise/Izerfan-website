(() => {
  const slides = [...document.querySelectorAll('[data-slide]')];
  const controls = document.querySelector('.carousel-ctrl');
  if (slides.length > 1 && controls) {
    const counter = controls.querySelector('[data-count]');
    let current = 0;
    controls.hidden = false;
    controls.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-dir]');
      if (!button) return;
      slides[current].hidden = true;
      current = (current + Number(button.dataset.dir) + slides.length) % slides.length;
      slides[current].hidden = false;
      counter.textContent = String(current + 1).padStart(2, '0');
    });
  }
  const menu = document.querySelector('.mobile-menu');
  if (!menu) return;
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  window.matchMedia('(min-width:861px)').addEventListener('change', (event) => {
    if (event.matches) menu.open = false;
  });
})();
