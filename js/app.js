/* AIRFLOW — логика сайта: меню, консультация, заявки в WhatsApp, FAQ, навигация. */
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
$$('[data-wa]').forEach(a => { a.href = waLink('Здравствуйте! Хочу проконсультироваться по кондиционерам.'); });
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
if (!C.demoContacts) $('#contactsNote')?.remove();
if (C.address) { $('#addrText').textContent = C.address; $('#addrItem').hidden = false; }
if (C.mapEmbedUrl && /^https:\/\//.test(C.mapEmbedUrl)) { $('#mapLink').href = C.mapEmbedUrl; $('#mapItem').hidden = false; }
const yearEl = $('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ───────── prices: models from js/products.js ───────── */
const money = n => Math.round(n).toLocaleString(C.locale || 'ru-RU') + '\u00a0' + (C.currency || '₸');
const MODELS = (window.AIRFLOW_MODELS || []).filter(m => m && m.unitPrice > 0);
const turnkey = m => m.unitPrice + (m.installPrice > 0 ? m.installPrice : (Number(C.standardInstallPrice) || 0));
const joinAnd = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' и ' + a[a.length - 1] : (a[0] || '');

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

/* ───────── overlays (drawer, modals, sheets, menu) ───────── */
const scrim = $('#scrim'), mnav = $('#mnav'), burger = $('#burger');
let layer = null, lastFocus = null;
function openLayer(el) {
  if (layer && layer !== el) closeLayer(true);
  lastFocus = document.activeElement;
  layer = el;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  if (el !== mnav) scrim.classList.add('on');
  document.body.classList.add('lock');
  if (el === mnav) burger.setAttribute('aria-expanded', 'true');
  setTimeout(() => { const f = el.querySelector('.x, [data-close], button, input'); (f || el).focus({ preventScroll: true }); }, 80);
}
function closeLayer(silent) {
  if (!layer) return;
  layer.classList.remove('open');
  layer.setAttribute('aria-hidden', 'true');
  if (layer === mnav) burger.setAttribute('aria-expanded', 'false');
  scrim.classList.remove('on');
  document.body.classList.remove('lock');
  layer = null;
  if (!silent && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
scrim.addEventListener('click', () => closeLayer());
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

/* consult modal */
const cModal = $('#cModal');
function openConsult(comment = '') {
  const f = $('#consultForm');
  resetMsg(f);
  if (comment) f.elements.comment.value = comment;
  openLayer(cModal);
}

/* ───────── global click delegation ───────── */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-consult],[data-service],[data-close]');
  if (!t) return;
  if (t.dataset.consult !== undefined) { e.preventDefault(); openConsult(t.dataset.consult); return; }
  if (t.dataset.service) {
    const f = $('#leadForm'); f.elements.service.value = t.dataset.service; resetMsg(f);
    $('#request').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => f.elements.name.focus({ preventScroll: true }), reduce ? 0 : 700);
    return;
  }
  if (t.dataset.close !== undefined && layer && layer.contains(t)) { closeLayer(t.tagName === 'A'); }
});

