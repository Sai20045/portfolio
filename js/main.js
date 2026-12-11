/* Content lives in js/data.js. This file renders it and wires up the UI. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const svg = (name, cls = 'size-full') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${ICONS[name] || ''}</svg>`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Skills ---------- */
function renderSkills() {
  const logoTile = (s) => `
    <li class="flex w-[64px] flex-col items-center gap-1.5 text-center">
      <span class="grid size-11 place-items-center rounded-xl border border-line bg-card-2 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60">
        ${s.logo
          ? `<img src="assets/tech/${s.logo}.svg" alt="" width="22" height="22" loading="lazy" class="size-[22px] ${s.mono ? 'dark:brightness-0 dark:invert' : s.bright ? 'dark:brightness-[1.9]' : ''}">`
          : `<span class="text-accent">${svg(s.icon, 'size-5')}</span>`}
      </span>
      <span class="text-[11.5px] leading-snug font-medium text-ink-2">${esc(s.name)}</span>
    </li>`;
  const pill = (s) => `
    <li class="inline-flex items-center gap-2 rounded-lg border border-line bg-card-2/60 px-3 py-2 text-[15px] leading-none font-medium whitespace-nowrap lg:justify-center lg:py-3">
      <span class="text-accent">${svg(s.icon, 'size-4')}</span>${esc(s.name)}
    </li>`;

  $("#skill-grid").innerHTML = SKILLS.map((cat) => `
    <article class="card reveal flex flex-col p-5 sm:p-6 ${cat.wide ? "md:col-span-2 lg:col-span-3" : ""}" data-cat="${cat.id}">
      <header class="flex items-start gap-3.5">
        <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">${svg(cat.icon, "size-5")}</span>
        <div class="min-w-0">
          <h3 class="font-display text-lg leading-tight font-bold tracking-tight">${esc(cat.title)}</h3>
          ${cat.desc ? `<p class="mt-1 text-sm leading-snug text-ink-2">${esc(cat.desc)}</p>` : ""}
        </div>
      </header>
      <ul class="mt-5 border-t border-line pt-5 ${cat.wide ? "flex flex-wrap gap-2 lg:grid lg:grid-cols-5" : "flex flex-wrap gap-x-1.5 gap-y-3.5"}">
        ${cat.items.map(cat.wide ? pill : logoTile).join("")}
      </ul>
    </article>`).join("");
}

/* ---------- Projects ---------- */
function projectButtons(p) {
  return [
    p.caseStudy ? `<button type="button" data-open="${p.caseStudy}" class="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink">View details ${svg("arrowRight", "size-4")}</button>` : "",
    p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-ink">${svg("github", "size-4")} Code</a>` : "",
    p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-ink">${svg("external", "size-4")} Live</a>` : "",
  ].join("");
}

function projectBadges(p) {
  return [
    p.year ? `<span class="rounded-full border border-ink/20 bg-card-2 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-ink">${esc(p.year)}</span>` : "",
    p.badge ? `<span class="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">${svg("trophy", "size-3.5")}${esc(p.badge)}</span>` : "",
  ].join("");
}

const stackChips = (p) => p.stack.map((t) => `<li class="rounded-md border border-line bg-card-2 px-2.5 py-1 text-xs font-medium text-ink-2">${esc(t)}</li>`).join("");

/* Full-width project card. */
function wideProject(p) {
  const paras = String(p.summary || "").split(/\n\n+/).filter(Boolean);
  return `
    <article class="card reveal p-5 sm:p-8 lg:p-10 md:col-span-2 lg:col-span-3">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl">
          ${projectBadges(p) ? `<div class="mb-4 flex flex-wrap items-center gap-2">${projectBadges(p)}</div>` : ""}
          <h3 class="font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">${esc(p.title)}</h3>
          ${p.subtitle ? `<p class="mt-1.5 text-lg font-medium text-accent">${esc(p.subtitle)}</p>` : ""}
          ${paras.map((t) => `<p class="mt-4 text-ink-2">${esc(t)}</p>`).join("")}
        </div>
        <div class="flex shrink-0 flex-wrap gap-2">${projectButtons(p)}</div>
      </div>

      ${p.features?.length ? `
      <div class="mt-8 border-t border-line pt-8">
        <h4 class="label-mono text-ink-3">Key features</h4>
        <ul class="mt-4 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
          ${p.features.map((f) => `
            <li class="flex flex-col items-start gap-2 rounded-xl border border-line bg-card-2 p-3 sm:flex-row sm:gap-3 sm:p-3.5">
              <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-accent sm:size-9">${svg(f.icon, "size-[18px]")}</span>
              <span>
                <span class="block text-[13px] leading-snug font-semibold sm:text-[15px]">${esc(f.name)}</span>
                <span class="mt-0.5 hidden text-[13px] leading-snug text-ink-2 sm:block">${esc(f.text)}</span>
              </span>
            </li>`).join("")}
        </ul>
      </div>` : ""}

      <div class="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <div>
          <h4 class="label-mono text-ink-3">${esc(p.pointsTitle || "What I built")}</h4>
          <ul class="mt-4 grid gap-3 text-[15px] text-ink-2">
            ${(p.points || []).map((t) => `<li class="flex gap-3"><span class="mt-1 text-accent">${svg("check", "size-4")}</span><span>${esc(t)}</span></li>`).join("")}
          </ul>
        </div>

        <div class="grid content-start gap-8">
          ${p.highlights?.length ? `
          <div>
            <h4 class="label-mono text-ink-3">Key features</h4>
            <ul class="mt-4 grid grid-cols-2 gap-2.5">
              ${p.highlights.map((h) => `
                <li class="flex flex-col items-start gap-2 rounded-xl border border-line bg-card-2 p-3 sm:flex-row sm:items-center sm:gap-3">
                  <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">${svg(h.icon, "size-[18px]")}</span>
                  <span class="text-sm leading-snug font-semibold">${esc(h.label)}</span>
                </li>`).join("")}
            </ul>
          </div>` : ""}
          ${p.stack.length ? `
          <div>
            <h4 class="label-mono text-ink-3">Tech stack</h4>
            <ul class="mt-4 flex flex-wrap gap-1.5">${stackChips(p)}</ul>
          </div>` : ""}
        </div>
      </div>
    </article>`;
}

