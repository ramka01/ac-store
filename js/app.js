/* AIRFLOW — логика сайта: меню, ссылки и заявки в WhatsApp, цены, FAQ, навигация. */
{
'use strict';
const C = window.AIRFLOW_CONFIG || {};
document.body.classList.remove('no-js');

/* ───────── utils ───────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = n => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const waLink = text => 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');

/* ───────── contacts from config ───────── */
$$('[data-phone]').forEach(e => { e.textContent = C.phoneDisplay || ''; });
$$('[data-tel]').forEach(a => { a.href = 'tel:' + (C.phoneHref || ''); });

/* ───────── WhatsApp: every link opens a chat with a message for its place (data-wa="hero", "footer", …) ───────── */
const WA_HELLO = 'Здравствуйте! Хочу проконсультироваться по кондиционерам.';
const WA_TEXT = {
  hero: 'Здравствуйте! Хочу кондиционер с установкой. Помогите подобрать модель.',
  'prices-works': 'Здравствуйте! Хочу узнать стоимость работ.',
  process: 'Здравствуйте! Нужна помощь с подбором кондиционера.',
  services: 'Здравствуйте! Хочу обсудить задачу по кондиционерам.'
};
const waText = a => a.dataset.waText || WA_TEXT[a.dataset.wa] || WA_HELLO;
const setWa = a => { a.href = waLink(waText(a)); };
$$('[data-wa]').forEach(setWa);
if (C.email) {
  $$('[data-email]').forEach(e => { e.textContent = C.email; });
  $$('[data-mail]').forEach(a => { a.href = 'mailto:' + C.email; });
} else {
  $$('[data-mail]').forEach(a => a.closest('li')?.remove());
}
if (C.hours) $$('[data-hours]').forEach(e => { e.textContent = C.hours; });
if (C.instagramUrl) $$('[data-ig]').forEach(a => { a.href = C.instagramUrl; });
if (C.instagramHandle) $$('[data-ig-handle]').forEach(e => { e.textContent = C.instagramHandle; });
if (C.cities && C.cities.length) $$('[data-cities]').forEach(e => { e.textContent = C.cities.join(' и '); });
if (C.address) { $('#addrText').textContent = C.address; $('#addrItem').hidden = false; }
if (C.mapEmbedUrl && /^https:\/\//.test(C.mapEmbedUrl)) { $('#mapLink').href = C.mapEmbedUrl; $('#mapItem').hidden = false; }
const yearEl = $('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ───────── prices: models from js/products.js ───────── */
const money = n => Math.round(n).toLocaleString(C.locale || 'ru-RU') + '\u00a0' + (C.currency || '₸');
const MODELS = (window.AIRFLOW_MODELS || []).filter(m => m && m.unitPrice > 0);
const turnkey = m => m.unitPrice + (m.installPrice > 0 ? m.installPrice : (Number(C.standardInstallPrice) || 0));
const joinAnd = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' и ' + a[a.length - 1] : (a[0] || '');

/* ───────── prices: model cards (4 popular first, the rest under «Показать все») ───────── */
{
  const list = $('#models'), more = $('#modelsMore'), SHOWN = 4;
  if (list && MODELS.length) {
    const sorted = MODELS.map((m, i) => ({ m, i })).sort((a, b) => (!!b.m.popular - !!a.m.popular) || (turnkey(a.m) - turnkey(b.m)) || (a.i - b.i)).map(x => x.m);
    const card = (m, extra) => {
      const name = `${m.brand} ${m.model}`, parts = [m.series, m.inverter ? 'инвертор' : '', m.wifi ? 'Wi-Fi' : ''].filter(Boolean), meta = parts.join(' · ');
      const text = `Здравствуйте! Хочу эту модель: ${name}${meta ? ' (' + meta + ')' : ''}, для комнаты до ${m.area} м². На сайте цена под ключ от ${money(turnkey(m))}.`;
      return `<li class="mdl"${extra ? ' data-extra hidden' : ''}>
        <div class="mdl-ph"><img src="assets/cat-inverter.webp" alt="" width="960" height="720" loading="lazy" decoding="async"></div>
        <div class="mdl-in">
          <h3>${esc(name)}</h3>
          ${meta ? `<p class="mdl-meta">${parts.map(x => `<span>${esc(x)}</span>`).join(' · ')}</p>` : ''}
          <p class="mdl-area">${ico('area')}Для комнаты до ${esc(m.area)} м²</p>
          <p class="mdl-price"><small>от</small> ${money(turnkey(m))}</p>
          <p class="mdl-note">Включён стандартный монтаж: трасса до 3\u00a0м, кронштейны, вакуумирование, запуск</p>
          <a class="btn btn-dark btn-sm btn-block" data-wa="prices-model" data-wa-text="${esc(text)}" target="_blank" rel="noopener">Хочу эту модель</a>
        </div>
      </li>`;
    };
    list.innerHTML = sorted.map((m, i) => card(m, i >= SHOWN)).join('');
    $$('[data-wa]', list).forEach(setWa);
    if (sorted.length > SHOWN && more) {
      const label = `Показать все модели (${sorted.length})`;
      more.textContent = label; more.hidden = false;
      more.addEventListener('click', () => {
        const open = more.getAttribute('aria-expanded') !== 'true';
        $$('[data-extra]', list).forEach(li => { li.hidden = !open; });
        more.setAttribute('aria-expanded', open);
        more.textContent = open ? 'Свернуть' : label;
        if (!open) list.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  } else if (list) list.hidden = true;
}

/* ───────── prices: works (standardInstallPrice and workPrices from config) ───────── */
{
  const P = Object.assign({ install: C.standardInstallPrice }, C.workPrices || {});
  $$('[data-price]').forEach(el => {
    const v = Number(P[el.dataset.price]);
    if (v > 0) el.innerHTML = `<small>от</small> ${money(v)}`;
    else el.closest('li').hidden = true;
  });
}

/* ───────── first screen: cities, terms, lowest turnkey price ───────── */
{
  // «в Алматы и Астане»: -а → -е (Астана → Астане), остальные названия не меняются; своя форма — C.citiesIn
  const inCity = c => /а$/.test(c) ? c.slice(0, -1) + 'е' : c;
  const where = C.citiesIn || (C.cities && C.cities.length ? 'в ' + joinAnd(C.cities.map(inCity)) : '');
  if (where) $$('[data-cities-in]').forEach(e => { e.textContent = where; });
  const w = $('.hero-usp [data-warranty]');
  if (w) { if (C.warrantyText) w.textContent = C.warrantyText; else w.hidden = true; }
  const k = $('.hero-usp [data-kaspi]'); if (k) k.hidden = !C.kaspiInstallment;
  const n = $('.hero-usp [data-installs]');
  if (n && C.installsCount) { n.textContent = C.installsCount + ' установок'; n.hidden = false; }
  const hp = $('.hero-price');
  if (hp) {
    if (MODELS.length) $('[data-min-price]', hp).textContent = money(Math.min(...MODELS.map(turnkey)));
    else hp.hidden = true;
  }
}

/* ───────── mobile menu ───────── */
const mnav = $('#mnav'), burger = $('#burger');
let layer = null, lastFocus = null;
function openLayer(el) {
  if (layer && layer !== el) closeLayer(true);
  lastFocus = document.activeElement;
  layer = el;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  if (el === mnav) burger.setAttribute('aria-expanded', 'true');
  setTimeout(() => { const f = el.querySelector('.x, [data-close], button, input'); (f || el).focus({ preventScroll: true }); }, 80);
}
function closeLayer(silent) {
  if (!layer) return;
  layer.classList.remove('open');
  layer.setAttribute('aria-hidden', 'true');
  if (layer === mnav) burger.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('lock');
  layer = null;
  if (!silent && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  if (!layer) return;
  if (e.key === 'Escape') { closeLayer(); return; }
  if (e.key === 'Tab') {
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]', layer).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
burger.addEventListener('click', () => openLayer(mnav));

/* ───────── global click delegation ───────── */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-service],[data-close]');
  if (!t) return;
  if (t.dataset.service) {
    const f = $('#leadForm'), sel = f.elements.service;
    sel.value = t.dataset.service;
    if (!sel.value) { sel.value = 'Другое'; if (!f.elements.comment.value) f.elements.comment.value = t.dataset.service; }
    resetMsg(f);
    $('#request').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => f.elements.name.focus({ preventScroll: true }), reduce ? 0 : 700);
    return;
  }
  if (t.dataset.close !== undefined && layer && layer.contains(t)) { closeLayer(t.tagName === 'A'); }
});

/* ───────── model cards: a click anywhere on a card runs its own button ───────── */
$$('.mdl').forEach(card => {
  const b = $('[data-wa]', card);
  if (b) card.addEventListener('click', e => { if (!e.target.closest('button, a')) b.click(); });
});

/* ───────── reviews slider (only when the block is on the page) ───────── */
const slider = $('#slider'), dots = $('#dots');
if (slider && dots) {
const slides = $$('li', slider);
let pages = 1;
function slideW() { return slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(slider).columnGap) || 0); }
function layoutDots() {
  const vis = Math.max(1, Math.round(slider.clientWidth / slideW()));
  pages = Math.max(1, slides.length - vis + 1);
  dots.innerHTML = Array.from({ length: pages }, (_, i) => `<button role="tab" aria-label="Отзыв ${i + 1}" data-i="${i}"></button>`).join('');
  dots.hidden = pages < 2;
  syncDots();
}
function cur() { return Math.round(slider.scrollLeft / slideW()); }
function syncDots() {
  const c = Math.min(cur(), pages - 1);
  $$('button', dots).forEach((b, i) => { b.classList.toggle('on', i === c); b.setAttribute('aria-selected', i === c); });
  const rc = $('#rCount'); if (rc) rc.textContent = `${String(c + 1).padStart(2, '0')} / ${String(pages).padStart(2, '0')}`;
  $('#rPrev').disabled = slider.scrollLeft < 4;
  $('#rNext').disabled = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 4;
}
const go = i => slider.scrollTo({ left: Math.max(0, Math.min(i, pages - 1)) * slideW(), behavior: reduce ? 'auto' : 'smooth' });
$('#rPrev').addEventListener('click', () => go(cur() - 1));
$('#rNext').addEventListener('click', () => go(cur() + 1));
dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
slider.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); } });
let sT; slider.addEventListener('scroll', () => { cancelAnimationFrame(sT); sT = requestAnimationFrame(syncDots); }, { passive: true });
const sliderRO = new ResizeObserver(layoutDots); sliderRO.observe(slider);
}