/* ───────── services: a click anywhere on a card runs its own button ───────── */
$$('.sv').forEach(card => {
  const b = $('[data-service],[data-consult]', card);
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

/* ───────── forms: mask, validation, submit ───────── */
function fmtPhone(v) {
  // r — 10 цифр номера после кода страны +7; ведущая 8 (или повторно набранная 7) — это префикс, а не часть номера
  const t = v.trim();
  let r = (t.startsWith('+7') ? t.slice(2) : t).replace(/\D/g, '');
  if (!t.startsWith('+7') && r.length === 11 && /^[78]/.test(r)) r = r.slice(1);
  else if (r[0] === '8') r = r.slice(1);
  else if (r.length > 10 && r[0] === '7') r = r.slice(1);
  if (!r && !t.startsWith('+7')) return '';
  const d = '7' + r.slice(0, 10);
  const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
  let s = '+7';
  if (p[0]) s += ' (' + p[0] + (p[0].length === 3 ? ')' : '');
  if (p[1]) s += ' ' + p[1];
  if (p[2]) s += '-' + p[2];
  if (p[3]) s += '-' + p[3];
  return s;
}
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
  set('phone', /^7\d{10}$/.test(E.phone.value.replace(/\D/g, '').replace(/^8/, '7')) ? '' : 'Введите номер полностью: +7 (7xx) xxx-xx-xx');
  if (E.service && E.service.tagName === 'SELECT') set('service', E.service.value ? '' : 'Выберите услугу');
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
async function send(kind, payload) {
  const url = C.leadEndpoint;
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return r.ok ? 'ok' : 'fail';
  } catch (e) { return 'fail'; }
}
function bindForm(form) {
  if (!form || form.dataset.bound) return;
  form.dataset.bound = '1';
  const ph = form.elements.phone;
  ph.addEventListener('input', e => { if (!/^delete/.test(e.inputType || '')) ph.value = fmtPhone(ph.value); });
  ph.addEventListener('focus', () => { if (!ph.value) ph.value = '+7 '; });
  ph.addEventListener('blur', () => { if (ph.value.replace(/\D/g, '').length <= 1) ph.value = ''; });
  form.addEventListener('input', e => { const n = e.target.name; if (n && e.target.classList.contains('bad')) { e.target.classList.remove('bad'); const er = fieldErr(form, n); if (er) er.textContent = ''; } });
  form.addEventListener('change', e => { if (e.target.name === 'agree' || e.target.tagName === 'SELECT') { const er = fieldErr(form, e.target.name); if (er) er.textContent = ''; e.target.classList.remove('bad'); } });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    resetMsg(form);
    if (!validate(form)) return;
    const kind = form.dataset.kind, E = form.elements;
    const payload = { type: kind, name: E.name.value.trim(), phone: '+' + E.phone.value.replace(/\D/g, ''), comment: E.comment ? E.comment.value.trim() : '', page: location.href.split('#')[0], createdAt: new Date().toISOString() };
    payload.service = E.service ? E.service.value : '';
    const text = `Здравствуйте! Заявка с сайта.\nИмя: ${payload.name}\nТелефон: ${payload.phone}${payload.service ? '\nУслуга: ' + payload.service : ''}${payload.comment ? '\nКомментарий: ' + payload.comment : ''}`;
    const m = $('.form-msg', form);
    if (!C.leadEndpoint) {
      openWa(waLink(text));
      m.className = 'form-msg show ok';
      m.innerHTML = `<b>${ico('check')}Открыли WhatsApp с вашей заявкой</b><span>Нажмите «Отправить» в чате, и мы ответим в рабочее время. Если WhatsApp не открылся, нажмите кнопку ниже.</span><a class="btn btn-dark btn-sm" href="${esc(waLink(text))}" target="_blank" rel="noopener">${ico('chat')}Открыть WhatsApp</a>`;
      m.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    const btn = form.querySelector('[type=submit]') || $(`[form="${form.id}"]`);
    const label = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Отправляем…';
    const res = await send(kind, payload);
    btn.disabled = false; btn.innerHTML = label;
    if (res === 'ok') {
      m.className = 'form-msg show ok';
      m.innerHTML = `<b>${ico('check')}Спасибо, ${esc(payload.name)}!</b><span>Заявка отправлена. Мы перезвоним в рабочее время.</span>`;
      form.reset();
    } else {
      m.className = 'form-msg show fail';
      m.innerHTML = `<b>${ico('info')}Не удалось отправить</b><span>Проверьте соединение и попробуйте ещё раз — или напишите нам в WhatsApp.</span><a class="btn btn-dark btn-sm" href="${esc(waLink(text))}" target="_blank" rel="noopener">${ico('chat')}Написать в WhatsApp</a>`;
    }
    m.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
}
bindForm($('#leadForm'));
bindForm($('#consultForm'));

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
  const ph = $('.pr-ph'), cap = $('#prCap'), capP = $('#prCapP'), rows = $$('.pr-row');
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
