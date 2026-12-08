(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const FALLBACK = 'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

/* ---------- FadeIn (whileInView, once) ---------- */
function setupFade(root = document) {
  const els = [...root.querySelectorAll('[data-fade]:not([data-ready])')];
  if (reduce) return els.forEach(e => e.style.opacity = 1);
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const e = en.target; io.unobserve(e);
    e.style.transition = `opacity ${e.dataset.dur || .7}s cubic-bezier(.25,.1,.25,1) ${e.dataset.delay || 0}s, transform ${e.dataset.dur || .7}s cubic-bezier(.25,.1,.25,1) ${e.dataset.delay || 0}s`;
    e.style.opacity = 1; e.style.transform = 'none';
  }), { rootMargin: '50px' });
  els.forEach(e => {
    e.dataset.ready = 1;
    e.style.transform = `translate(${e.dataset.x || 0}px, ${e.dataset.y ?? 30}px)`;
    io.observe(e);
  });
}

/* ---------- render content ---------- */
const mk = (tag, html, cls) => { const e = document.createElement(tag); e.innerHTML = html; if (cls) e.className = cls; return e; };
const fade = (e, delay) => { e.setAttribute('data-fade', ''); if (delay) e.dataset.delay = delay; return e; };
const check = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';

$('#yr').textContent = new Date().getFullYear();
$('#photo').addEventListener('error', function () { if (this.src !== FALLBACK) this.src = FALLBACK; });

// marquee
const gifs = [
'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif','https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif','https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif','https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif','https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif','https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif','https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif','https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif','https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif','https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif','https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif','https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif','https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif','https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif','https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif','https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif','https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif','https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif','https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif','https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif','https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif'];
const fillRow = (el, list) => { const h = list.map(s => `<img src="${s}" alt="" loading="lazy">`).join(''); el.innerHTML = h + h + h; };
fillRow($('#row1'), gifs.slice(0, 11)); fillRow($('#row2'), gifs.slice(11));

// about
const tl = list => list.map(([a, b, c]) => `<div class="tl"><div><b>${a}</b><small>${b}</small></div><em>${c}</em></div>`).join('');
$('#exp').innerHTML = tl(experience); $('#edu').innerHTML = tl(education);
$('#skills').innerHTML = skills.map(([n, v]) => `<div class="sk" data-w="${v}"><div class="top"><span>${n}</span><span>${v}%</span></div><div class="bar"><i></i></div></div>`).join('');
$('#chips').innerHTML = chips.map(c => `<span>${c}</span>`).join('');
document.querySelectorAll('.sk').forEach(s => new IntersectionObserver((en, ob) => {
  if (!en[0].isIntersecting) return; ob.disconnect(); $('i', s).style.width = s.dataset.w + '%';
}, { threshold: .5 }).observe(s));

// services
const sl = $('#slist');
services.forEach(([n, d], i) => sl.append(fade(mk('div', `<span class="num">0${i + 1}</span><div><h3>${n}</h3><p>${d}</p></div>`, 'srow'), i * .1)));

// process
$('#proc').append(...proc.map(([, t, d], i) => fade(mk('div', `<p class="hero-heading n">0${i + 1}</p><h3>${t}</h3><p class="t">${d}</p>`), i * .1)));

// pricing
$('#plans').append(...plans.map(([n, p, pop, f], i) => fade(mk('div',
  `<p class="tag">${pop ? 'Popular' : ''}</p><h3>${n}</h3><p class="price"><small>PKR </small>${p}</p><ul>${f.map(x => `<li>${check}${x}</li>`).join('')}</ul><a href="#contact" class="pill">Get started</a>`,
  'plan' + (pop ? ' pop' : '')), i * .1)));

// faq
$('#faq').innerHTML = faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- Projects: sticky stacking cards ---------- */
const featured = [projects[0], projects[4], projects[22]];
const shot = (url, w, h, vw = 1280) => `https://image.thum.io/get/width/${w}/crop/${h}/viewportWidth/${vw}/${url}`;
const hideBroken = 'onerror="this.style.visibility=\'hidden\'"';
const cards = $('#cards');
featured.forEach(([name, url, , label], i) => {
  const w = mk('div', `<div class="csticky"><article class="card" style="top:${i * 28}px">
    <div class="chead"><div><span class="num">0${i + 1}</span><div style="display:block"><p class="label">${label}</p><h3 class="ptitle">${name}</h3></div></div>
    <a class="pill live" href="${url}" target="_blank" rel="noopener noreferrer">Live Project</a></div>
    <div class="cimgs"><div class="c1">
      <img loading="lazy" ${hideBroken} alt="${name} home page" src="${shot(url, 700, 450)}" style="height:clamp(130px,16vw,230px)">
      <img loading="lazy" ${hideBroken} alt="${name} mobile view" src="${shot(url, 600, 900, 420)}" style="height:clamp(160px,22vw,340px)"></div>
      <div class="c2"><img loading="lazy" ${hideBroken} alt="${name} full page" src="${shot(url, 900, 1100)}"></div></div>
  </article></div>`, 'cwrap');
  cards.append(w);
});
const cardEls = [...cards.querySelectorAll('.card')];
function updCards() {
  const r = cards.getBoundingClientRect();
  const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
  cardEls.forEach((c, i) => {
    const total = cardEls.length, target = 1 - (total - 1 - i) * 0.03, start = i / total;
    c.style.transform = `scale(${1 + (target - 1) * clamp((p - start) / (1 - start))})`;
  });
}

