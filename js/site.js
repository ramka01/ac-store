/* AIRFLOW — контакты из js/config.js, подбор по площади, кнопки WhatsApp и форма заявки.
   Меню, проверку полей формы и анимации делает assets/system.js. */
(() => {
  'use strict';
  const C = window.AIRFLOW_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = text => 'https://wa.me/' + String(C.whatsappNumber || '').replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
  const hello = 'Здравствуйте! ';

  /* контакты: всё из config.js, в разметке номеров и ссылок нет */
  const cities = (C.cities || []).join(' • ');
  $$('[data-cities]').forEach(e => { e.textContent = cities; });
  $$('[data-cities-and]').forEach(e => { e.textContent = (C.cities || []).join(' и '); });
  if (C.phoneDisplay) $$('[data-phone]').forEach(e => { e.textContent = C.phoneDisplay; });
  if (C.phoneRaw) $$('[data-tel]').forEach(a => { a.href = 'tel:' + C.phoneRaw; });
  if (C.whatsappNumber) $$('[data-wa]').forEach(a => {
    const t = a.dataset.wa;
    a.href = wa(t ? hello + t : '');
    a.target = '_blank'; a.rel = 'noopener';
  });
  if (C.instagramUrl) $$('[data-ig]').forEach(a => { a.href = C.instagramUrl; a.target = '_blank'; a.rel = 'noopener'; });
  if (C.instagramHandle) $$('[data-ig-handle]').forEach(e => { e.textContent = C.instagramHandle; });
  if (C.workHours) $$('[data-hours]').forEach(e => { e.textContent = C.workHours; });
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* первый экран: площадь в один тап меняет текст главной кнопки и сообщение в WhatsApp */
  const cta = $('#heroWa');
  const ctaText = $('#heroWaText');
  const pickArea = btn => {
    const area = btn.dataset.area;
    $$('[data-area]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    if (ctaText) ctaText.textContent = 'Рассчитать на ' + area.replace(' ', '\u00a0') + ' в WhatsApp';
    if (cta && C.whatsappNumber) cta.href = wa(hello + 'Нужен подбор кондиционера и монтаж под ключ для помещения ' + area + '. Подскажите подходящие модели и стоимость.');
  };
  $$('[data-area]').forEach(b => b.addEventListener('click', () => pickArea(b)));
  const first = $('[data-area][aria-pressed="true"]') || $('[data-area]');
  if (first) pickArea(first);

  /* сервис: три карточки, одна кнопка — её текст и сообщение в WhatsApp следуют за выбранной услугой */
  const svcBtn = $('#svcWa');
  const svcText = $('#svcWaText');
  const pickSvc = card => {
    $$('.svc-card').forEach(c => c.setAttribute('aria-pressed', String(c === card)));
    if (svcText) svcText.textContent = card.dataset.cta;
    if (svcBtn && C.whatsappNumber) svcBtn.href = wa(hello + 'Хочу заказать услугу «' + card.dataset.svc + '». Подскажите ближайшее время и стоимость.');
  };
  $$('.svc-card').forEach(c => c.addEventListener('click', () => pickSvc(c)));
  const svcFirst = $('.svc-card[aria-pressed="true"]') || $('.svc-card');
  if (svcFirst) pickSvc(svcFirst);

  /* копирование номера (удобно с компьютера) */
  const copyStatus = $('#copy-status');
  $$('[data-copy-phone]').forEach(btn => btn.addEventListener('click', async () => {
    const num = C.phoneDisplay || '';
    let ok = false;
    try { await navigator.clipboard.writeText(num); ok = true; } catch (_) {
      const t = document.createElement('textarea');
      t.value = num; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;left:-9999px';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      t.remove();
    }
    const label = $('span', btn);
    if (label) label.textContent = ok ? 'Номер скопирован' : 'Не удалось скопировать';
    if (copyStatus) copyStatus.textContent = ok ? ' · номер ' + num + ' в буфере обмена' : '';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { if (label) label.textContent = 'Скопировать номер'; if (copyStatus) copyStatus.textContent = ''; }, 2500);
  }));

  /* заявка: без сервера, проверенные поля уходят готовым сообщением в WhatsApp */
  const form = $('#leadForm');
  if (form) {
    const status = $('[data-form-status]', form);
    form.addEventListener('submit', e => {
      // неполные поля подсвечивает system.js (он слушает submit следом за нами)
      if (!form.checkValidity()) return;
      e.preventDefault();
      const d = new FormData(form);
      const text = [
        'Заявка с сайта AIRFLOW',
        'Город: ' + d.get('city'),
        'Задача: ' + d.get('task'),
        'Телефон: ' + d.get('phone')
      ].join('\n');
      const url = wa(text);
      const win = window.open(url, '_blank', 'noopener');
      if (!win) location.href = url;
      setTimeout(() => { if (status) status.textContent = 'Открыли WhatsApp с готовым сообщением. Нажмите «Отправить» в чате, и мы ответим в рабочее время.'; }, 0);
    });
  }

  /* маска телефона: +7 (7xx) xxx-xx-xx */
  function fmtPhone(v) {
    const t = v.trim();
    let r = (t.startsWith('+7') ? t.slice(2) : t).replace(/\D/g, '');
    if (!t.startsWith('+7') && r.length === 11 && /^[78]/.test(r)) r = r.slice(1);
    else if (r[0] === '8') r = r.slice(1);
    else if (r.length > 10 && r[0] === '7') r = r.slice(1);
    if (!r && !t.startsWith('+7')) return '';
    const p = [r.slice(0, 3), r.slice(3, 6), r.slice(6, 8), r.slice(8, 10)];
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