/* ───────── FAQ ───────── */
$$('#acc .qa').forEach((qa, i) => {
  const b = $('button', qa), a = $('.ans', qa), aid = 'ans' + i;
  a.id = aid; b.setAttribute('aria-controls', aid);
  b.addEventListener('click', () => {
    const open = !qa.classList.contains('open');
    $$('#acc .qa.open').forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
    qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  });
});
$('#acc .qa button').click();

/* ───────── request form: name, service, comment → WhatsApp ───────── */
function fieldErr(form, name) { const el = form.elements[name]; return (el && el.closest('.field')?.querySelector('.err')) || form.querySelector(`.err[data-for="${name}"]`); }
function validate(form) {
  let first = null;
  const set = (name, msg) => {
    const el = form.elements[name]; if (!el) return;
    const er = fieldErr(form, name); if (er) er.textContent = msg;
    if (el.classList) el.classList.toggle('bad', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg && !first) first = el;
  };
  const E = form.elements;
  set('name', E.name.value.trim().length < 2 ? 'Укажите имя — хотя бы 2 буквы' : '');
  set('service', E.service.value ? '' : 'Выберите услугу');
  if (E.agree) set('agree', E.agree.checked ? '' : 'Нужно согласие на обработку данных');
  if (first) first.focus();
  return !first;
}
function openWa(url) {
  // without 'noopener' in the features, so a blocked popup (null) can be told from an opened tab
  const w = window.open(url, '_blank');
  if (w) { try { w.opener = null; } catch (_) {} } else { location.href = url; }
}
function resetMsg(form) { const m = $('.form-msg', form); if (m) { m.className = 'form-msg'; m.innerHTML = ''; } }
function bindForm(form) {
  if (!form) return;
  form.addEventListener('input', e => { const n = e.target.name; if (n && e.target.classList.contains('bad')) { e.target.classList.remove('bad'); const er = fieldErr(form, n); if (er) er.textContent = ''; } });
  form.addEventListener('change', e => { if (e.target.name === 'agree' || e.target.tagName === 'SELECT') { const er = fieldErr(form, e.target.name); if (er) er.textContent = ''; e.target.classList.remove('bad'); } });
  form.addEventListener('submit', e => {
    e.preventDefault();
    resetMsg(form);
    if (!validate(form)) return;
    const E = form.elements, name = E.name.value.trim(), service = E.service.value, comment = E.comment.value.trim();
    const text = `Здравствуйте! Заявка с сайта.\nИмя: ${name}\nУслуга: ${service}${comment ? '\nКомментарий: ' + comment : ''}`;
    openWa(waLink(text));
    const m = $('.form-msg', form);
    m.className = 'form-msg show ok';
    m.innerHTML = `<b>${ico('check')}Открыли WhatsApp с вашей заявкой</b><span>Нажмите «Отправить» в чате, и мы ответим в рабочее время. Если WhatsApp не открылся, нажмите кнопку ниже.</span><a class="btn btn-dark btn-sm" href="${esc(waLink(text))}" target="_blank" rel="noopener">${ico('chat')}Открыть WhatsApp</a>`;
    m.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
}
bindForm($('#leadForm'));

/* ───────── header, nav, to-top ───────── */
const hdr = $('#hdr'), toTop = $('#toTop');
let ticking = false;
function onScroll() {
  const y = scrollY, H = innerHeight;
  hdr.classList.toggle('scrolled', y > 24);
  toTop.classList.toggle('on', y > 900);
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
const navMap = [['.hero', '#home'], ['#brands', '#brands'], ['#prices', '#prices'], ['#process', '#services'], ['#services', '#services'], ['#about', '#about'], ['#request', '#contacts'], ['#contacts', '#contacts']];
const navIO = new IntersectionObserver(es => {
  es.forEach(en => {
    if (!en.isIntersecting) return;
    const href = navMap.find(([s]) => en.target.matches(s))[1];
    $$('.nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === href));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
navMap.forEach(([s]) => { const el = $(s); if (el) navIO.observe(el); });

/* ───────── prices: photo follows the row ───────── */
{
  const ph = $('.pr-ph'), cap = $('#prCap'), capP = $('#prCapP'), rows = $$('.pr-row').filter(r => !r.closest('li').hidden);
  if (ph && rows.length) {
    const show = row => {
      rows.forEach(r => r.classList.toggle('on', r === row));
      $$('img', ph).forEach(i => i.classList.toggle('on', i.dataset.k === row.dataset.ph));
      cap.textContent = $('.pr-t b', row).textContent;
      capP.textContent = $('.pr-p', row).textContent.replace(/\s+/g, ' ').trim();
    };
    const fine = matchMedia('(hover: hover) and (min-width: 961px)');
    rows.forEach(r => {
      r.addEventListener('pointerenter', () => { if (fine.matches) show(r); });
      r.addEventListener('focus', () => { if (fine.matches) show(r); });
    });
    show(rows[0]);
    // warm the cache so the first swap is instant
    if ('requestIdleCallback' in window) requestIdleCallback(() => $$('img', ph).forEach(i => { i.loading = 'eager'; }));
  }
}

/* ───────── init ───────── */
onScroll();
}
