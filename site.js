(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (toggle && nav) {
    const set = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => set(!nav.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); toggle.focus(); } });
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  }
  const search = document.querySelector('#feature-search');
  if (search) {
    const cards = [...document.querySelectorAll('.feature-card')];
    const groups = [...document.querySelectorAll('.feature-group')];
    const result = document.querySelector('#feature-result');
    const clear = document.querySelector('#clear-search');
    const update = () => {
      const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const card of cards) {
        const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
        const match = words.every(word => text.includes(word));
        card.hidden = !match; if (match) count++;
      }
      for (const group of groups) group.hidden = !group.querySelector('.feature-card:not([hidden])');
      result.textContent = count + ' of ' + cards.length + ' screens shown' + (count === 0 ? '. Try another search.' : '.');
      clear.hidden = words.length === 0;
    };
    search.addEventListener('input', update);
    clear.addEventListener('click', () => { search.value='';update();search.focus(); });
    update();
  }
  const copy = document.querySelector('[data-copy]');
  if (copy) copy.addEventListener('click', async () => {
    const text = document.getElementById(copy.dataset.copy).textContent.trim();
    const msg = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(text);
      msg.textContent='Checksum copied.';
    } catch {
      msg.textContent='Clipboard unavailable. Select and copy the checksum above.';
    }
  });
})();
