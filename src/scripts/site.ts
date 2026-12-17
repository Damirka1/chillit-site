import { breathe } from './orb';

const still = matchMedia('(prefers-reduced-motion: reduce)');
const all = <T extends Element>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];
const one = <T extends Element>(q: string, root: ParentNode = document) => root.querySelector<T>(q);

// The orb
const orb = one<HTMLElement>('.orb');
if (orb) breathe(orb, still);

// Loops: loaded one screen ahead, played only while they can be seen.
const load = (video: HTMLVideoElement) => {
  if (video.dataset.poster && !video.poster) video.poster = video.dataset.poster;
  if (video.dataset.src && !video.src) { video.src = video.dataset.src; video.preload = 'auto'; }
};
const shown = (video: HTMLVideoElement) => { const view = video.closest('.view'); return !view || view.classList.contains('on'); };
const near = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { load(e.target as HTMLVideoElement); near.unobserve(e.target); } }), { rootMargin: '100% 0px' });
const seen = new IntersectionObserver((list) => list.forEach((e) => {
  const video = one<HTMLVideoElement>('video', e.target)!;
  const before = video.dataset.seen;
  video.dataset.seen = e.isIntersecting ? '1' : '';
  if (video.dataset.manual !== undefined) return;
  if (e.isIntersecting && !before && video.currentTime > 0) video.currentTime = 0;   // the story starts with the visitor
  if (e.isIntersecting) load(video);
  if (e.isIntersecting && shown(video) && !still.matches) void video.play().catch(() => {}); else video.pause();
}), { threshold: 0.45 });
// A browser may refuse the first start; try again once the loop is loaded.
all<HTMLVideoElement>('.shot video').forEach((v) => v.addEventListener('canplay', () => {
  if (v.paused && v.dataset.seen && v.dataset.manual === undefined && shown(v) && !still.matches) void v.play().catch(() => {});
}));
all<HTMLVideoElement>('.shot video').forEach((v) => { near.observe(v); seen.observe(v.closest('.shot')!); });   // the frame: a crop shows little of the video

// Write, ask, run: the scroll turns the pages, the camera moves in.
const work = one<HTMLElement>('.work');
if (work) {
  const items = all<HTMLElement>('li', work), views = all<HTMLElement>('.view', work);
  let now = 0;
  const show = (index: number) => {
    if (index === now) return;
    now = index;
    items.forEach((el, i) => el.classList.toggle('on', i === index));
    views.forEach((el, i) => {
      el.classList.toggle('on', i === index);
      const video = one<HTMLVideoElement>('video', el)!;
      if (i === index) { load(video); video.currentTime = 0; if (video.dataset.seen && !still.matches) void video.play().catch(() => {}); } else video.pause();
    });
  };
  const place = () => {
    const box = work.getBoundingClientRect(), way = box.height - innerHeight;
    if (box.bottom < -200 || box.top > innerHeight + 200) return;
    show(Math.min(items.length - 1, Math.max(0, Math.floor((-box.top / way) * items.length))));
  };
  addEventListener('scroll', place, { passive: true }); place();
  all<HTMLButtonElement>('[data-step]', work).forEach((b) => b.addEventListener('click', () => {
    const top = work.offsetTop + (work.offsetHeight - innerHeight) * ((Number(b.dataset.step) + 0.5) / items.length);
    scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' });
  }));
}

// The debugger waits for the visitor: every press plays to the next stop.
const debug = one<HTMLElement>('.debug');
if (debug) {
  const video = one<HTMLVideoElement>('video', debug)!, button = one<HTMLButtonElement>('button', debug)!, line = one<HTMLElement>('[data-states]', debug)!;
  const states = JSON.parse(line.dataset.states!) as string[], stops = [0, 0.95, 1.78, 2.9], told = [0, 0.43, 1.35, 2.11];
  let at = 0, timer = 0;
  const tell = (i: number) => { line.textContent = states[i]; button.textContent = i === stops.length - 1 ? button.dataset.again! : button.dataset.next!; };
  const watch = () => {
    if (video.currentTime >= told[at] && line.textContent !== states[at]) tell(at);
    if (video.currentTime >= stops[at]) { video.pause(); return; }
    timer = requestAnimationFrame(watch);
  };
  button.addEventListener('click', () => {
    load(video); cancelAnimationFrame(timer);
    if (at === stops.length - 1) { at = 0; video.pause(); video.currentTime = 0; tell(0); return; }
    if (video.currentTime < stops[at] - 0.05) video.currentTime = stops[at];
    at += 1;
    if (still.matches) { video.currentTime = stops[at]; tell(at); return; }
    void video.play().catch(() => {}); watch();
  });
}

// Languages
const pictures = all<HTMLElement>('.pictures .shot'), names = all<HTMLButtonElement>('[data-language]');
names.forEach((b, i) => {
  const pick = () => { names.forEach((n, k) => { n.classList.toggle('on', k === i); n.setAttribute('aria-pressed', String(k === i)); }); pictures.forEach((p, k) => p.classList.toggle('on', k === i)); };
  b.addEventListener('click', pick); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(); });
});

// 0.14 s, shown in real time.
const launch = one<HTMLButtonElement>('[data-launch]'), desk = one<HTMLElement>('.desk'), number = one<HTMLElement>('.number');
if (launch && desk && number) {
  const full = number.dataset.number!, comma = full.includes(',');
  launch.addEventListener('click', () => {
    desk.classList.add('empty');
    number.textContent = comma ? '0,00' : '0.00';
    setTimeout(() => {
      const began = performance.now();
      const tick = () => {
        const s = Math.min(0.14, (performance.now() - began) / 1000), text = s.toFixed(2);
        number.textContent = comma ? text.replace('.', ',') : text;
        if (s < 0.14) requestAnimationFrame(tick); else { number.textContent = full; desk.classList.remove('empty'); }
      };
      tick();
    }, 700);
  });
}

// Downloads: the visitor's own system first.
const os = /Mac|iPhone|iPad/.test(navigator.userAgent) ? 'mac' : /Win/.test(navigator.userAgent) ? 'windows' : /Linux|X11/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent) ? 'linux' : '';
if (os) document.documentElement.dataset.os = os;

// The film
const film = one<HTMLDialogElement>('dialog.film');
if (film) {
  const video = one<HTMLVideoElement>('video', film)!;
  one('[data-film]')?.addEventListener('click', () => { if (!video.src) video.src = video.dataset.filmSrc!; film.showModal(); void video.play().catch(() => {}); });
  film.addEventListener('close', () => video.pause());
  film.addEventListener('click', (e) => { if (e.target === film || (e.target as Element).closest('[data-close]')) film.close(); });
}
