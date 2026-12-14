/*
 * AIRFLOW — модели для блока «Цены под ключ» (#prices) и цены «от … ₸ с установкой» на первом экране.
 * Источник: прайс «Топ-15 ходовых кондиционеров» от 11.11.2026, раздел Almacom.
 *
 * Поля модели:
 *   brand, model  — бренд и модель, как в прайсе
 *   series        — серия
 *   power         — мощность по маркировке: '07', '09', '12', '18', '24'
 *   area          — «для комнаты до N м²»: верхняя граница площади из прайса
 *   unitPrice     — цена блока, ₸
 *   installPrice  — необязательно: своя цена монтажа для этой модели, ₸.
 *                   Пусто — берётся standardInstallPrice из js/config.js.
 *   inverter      — инвертор (true) или обычный on/off (false)
 *   wifi          — встроенный Wi-Fi
 *   popular       — true: модель видна сразу (показываются 4), остальные — под кнопкой «Показать все»
 *
 * Цена под ключ = unitPrice + (installPrice или standardInstallPrice).
 */
window.AIRFLOW_MODELS = [
  // Almacom Favorite 2026 и Comfort Time — обычные (on/off)
  { brand: 'Almacom', model: 'ACH-09QF', series: 'Favorite 2026', power: '09', area: 25, unitPrice: 148922, inverter: false, wifi: true, popular: true },
  { brand: 'Almacom', model: 'ACH-12CT', series: 'Comfort Time', power: '12', area: 35, unitPrice: 159197, inverter: false, wifi: false, popular: false },
  { brand: 'Almacom', model: 'ACH-12QF', series: 'Favorite 2026', power: '12', area: 35, unitPrice: 170856, inverter: false, wifi: true, popular: true },
  // TODO: для 18 и 24 стандартный монтаж может стоить дороже — при необходимости укажите installPrice
  { brand: 'Almacom', model: 'ACH-18QFA', series: 'Favorite 2026', power: '18', area: 55, unitPrice: 262633, inverter: false, wifi: true, popular: false },
  { brand: 'Almacom', model: 'ACH-24QFA', series: 'Favorite 2026', power: '24', area: 70, unitPrice: 342289, inverter: false, wifi: true, popular: false },

  // Almacom 2026 — инверторы
  { brand: 'Almacom', model: 'ACH-09QI', series: 'Quality Inverter', power: '09', area: 25, unitPrice: 198438, inverter: true, wifi: true, popular: false },
  { brand: 'Almacom', model: 'ACH-12QI', series: 'Quality Inverter', power: '12', area: 35, unitPrice: 218440, inverter: true, wifi: true, popular: false },
  { brand: 'Almacom', model: 'ACH-09MWI', series: 'Modern White', power: '09', area: 25, unitPrice: 200025, inverter: true, wifi: true, popular: true },
  { brand: 'Almacom', model: 'ACH-12MWI', series: 'Modern White', power: '12', area: 35, unitPrice: 211455, inverter: true, wifi: true, popular: true },
  { brand: 'Almacom', model: 'ACH-12MGI', series: 'Modern Graphite', power: '12', area: 35, unitPrice: 228371, inverter: true, wifi: true, popular: false }
];
