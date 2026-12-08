(() => {
  const bar = document.querySelector('[data-filter-bar]');
  if (!bar) return;
  const buttons = Array.from(bar.querySelectorAll('button[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.project-card[data-area]'));
  const status = document.querySelector('[data-filter-status]');
  if (!buttons.length || !cards.length) return;
  function selectArea(active) {
    const area = active.dataset.filter;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
    let visibleCount = 0;
    cards.forEach(card => {
      card.hidden = area !== 'all' && card.dataset.area !== area;
      if (!card.hidden) visibleCount++;
    });
    if (status) status.textContent = visibleCount + ' research projects shown.';
  }
  buttons.forEach(button => button.addEventListener('click', () => selectArea(button)));
  bar.hidden = false;
})();
