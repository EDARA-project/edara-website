// Images are ordinary links until the browser can support an accessible native dialog.
(() => {
  const box = document.querySelector('#viewer');
  if (!box || typeof box.showModal !== 'function') return;
  const enlarged = new Image();
  box.querySelector('.viewer-stage').append(enlarged);
  const description = box.querySelector('.viewer-copy');
  let current = null;
  let start;
  const visible = (group) =>
    Array.from(group.querySelectorAll('[data-view]')).filter((a) => a.getClientRects().length > 0);

  function select(group, link) {
    const stage = group.querySelector('.stage');
    if (!stage) return;
    const img = stage.querySelector('img:first-child');
    img.alt = link.querySelector('img').alt;
    img.src = link.href;
    img.className = link.dataset.fit;
    stage.dataset.id = link.dataset.id;
    stage.href = link.href;
    stage.setAttribute('aria-label', 'Enlarge ' + group.dataset.images + ' image. ' + img.alt);
    group.querySelector('[aria-current]')?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    const slides = [...group.querySelectorAll('[data-view]')];
    group.querySelector('output').textContent = slides.indexOf(link) + 1 + ' / ' + slides.length;
  }
  function show(link) {
    current = link;
    const group = link.closest('[data-images]');
    const links = visible(group);
    select(group, link);
    const alt = link.querySelector('img').alt;
    enlarged.dataset.id = link.dataset.id;
    enlarged.src = link.href;
    enlarged.alt = alt;
    box.querySelector('strong').textContent = group.dataset.images;
    description.textContent = alt;
    if (link.dataset.id === 'workspace') {
      description.replaceChildren(document.querySelector('#trainar-legend').content.cloneNode(true));
      box.querySelector('strong').textContent += ' · Create a new training';
    }
    box.querySelector('.position').textContent = links.indexOf(link) + 1 + ' / ' + links.length;
    box.querySelector('.viewer-nav').hidden = links.length < 2;
    if (!box.open) box.showModal();
  }
  function advance(by) {
    const links = visible(current.closest('[data-images]'));
    show(links[(links.indexOf(current) + by + links.length) % links.length]);
  }
  const ordinaryClick = (e) => !(e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0);
  for (const group of document.querySelectorAll('[data-images]')) {
    const stage = group.querySelector('.stage');
    if (stage) select(group, group.querySelector('[data-view]'));
    const expand = group.querySelector('.expand');
    expand.hidden = false;
    expand.onclick = () => show(group.querySelector('[aria-current]'));
    group.addEventListener('click', (e) => {
      const target = e.target.closest('.stage,[data-view]');
      if (!target || !ordinaryClick(e)) return;
      e.preventDefault();
      if (target === stage) show(group.querySelector('[aria-current]'));
      else if (stage) select(group, target);
      else show(target);
    });
    if (!stage) continue;
    group.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const links = visible(group);
      const idx = links.indexOf(group.querySelector('[aria-current]'));
      const link =
        links[
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? links.length - 1
              : (idx + (e.key === 'ArrowRight' ? 1 : -1) + links.length) % links.length
        ];
      select(group, link);
      if (e.target !== stage) link.focus();
    });
  }
  box.querySelector('.previous').onclick = () => advance(-1);
  box.querySelector('.following').onclick = () => advance(1);
  box.querySelector('.dismiss').onclick = () => box.close();
  box.addEventListener('click', (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    advance(e.key === 'ArrowRight' ? 1 : -1);
  });
  const frame = box.querySelector('.viewer-stage');
  frame.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  frame.addEventListener(
    'touchend',
    (e) => {
      if (!start) return;
      const dx = start.clientX - e.changedTouches[0].clientX;
      const dy = start.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) advance(dx > 0 ? 1 : -1);
      start = null;
    },
    { passive: true },
  );
  box.addEventListener('close', () => {
    enlarged.removeAttribute('src');
  });
})();
