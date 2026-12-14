/*
 * AIRFLOW — каталог кондиционеров для блока «Кондиционеры и цены» (#prices)
 * и цены «от … ₸ с установкой» на первом экране.
 * Источник: katalog_dlya_claude.md (прайсы Almacom от 11.11.2026 и DDC от 21.11.2026).
 *
 * Модели сгруппированы по брендам; порядок брендов и моделей здесь = порядок на сайте.
 * Поля названы как в каталоге, чтобы новые позиции можно было переносить оттуда:
 *   brand, series, model — бренд, серия, модель
 *   type                 — 'Inverter' или 'On/Off'
 *   area_m2              — площадь комнаты, м²: '20-25', '50', 'до 38'
 *   wifi                 — встроенный Wi-Fi
 *   installation_kit     — комплектация, как в прайсе («С медными трубами 3 м», «Без инсталляции», …)
 *   price_retail_kzt     — итоговая розничная цена, ₸ (её и видит покупатель)
 *   photo                — фото в assets/models/*.webp; пусто — в карточке будет название бренда
 *   photo_sample         — true: фото взято для примера (не этой модели), в карточке будет подпись «Фото для примера»
 *
 * Не добавляйте сюда оптовые цены и внутренние пометки: этот файл виден любому посетителю сайта.
 * «С установкой» на первом экране = самая низкая цена модели с медными трубами в комплекте
 * + standardInstallPrice из js/config.js.
 */