// all projects list
const labels = { ecommerce: 'E-Commerce', business: 'Business', technology: 'Technology' };
let filter = 'all', shown = 9, open = false;
const arrow = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>';
function drawAll() {
  const vAll = $('#vAll'); vAll.textContent = open ? 'Hide projects' : `View all ${projects.length} projects`;
  $('#allBody').hidden = !open;
  const list = projects.filter(p => filter === 'all' || p[2] === filter);
  $('#pgrid').innerHTML = list.slice(0, shown).map(([n, u, , l]) => `<a class="pc" href="${u}" target="_blank" rel="noopener noreferrer"><div><b>${n}</b><small>${l}</small></div>${arrow}</a>`).join('');
  $('#more').hidden = shown >= list.length;
  [...$('#filters').children].forEach(b => { b.classList.toggle('on', b.dataset.f === filter); b.setAttribute('aria-pressed', b.dataset.f === filter); });
}
$('#filters').innerHTML = [['All', 'all'], ['E-Commerce', 'ecommerce'], ['Business', 'business'], ['Technology', 'technology']].map(([l, f]) => `<button type="button" class="pill" data-f="${f}">${l}</button>`).join('');
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; shown = 9; drawAll(); } });
$('#vAll').addEventListener('click', () => { open = !open; drawAll(); });
$('#more').addEventListener('click', () => { shown += 9; drawAll(); });
drawAll();

/* ---------- AnimatedText: char-by-char scroll reveal ---------- */
const at = $('#aboutText'), full = at.textContent.trim();
at.setAttribute('aria-label', full); at.textContent = '';
const chars = []; let idx = 0;
full.split(' ').forEach((word, wi, arr) => {
  const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
  [...word].forEach(c => { const s = document.createElement('span'); s.textContent = c; s.style.opacity = reduce ? 1 : .2; w.append(s); chars.push([s, idx++]); });
  at.append(w); if (wi < arr.length - 1) { at.append(' '); idx++; }
});
function updText() {
  if (reduce) return;
  const r = at.getBoundingClientRect(), vh = innerHeight;
  const p = clamp((vh * .8 - r.top) / (vh * .6 + r.height));
  chars.forEach(([s, i]) => { const a = i / full.length, b = (i + 1) / full.length; s.style.opacity = (.2 + .8 * clamp((p - a) / (b - a))).toFixed(3); });
}

/* ---------- Marquee scroll ---------- */
const mq = $('#marquee'), r1 = $('#row1'), r2 = $('#row2');
function updMarquee() {
  const top = mq.getBoundingClientRect().top + scrollY;
  const o = (scrollY - top + innerHeight) * 0.3;
  r1.style.transform = `translateX(${o - 200}px)`; r2.style.transform = `translateX(${-(o - 200)}px)`;
}

/* ---------- scroll loop ---------- */
let tick = false;
function onScroll() { tick = false; updMarquee(); updText(); updCards(); }
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Magnet ---------- */
const mg = $('.magnet');
if (matchMedia('(pointer: fine)').matches && !reduce) {
  const padding = 150, strength = 3;
  addEventListener('mousemove', e => {
    const r = mg.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const on = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
    mg.style.transition = on ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out';
    mg.style.transform = on ? `translate3d(${dx / strength}px, ${dy / strength}px, 0)` : 'translate3d(0,0,0)';
  }, { passive: true });
}

/* ---------- contact form -> WhatsApp ---------- */
$('#cf').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target), note = $('#note');
  const [n, m, t] = ['name', 'email', 'message'].map(k => String(d.get(k) || '').trim());
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { note.textContent = 'Please enter your name, a valid email and a message.'; return; }
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`*New message from portfolio*\n\n*Name:* ${n}\n*Email:* ${m}\n*Message:* ${t}`)}`, '_blank', 'noopener');
  e.target.reset(); note.textContent = 'Thanks! WhatsApp opened with your message — just press send.';
});

setupFade();
})();