/* Several projects: regular grid cards. */
function gridProject(p) {
  return `
    <article class="card reveal flex flex-col overflow-hidden p-0">
      ${p.image ? `<div class="aspect-[16/10] overflow-hidden border-b border-line bg-card-2"><img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" class="size-full object-cover object-top"></div>` : ""}
      <div class="flex flex-1 flex-col p-6">
        <div class="flex flex-wrap items-center gap-2">${projectBadges(p)}</div>
        <h3 class="mt-3 font-display text-xl leading-snug font-bold tracking-tight">${esc(p.title)}</h3>
        ${p.subtitle ? `<p class="mt-1 text-sm font-medium text-accent">${esc(p.subtitle)}</p>` : ""}
        <p class="mt-2 text-[15px] text-ink-2">${esc(p.summary)}</p>
        ${p.stack.length ? `<ul class="mt-4 flex flex-wrap gap-1.5">${stackChips(p)}</ul>` : ""}
        <div class="mt-auto flex flex-wrap gap-2 pt-6">${projectButtons(p)}</div>
      </div>
    </article>`;
}

function renderProjects() {
  // Each project gets a full-width card. Swap in gridProject for compact cards.
  $("#project-grid").innerHTML = PROJECTS.map(wideProject).join("");
}

/* ---------- Experience ---------- */
// **bold** in data text becomes <strong>
const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>');

function renderExperience() {
  $("#experience-list").innerHTML = EXPERIENCE.map((x, i) => `
    <article class="reveal relative md:pl-14">
      <span class="absolute top-9 left-[11px] hidden size-[19px] rounded-full border-4 border-bg ${i === 0 ? "bg-accent" : "bg-ink-3"} md:block" aria-hidden="true"></span>
      <div class="card p-5 sm:p-8">
        <header class="flex flex-wrap items-start justify-between gap-4">
          <div class="flex items-start gap-4">
            <span class="hidden size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent sm:grid">${svg("briefcase", "size-[22px]")}</span>
            <div>
              <h3 class="font-display text-xl leading-tight font-bold tracking-tight sm:text-2xl">${esc(x.role)}</h3>
              <p class="mt-1 font-semibold text-accent">${esc(x.company)}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-card-2 px-3 py-1 text-xs font-semibold tabular-nums text-ink">${svg("calendar", "size-3.5")}${esc(x.period)}</span>
            <span class="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink">${svg("mapPin", "size-3.5")}${esc(x.mode)}</span>
          </div>
        </header>

        ${x.summary ? `<p class="mt-6 text-ink-2">${rich(x.summary)}</p>` : ""}

        ${x.modules?.length ? `
        <div class="mt-7">
          <h4 class="label-mono text-ink-3">Key modules developed</h4>
          <ul class="mt-4 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3">
            ${x.modules.map((mo) => `
              <li class="flex flex-col items-start gap-2 rounded-xl border border-line bg-card-2 p-3 sm:flex-row sm:gap-3 sm:p-3.5">
                <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-accent sm:size-9">${svg(mo.icon, "size-[18px]")}</span>
                <span>
                  <span class="block text-[13px] leading-snug font-semibold sm:text-[15px]">${esc(mo.name)}</span>
                  <span class="mt-0.5 hidden text-[13px] leading-snug text-ink-2 sm:block">${esc(mo.text)}</span>
                </span>
              </li>`).join("")}
          </ul>
        </div>` : ""}

        <div class="mt-7 grid gap-7 border-t border-line pt-7 md:grid-cols-[1fr_260px] md:gap-10">
          <div>
            <h4 class="label-mono text-ink-3">${esc(x.pointsTitle || "Responsibilities")}</h4>
            <ul class="mt-4 grid gap-3 text-[15px] text-ink-2">
              ${x.points.map((p) => `<li class="flex gap-3"><span class="mt-1 text-accent">${svg("check", "size-4")}</span><span>${rich(p)}</span></li>`).join("")}
            </ul>
          </div>
          <div class="h-fit rounded-xl bg-card-2 p-5">
            <h4 class="label-mono text-ink-3">Technology stack</h4>
            <ul class="mt-3 flex flex-wrap gap-2">
              ${x.stack.map((t) => `<li class="rounded-lg border border-line bg-card px-2.5 py-1 text-[13px] font-medium">${esc(t)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    </article>`).join("");
}

renderExperience();
renderSkills();
renderProjects();



/* ---------- Static icons + links ---------- */
$$('[data-icon]').forEach((el) => { el.innerHTML = svg(el.dataset.icon); });

$$('[data-link]').forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
});

