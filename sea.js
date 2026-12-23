// Your ship design sails across the screen as the visitor moves through the pages.
(() => {
  const sea = document.createElement('div'); sea.className = 'sea'; sea.setAttribute('aria-hidden', 'true');
  const wave = (c) => `<svg viewBox="0 0 1200 60" preserveAspectRatio="none"><path fill="${c}" d="M0 22${'q50-18 100 0t100 0'.repeat(6)}V60H0z"/></svg>`;
  sea.innerHTML = '<img src="assets/ship2.webp" alt="">' + wave('#0f7c8c') + wave('var(--hull)');
  document.body.append(sea);
  const tabs = [...document.querySelectorAll('.tabs a')];
  const move = () => { const i = Math.max(0, tabs.findIndex((t) => t.hasAttribute('aria-current'))); sea.style.setProperty('--sail', .02 + .96 * i / (tabs.length - 1)); sea.classList.toggle('away', i > 0); };
  tabs.forEach((t) => new MutationObserver(move).observe(t, { attributes: true })); move();
  const g = document.createElement('div'); g.className = 'draught'; g.setAttribute('aria-hidden', 'true');
  g.innerHTML = [1, 2, 3, 4, 5].map((n, k) => `<i style="top:${k * 25}%">${n}M</i>`).join('') + '<b></b>';
  document.body.append(g);
  addEventListener('scroll', (e) => { const el = e.target === document ? document.documentElement : e.target; const max = el.scrollHeight - el.clientHeight; if (max > 200) g.style.setProperty('--d', el.scrollTop / max); }, true);
})();
