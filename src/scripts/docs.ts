const still = matchMedia('(prefers-reduced-motion: reduce)');
const all = <T extends Element>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];
const one = <T extends Element>(q: string, root: ParentNode = document) => root.querySelector<T>(q);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Shortcuts: ⌘, ⌥ and ⇧ on a Mac.
if (/Mac|iPhone|iPad/.test(navigator.userAgent)) all<HTMLElement>('kbd[data-mac]').forEach((k) => { k.textContent = k.dataset.mac!; k.classList.add('mac'); });

// Copy: the icon turns into a check, and a screen reader hears it.
const doc = one<HTMLElement>('main.doc');
const said = document.createElement('p');
said.className = 'said'; said.setAttribute('aria-live', 'polite');
document.body.append(said);
all<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { return; }
  b.classList.add('done'); said.textContent = doc?.dataset.copied ?? '';
  setTimeout(() => { b.classList.remove('done'); said.textContent = ''; }, 1400);
}));

// Tabs: a light glides under the picked pill. Tabs can sit inside tabs.
const glide = (list: HTMLElement, button: HTMLElement, now = false) => {
  const light = one<HTMLElement>(':scope > .glide', list);
  if (!light) return;
  if (now) light.style.transition = 'none';
  light.style.width = `${button.offsetWidth}px`;
  light.style.transform = `translateX(${button.offsetLeft}px)`;
  if (now) { void light.offsetWidth; light.style.transition = ''; }
};
all<HTMLElement>('[data-tabs]').forEach((root) => {
  const buttons = all<HTMLButtonElement>('[data-tab]', root).filter((b) => b.closest('[data-tabs]') === root);
  const panels = all<HTMLElement>('[data-panel]', root).filter((p) => p.parentElement?.closest('[data-tabs]') === root);
  const list = buttons[0]?.parentElement;
  if (!list) return;
  const pick = (name: string, focus = false) => {
    buttons.forEach((b) => {
      const on = b.dataset.tab === name;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      if (on) { glide(list, b); if (focus) b.focus(); }
    });
    panels.forEach((p) => {
      const on = p.dataset.panel === name;
      p.hidden = !on;
      if (on) {
        p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
        all<HTMLElement>('.pills', p).forEach((inner) => { const b = one<HTMLElement>('[aria-selected=true]', inner); if (b) glide(inner, b, true); });
      }
    });
  };
  buttons.forEach((b, i) => {
    b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1;
    b.addEventListener('click', () => pick(b.dataset.tab!));
    b.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      pick(buttons[(i + step + buttons.length) % buttons.length].dataset.tab!, true);
    });
  });
  const place = () => { const b = buttons.find((x) => x.getAttribute('aria-selected') === 'true'); if (b && list.offsetParent) glide(list, b, true); };
  place();
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
});

// The table of contents: dots that follow the reading.
const toc = one<HTMLElement>('.toc');
if (toc) {
  const links = all<HTMLAnchorElement>('a', toc);
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
  const hero = one<HTMLElement>('.doc-hero')!, end = one<HTMLElement>('.next')!;
  const mark = () => {
    const line = innerHeight * 0.4;
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
    links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    toc.classList.toggle('show', hero.getBoundingClientRect().bottom < innerHeight * 0.5 && end.getBoundingClientRect().top > innerHeight * 0.5);
  };
  addEventListener('scroll', mark, { passive: true }); mark();
}

// The window comes apart: first it tilts, then each layer takes its turn.
const layers = one<HTMLElement>('.layers');
if (layers) {
  const stage = one<HTMLElement>('.layers-stage', layers)!;
  const items = all<HTMLElement>('li', layers), plates = all<HTMLElement>('.plate', layers).reverse();   // top plate first
  const turns = [0.42, 0.7];   // where the second and third layer take over
  let now = -1;
  const show = (index: number) => {
    if (index === now) return;
    now = index; stage.dataset.active = String(index);
    items.forEach((el, i) => el.classList.toggle('on', i === index));
    plates.forEach((el, i) => el.classList.toggle('on', i === index));
  };
  const place = () => {
    const box = layers.getBoundingClientRect(), way = box.height - innerHeight;
    if (box.bottom < -200 || box.top > innerHeight + 200) return;
    const p = clamp(-box.top / way);
    stage.style.setProperty('--t', still.matches ? '1' : clamp((p - 0.02) / 0.26).toFixed(3));
    show(p < turns[0] ? 0 : p < turns[1] ? 1 : 2);
  };
  addEventListener('scroll', place, { passive: true }); addEventListener('resize', place); place();
  all<HTMLButtonElement>('[data-layer]', layers).forEach((b) => b.addEventListener('click', () => {
    const marks = [0.32, (turns[0] + turns[1]) / 2, (turns[1] + 1) / 2];
    const top = layers.offsetTop + (layers.offsetHeight - innerHeight) * marks[Number(b.dataset.layer)];
    scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' });
  }));
}
