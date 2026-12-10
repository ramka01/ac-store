/* AirFlow — контакты из js/config.js, адрес приёма заявок и маска телефона.
   Меню, проверку формы, отправку и анимации делает assets/system.js. */
(() => {
  'use strict';
  const C = window.AIRFLOW_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const waLink = text => 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');

  /* контакты */
  if (C.phoneDisplay) $$('[data-phone]').forEach(e => { e.textContent = C.phoneDisplay; });
  if (C.phoneHref) $$('[data-tel]').forEach(a => { a.href = 'tel:' + C.phoneHref; });
  if (C.whatsapp) $$('[data-wa]').forEach(a => { a.href = waLink('Здравствуйте! Хочу проконсультироваться по кондиционерам.'); });
  if (C.email) {
    // a stand-in address on .example is never printed: the link keeps its words until the real e-mail is set
    if (!/\.example$/i.test(C.email)) $$('[data-email]').forEach(e => { e.textContent = C.email; });
    $$('[data-mail]').forEach(a => { a.href = 'mailto:' + C.email; });
    const form = $('#leadForm'); if (form) form.action = 'mailto:' + C.email;
  }
  if (C.hours) $$('[data-hours]').forEach(e => { e.textContent = C.hours; });
  if (C.demoContacts === false) $('#contactsNote')?.remove();
  if (C.address) { $('#addrText').textContent = C.address; $('#addrItem').hidden = false; }
  if (C.mapEmbedUrl && /^https:\/\//.test(C.mapEmbedUrl)) { $('#mapLink').href = C.mapEmbedUrl; $('#mapItem').hidden = false; }
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* заявки: адрес backend из config.js (POST); без него форма открывает письмо на email из config.js */
  const form = $('#leadForm');
  if (form && C.leadEndpoint) form.dataset.endpoint = C.leadEndpoint;

  /* маска телефона: +7 (7xx) xxx-xx-xx */
  function fmtPhone(v) {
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
  const ph = $('#f-phone');
  if (ph) {
    ph.addEventListener('input', e => { if (!/^delete/.test(e.inputType || '')) ph.value = fmtPhone(ph.value); });
    ph.addEventListener('focus', () => { if (!ph.value) ph.value = '+7 '; });
    ph.addEventListener('blur', () => { if (ph.value.replace(/\D/g, '').length <= 1) ph.value = ''; });
  }
})();
