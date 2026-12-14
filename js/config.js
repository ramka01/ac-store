/*
 * AIRFLOW — настройки сайта: единый источник контактов.
 * js/app.js подставляет эти значения во все ссылки и подписи страницы.
 * В index.html те же контакты записаны запасным вариантом (на случай, если скрипт не загрузится) —
 * при смене номера или Instagram поправьте и там.
 */
window.AIRFLOW_CONFIG = {
  brand: 'AIRFLOW',

  demoContacts: false,
  cities: ['Алматы', 'Астана'],
  phoneDisplay: '+7 702 921 6784',
  phoneHref: '+77029216784',
  whatsapp: '77029216784',          // номер для wa.me, только цифры
  instagramUrl: 'https://www.instagram.com/airflow.hvac.kz/',
  instagramHandle: '@airflow.hvac.kz',
  email: '',                        // пустая строка = e-mail не показывается
  address: '',                      // например: 'г. Алматы, ул. …' — пустая строка = адрес не показывается
  hours: 'Пн–Сб, 09:00–19:00',
  mapEmbedUrl: '',                  // ссылка на карту (2ГИС / Яндекс / Google) — появится кнопка «Открыть карту»

  /*
   * Условия и цены. Пустая строка или false = пункт на сайте не показывается.
   * Модели и цены блоков — в js/products.js.
   */
  warrantyText: 'официальная гарантия производителя',
  kaspiInstallment: false,          // TODO: true = в первом экране появится «рассрочка Kaspi»
  installsCount: '',                // TODO: например '500+' — в первом экране появится «500+ установок»
  standardInstallPrice: 45000,      // стандартный монтаж, ₸: прибавляется к цене блока в «цене под ключ»

  /*
   * Приём заявок.
   * Пустая строка: заявка из формы открывается в WhatsApp готовым сообщением на номер выше.
   * Если появится свой сервер — укажите URL (POST, JSON), и форма будет отправлять заявку туда.
   * Тело запроса: { type: 'lead', name, phone, service, comment, page, createdAt }
   * Ожидаемый ответ: HTTP 2xx.
   */
  leadEndpoint: '',

  currency: '₸',
  locale: 'ru-RU'
};