/* ---------- Case-study dialogs ---------- */
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]');
  if (opener) {
    const dlg = document.getElementById(opener.dataset.open);
    if (dlg) dlg.showModal();
    return;
  }
  if (e.target.closest('[data-close]')) {
    e.target.closest('dialog')?.close();
    return;
  }
  // click on the dimmed backdrop closes the dialog
  if (e.target instanceof HTMLDialogElement) e.target.close();
});

/* ---------- Theme toggle ---------- */
const root = document.documentElement;
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');

$$('.theme-toggle').forEach((btn) => btn.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}));

/* ---------- Mobile menu ---------- */
const nav = $('#nav');
const menuBtn = $('.menu-toggle');
const menuLabel = $('.menu-label', menuBtn);

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Close' : 'Menu';
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
$$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth >= 1216) setMenu(false); });

/* ---------- Header: full-width bar → floating card on scroll ---------- */
const header = $('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Active nav link ---------- */
const navLinks = $$('a[href^="#"]', nav);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });

navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean)
  .forEach((s) => sectionObserver.observe(s));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach((el) => {
  // stagger siblings: each card in a group appears a little after the previous one
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  const i = sibs.indexOf(el);
  if (i > 0) {
    el.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
  }
  revealObserver.observe(el);
});

/* ---------- Scroll progress + back-to-top ---------- */
const progress = $('#scroll-progress');
const toTop = $('#to-top');
function onScrollUI() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? scrollY / max : 0;
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  if (toTop) toTop.classList.toggle('is-visible', scrollY > 600);
}
onScrollUI();
addEventListener('scroll', onScrollUI, { passive: true });
addEventListener('resize', onScrollUI);

/* ---------- Typing effect on the hero name ---------- */
(function typeName() {
  const el = $('.name-typed');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.textContent.trim();
  el.textContent = '';
  let i = 0;
  const tick = () => {
    i += 1;
    el.textContent = text.slice(0, i);
    if (i < text.length) setTimeout(tick, text[i] === ' ' ? 160 : 95);
  };
  setTimeout(tick, 500); // start just after "I'm" rises in
})();

/* ---------- Count-up numbers ---------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Each number counts up from 0 when it first scrolls into view.
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = (el.dataset.count.split('.')[1] || '').length;
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const dur = 1400;
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const countObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    obs.unobserve(entry.target);
    countUp(entry.target);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => {
  const target = parseFloat(el.dataset.count);
  if (reduceMotion || Number.isNaN(target)) return;
  const decimals = (el.dataset.count.split('.')[1] || '').length;
  el.textContent = (0).toFixed(decimals) + (el.dataset.suffix || '');
  countObserver.observe(el);
});

/* ---------- Copy email ---------- */
$$('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Press Ctrl+C';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  });
});

/* ---------- Touch screens: card "press" effect ----------
   Phones have no hover, so a card lights up while it is being touched.
   Scrolling past a card cancels it, so it doesn't flash while scrolling. */
if (matchMedia('(hover: none)').matches) {
  let pressed = null;
  let pressTimer;
  const release = () => {
    clearTimeout(pressTimer);
    if (pressed) {
      const card = pressed;
      pressed = null;
      setTimeout(() => card.classList.remove('is-pressed'), 180);
    }
  };
  document.addEventListener('touchstart', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    pressed = card;
    // tiny delay so a quick scroll flick doesn't light the card up
    pressTimer = setTimeout(() => card.classList.add('is-pressed'), 70);
  }, { passive: true });
  document.addEventListener('touchmove', () => {
    clearTimeout(pressTimer);
    if (pressed) { pressed.classList.remove('is-pressed'); pressed = null; }
  }, { passive: true });
  document.addEventListener('touchend', release, { passive: true });
  document.addEventListener('touchcancel', release, { passive: true });
}

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();
