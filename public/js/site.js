(() => {
  const byId = (id) => document.getElementById(id);
  const menu = byId('menu');
  const nav = byId('sections');
  menu.hidden = false;
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
  const setMenu = (open) => menu.setAttribute('aria-expanded', open);
  menu.onclick = (event) => {
    setMenu(!menuOpen());
    if (menuOpen() && event.detail === 0) nav.querySelector('a').focus();
  };
  nav.onclick = () => setMenu(false);
  document.addEventListener('focusin', (e) => {
    if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
  });

  const facts = [...document.querySelectorAll('.fact')];
  function place(fact) {
    const box = fact.getBoundingClientRect();
    const panel = fact.querySelector('.panel');
    const below = innerHeight - box.bottom - 10;
    const above = box.top - 10;
    const up = below < panel.scrollHeight + 2 && above > below;
    panel.style.top = up ? 'auto' : '100%';
    panel.style.bottom = up ? '100%' : 'auto';
    panel.style.maxHeight = Math.max(140, up ? above : below) + 'px';
    panel.style.overflowY = 'auto';
  }
  function closeOthers(keep) {
    for (const fact of facts) {
      if (fact !== keep) {
        fact.open = false;
        delete fact.dataset.transient;
      }
    }
  }
  function reveal(fact, transient) {
    closeOthers(fact);
    fact.open = true;
    if (transient) fact.dataset.transient = 'true';
    else delete fact.dataset.transient;
    place(fact);
  }
  for (const fact of facts) {
    const summary = fact.querySelector('summary');
    fact.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !fact.open) reveal(fact, true);
    });
    fact.addEventListener('pointerleave', () => {
      if (fact.dataset.transient && !fact.contains(document.activeElement)) fact.open = false;
    });
    summary.addEventListener('focus', () => {
      if (summary.matches(':focus-visible') && !fact.open) reveal(fact, true);
    });
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      if (fact.open && !fact.dataset.transient) closeOthers();
      else reveal(fact, false);
    });
    fact.addEventListener('focusout', (e) => {
      if (!fact.contains(e.relatedTarget)) fact.open = false;
    });
    fact.querySelector('.panel').addEventListener('click', (e) => {
      if (e.target.closest('a')) closeOthers();
    });
  }
  window.addEventListener('resize', () => facts.filter((f) => f.open).forEach(place));
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.fact')) closeOthers();
    if (!e.target.closest('header')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuOpen()) {
      setMenu(false);
      menu.focus();
    }
    for (const fact of facts) {
      if (fact.open && fact.contains(document.activeElement)) fact.querySelector('summary').focus();
    }
    closeOthers();
  });

  const institution = byId('institution');
  const profiles = [...document.querySelectorAll('.profile')];
  function updateProfiles() {
    institution.closest('.filter').querySelector('.filter-label').textContent =
      institution.selectedOptions[0].textContent;
    let count = 0;
    for (const profile of profiles) {
      profile.hidden = institution.value !== 'all' && institution.value !== profile.dataset.institution;
      if (!profile.hidden) count++;
    }
    byId('result-count').textContent = count + (count === 1 ? ' person' : ' people');
  }
  institution.closest('.filter').hidden = false;
  institution.addEventListener('change', updateProfiles);
  updateProfiles();
})();
