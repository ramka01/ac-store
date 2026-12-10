/*
 * AIRFLOW — единый источник контактов сайта.
 * Телефон, WhatsApp, Instagram, города и часы работы берутся только отсюда:
 * js/site.js подставляет их во все ссылки и подписи страницы.
 * Цены на сайте не публикуются: стоимость считаем индивидуально в WhatsApp.
 */
window.AIRFLOW_CONFIG = {
  brand: 'AIRFLOW',
  cities: ['Алматы', 'Астана'],
  phoneDisplay: '+7 702 921 6784',
  phoneRaw: '+77029216784',
  whatsappNumber: '77029216784',
  instagramUrl: 'https://www.instagram.com/airflow.hvac.kz/',
  instagramHandle: '@airflow.hvac.kz',
  workHours: 'Пн–Сб, 09:00–19:00'
};