window.AIRFLOW_MODELS = [

  // ───── LG ─────
  { brand: 'LG', series: 'ProCOOL Dual Inverter', model: 'B09TS', type: 'Inverter', area_m2: '20-25', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 249990, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'ProCOOL Dual Inverter', model: 'B12TS', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 259990, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'ProCOOL Dual Inverter', model: 'B18TS', type: 'Inverter', area_m2: '50-55', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 359990, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'ProCOOL Dual Inverter', model: 'B24TS', type: 'Inverter', area_m2: '65-70', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 424990, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'AirFit Deluxe', model: 'H12S1D', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 334990, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'AirFit Deluxe', model: 'H18S1D', type: 'Inverter', area_m2: '50-55', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 379000, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'AirFit Deluxe', model: 'H24S1D', type: 'Inverter', area_m2: '65-70', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 439000, photo: 'assets/models/lg_dual_inverter.webp' },
  { brand: 'LG', series: 'ARTCOOL Mirror', model: 'AC12BK (R32)', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'Уточнить по партии', price_retail_kzt: 399990, photo: 'assets/models/lg_artcool_mirror.webp' },

  // ───── Samsung ─────
  { brand: 'Samsung', series: 'AR3000 Inverter', model: 'AR09TXHQASINUA', type: 'Inverter', area_m2: '20-25', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 209990, photo: 'assets/models/samsung_ar3000.webp' },
  { brand: 'Samsung', series: 'AR3000 Inverter', model: 'AR12TXHQASINUA', type: 'Inverter', area_m2: '30-35', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 239990, photo: 'assets/models/samsung_ar3000.webp' },
  { brand: 'Samsung', series: 'AR3000 Inverter', model: 'AR18BXHQASINUA', type: 'Inverter', area_m2: '50-55', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 324990, photo: 'assets/models/samsung_ar3000.webp' },
  { brand: 'Samsung', series: 'WindFree Mass', model: 'AR60F09C1DWNER', type: 'Inverter', area_m2: '20-25', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 304990, photo: 'assets/models/samsung_windfree.webp' },
  { brand: 'Samsung', series: 'WindFree Mass', model: 'AR60F12C1DWNER', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 334990, photo: 'assets/models/samsung_windfree.webp' },

  // ───── Gree ─────
  { brand: 'Gree', series: 'EVA', model: 'GWH09ALAXA-K3NNA1B (Gree-09 EVA)', type: 'On/Off', area_m2: '20-25', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 156250, photo: 'assets/models/gree_eva.webp' },
  { brand: 'Gree', series: 'EVA', model: 'GWH12ALBXB-K3NNA1B (Gree-12 EVA)', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 181250, photo: 'assets/models/gree_eva.webp' },
  { brand: 'Gree', series: 'EVA', model: 'GWH18ALCXD-K3NNA1B (Gree-18 EVA)', type: 'On/Off', area_m2: '50-55', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 281250, photo: 'assets/models/gree_eva.webp' },
  { brand: 'Gree', series: 'EVA', model: 'Gree-24 EVA', type: 'On/Off', area_m2: '65-70', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 345000, photo: 'assets/models/gree_eva.webp' },
  { brand: 'Gree', series: 'Bora', model: 'GWH09AAAXA-K3NNA1A', type: 'On/Off', area_m2: '20-25', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 162503, photo: 'assets/models/gree_bora.webp' },
  { brand: 'Gree', series: 'Bora', model: 'GWH12AABXB-K3NNA1B', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 183752, photo: 'assets/models/gree_bora.webp' },
  { brand: 'Gree', series: 'Comfort Inverter', model: 'GWH12ALBXB-K6DNA2A', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами', price_retail_kzt: 248488, photo: 'assets/models/gree_eva.webp' },

  // ───── Haier ─────
  { brand: 'Haier', series: 'Spirit', model: 'Haier Spirit 07', type: 'On/Off', area_m2: '15-20', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 115000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Spirit', model: 'Haier Spirit 09', type: 'On/Off', area_m2: '20-25', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 122000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Spirit', model: 'Haier Spirit 12', type: 'On/Off', area_m2: '30-35', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 145000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Spirit', model: 'Haier Spirit 18', type: 'On/Off', area_m2: '50-55', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 245000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Quantum', model: 'Haier Quantum 09', type: 'Inverter', area_m2: '20-25', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 160000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Quantum', model: 'Haier Quantum 12', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 179000, photo: 'assets/models/haier_spirit.webp' },
  { brand: 'Haier', series: 'Quantum', model: 'Haier Quantum 18', type: 'Inverter', area_m2: '50-55', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 275000, photo: 'assets/models/haier_spirit.webp' },

  // ───── MDV ─────
  { brand: 'MDV', series: 'Era', model: 'MDV Era 09', type: 'On/Off', area_m2: '20-25', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 115000, photo: 'assets/models/mdv_forest.webp' },
  { brand: 'MDV', series: 'Era', model: 'MDV Era 12', type: 'On/Off', area_m2: '30-35', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 138000, photo: 'assets/models/mdv_forest.webp' },
  { brand: 'MDV', series: 'Forest', model: 'MDV Forest 12', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 142000, photo: 'assets/models/mdv_forest.webp' },
  { brand: 'MDV', series: 'Iera', model: 'MDV Iera 07', type: 'Inverter', area_m2: '15-20', wifi: true, installation_kit: 'Без инсталляции', price_retail_kzt: 125000, photo: 'assets/models/mdv_forest.webp' },

  // ───── Almacom ─────
  { brand: 'Almacom', series: 'Favorite Wi-Fi 2026', model: 'ACH-09QF (Wi-Fi)', type: 'On/Off', area_m2: '20-25', wifi: true, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 148922, photo: 'assets/models/almacom_favorite.webp' },
  { brand: 'Almacom', series: 'Favorite Wi-Fi 2026', model: 'ACH-12QF (Wi-Fi)', type: 'On/Off', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 170856, photo: 'assets/models/almacom_favorite.webp' },
  { brand: 'Almacom', series: 'Comfort Time', model: 'ACH-12CT', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 159197, photo: 'assets/models/almacom_comfort_time.webp' },
  { brand: 'Almacom', series: 'Quality Inverter Wi-Fi 2026', model: 'ACH-12QI (Wi-Fi)', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 218440, photo: 'assets/models/almacom_quality_inv.webp' },
  { brand: 'Almacom', series: 'Modern White Inverter', model: 'ACH-12MWI', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 211455, photo: 'assets/models/almacom_modern_white.webp' },
  { brand: 'Almacom', series: 'Modern Graphite Inverter', model: 'ACH-12MGI', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 228371, photo: 'assets/models/almacom_modern_graphite.webp' },

  // ───── DUKE ─────
  { brand: 'DUKE', series: 'WP', model: 'DWM-07WP', type: 'On/Off', area_m2: '14-18', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 94200, photo: 'assets/models/duke_wp.webp' },
  { brand: 'DUKE', series: 'I Inverter', model: 'DWM-12I', type: 'Inverter', area_m2: '25-32', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 137813, photo: 'assets/models/duke_wp.webp' },

  // ───── OTEX ─────
  { brand: 'OTEX', series: 'TXi Inverter', model: 'OWM-12TXi', type: 'Inverter', area_m2: '25-34', wifi: false, installation_kit: 'С медными трубами 3 м', price_retail_kzt: 147600, photo: 'assets/models/otex_txi.webp' },

  // ───── Ditreex ─────
  { brand: 'Ditreex', series: 'K6XA61B', model: 'DTXS-12K6XA61B', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 141254, photo: 'assets/models/sample_white_a.webp', photo_sample: true }, // TODO: фото для примера — замените на фото этой модели и уберите photo_sample
  { brand: 'Ditreex', series: 'D6XAC1B Inverter', model: 'DTXS-12D6XAC1B', type: 'Inverter', area_m2: '30-35', wifi: false, installation_kit: 'Без инсталляции', price_retail_kzt: 171495, photo: 'assets/models/sample_white_a.webp', photo_sample: true }, // TODO: фото для примера — замените на фото этой модели и уберите photo_sample

  // ───── Aufit ─────
  { brand: 'Aufit', series: 'Inverter Wi-Fi', model: 'Aufit 09', type: 'Inverter', area_m2: '20-25', wifi: true, installation_kit: 'С медными трубами', price_retail_kzt: 125000, photo: 'assets/models/aufit.webp' },
  { brand: 'Aufit', series: 'Inverter Wi-Fi', model: 'Aufit 12', type: 'Inverter', area_m2: '30-35', wifi: true, installation_kit: 'С медными трубами', price_retail_kzt: 142000, photo: 'assets/models/aufit.webp' },

  // ───── Changhong ─────
  { brand: 'Changhong', series: 'CHGL', model: 'Changhong 12', type: 'On/Off', area_m2: '30-35', wifi: false, installation_kit: 'Уточнить по партии', price_retail_kzt: 132000, photo: 'assets/models/changhong.webp' },
  { brand: 'Changhong', series: 'CHGL', model: 'Changhong 18 (CHGL-18DL)', type: 'On/Off', area_m2: '50', wifi: false, installation_kit: 'С медной трубой', price_retail_kzt: 182000, photo: 'assets/models/changhong.webp' },

  // ───── Atlantic ─────
  { brand: 'Atlantic', series: 'On/Off', model: 'Atlantic 12', type: 'On/Off', area_m2: 'до 38', wifi: false, installation_kit: 'С медной инсталляцией 6-12', price_retail_kzt: 142000, photo: 'assets/models/sample_white_b.webp', photo_sample: true }, // TODO: фото для примера — замените на фото этой модели и уберите photo_sample
];
