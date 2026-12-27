/* SanctionsWatch — frontend logic. Vanilla JS, no build step. */
"use strict";

/* ---------- i18n ---------- */
const GRP_EN = {
  "Россия / Украина": "Russia / Ukraine", "Беларусь": "Belarus", "Иран": "Iran",
  "КНДР": "North Korea", "Терроризм": "Terrorism", "Наркотрафик": "Narcotics",
  "Кибер": "Cyber", "Magnitsky / права человека": "Magnitsky / human rights",
  "Сирия": "Syria", "Ирак": "Iraq", "Венесуэла": "Venezuela", "Куба": "Cuba",
  "Ливия": "Libya", "Йемен": "Yemen", "Сомали": "Somalia",
  "Судан / Юж. Судан": "Sudan / S. Sudan", "Мьянма": "Myanmar", "Афганистан": "Afghanistan",
  "Китай / Синьцзян / Гонконг": "China / Xinjiang / Hong Kong", "Балканы": "Balkans",
  "Никарагуа": "Nicaragua", "Зимбабве": "Zimbabwe",
  "Африка (Мали, ЦАР, Конго)": "Africa (Mali, CAR, DRC)", "Непролиферация": "Non-proliferation",
  "Морские / теневой флот": "Maritime / shadow fleet", "Прочие / без программы": "Other / no program",
};
const I18N = {
  ru: {
    nav_dash: "Обзор", nav_analytics: "Аналитика", nav_screen: "Скрининг", nav_batch: "Реестр", nav_log: "Изменения", nav_sources: "Источники",
    map_title: "География санкций",
    map_hint: "Страна = гражданство/регистрация субъекта (не страна-инициатор санкций). Насыщенность — число субъектов, логарифмическая шкала. Клик по стране — фильтр всего дашборда.",
    by_country: "Топ стран по числу записей",
    by_type: "Типы сущностей",
    measure_title: "Типы мер",
    measure_hint: "Блокировка — заморозка активов и полный запрет сделок; вторичные — риск санкций для третьих стран (подмножество блокирующих); non-SDN — ограничения отдельных операций (долг, акции, ценные бумаги); запрет захода в порты — ст. 3s Регл. ЕС 833/2014 для судов: порты и морские услуги ЕС закрыты, активы НЕ замораживаются",
    m_blocking: "Блокировка активов", m_non_sdn: "non-SDN — ограниченные меры",
    m_port_ban: "Запрет захода в порты / морские услуги (ЕС)",
    m_ssi: "· SSI (секторальные)", m_cmic: "· NS-CMIC (ценные бумаги)",
    m_ns_plc: "· NS-PLC", m_capta: "· CAPTA", m_ns_mbs: "· NS-MBS (меню мер)",
    m_secondary: "Вторичные санкции",

    by_program: "Тематические программы · топ-15",
    meth_title: "Как читать цифры",
    meth_records: "записей в списках — каждое включение субъекта в каждый список считается отдельно (один человек в 6 списках = 6 записей)",
    meth_unique: "уникальных субъектов — оценка после дедупликации по имени и дате рождения между списками",
    meth_note: "Медийные цифры («20 000+ санкций») обычно дополнительно включают секторальные меры (эмбарго, экспортный контроль, ценовые потолки) и списки 30+ юрисдикций. Здесь — персональные/корпоративные листинги 8 реестров плюс суда под ст. 3s Регл. ЕС 833/2014 (запрет захода в порты — не заморозка активов).",
    total: "Всего записей", persons: "Физлица", entities: "Организации", vessels: "Суда", aircraft: "Воздушные суда", cryptos: "Криптокошельки",
    q_ph: "Имя, компания, судно, ИНН, IMO…",
    all_sources: "Все источники", all_types: "Все типы",
    log_title: "Журнал изменений списков",
    src_title: "Источники данных",
    src_note: "US (SDN + Consolidated non-SDN) / UK / UN загружаются напрямую из официальных реестров. EU / EUMARE / AU / JP / CA / CH — через нормализацию OpenSanctions (обновляется ежедневно из официальных списков; EUMARE — суда под ст. 3s Регл. ЕС 833/2014, транскрипция аннексов EUR-Lex). Скрининг для юридически значимых решений сверяйте с первоисточником.",
    foot_data: "Данные: OFAC · FCDO · ЕС · ООН · GAC · SECO · DFAT · MOF. Обновление ежедневно ночью (МСК).",
    generated: "срез от",
    results_n: "совпадений",
    r_f_all: "Все", r_f_hi: "Совпадение", r_f_md: "Проверить", r_f_lo: "Слабые",
    searching: "поиск…",
    type_q: "Введите запрос для проверки — минимум 2 символа.",
    refine: "Уточнить", adv_dob: "Дата / год рождения", adv_dob_ph: "ДД.ММ.ГГГГ / ГГГГ", adv_country: "Страна", adv_doc: "Документ / ИНН", adv_imo: "IMO / бортовой №", adv_reset: "Сбросить", adv_any: "Любая",
    adv_tip_country: "Страна по данным санкционных списков: гражданство, регистрация или порт приписки. У одной записи может быть несколько стран.",
    adv_tip_dob: "Можно ввести год (1966) или полную дату (25.03.1966). Записи без даты рождения не отсекаются.",
    adv_tip_doc: "Паспорт, нац. ID, ИНН — точное совпадение по номеру даёт 100% независимо от написания имени.",
    adv_tip_imo: "IMO судна или бортовой/серийный номер самолёта — точное совпадение даёт 100% независимо от названия.",
    d_weak_aliases: "Слабые псевдонимы (OFAC)",
    weak_match: "Совпадение только по слабому псевдониму OFAC (weak aka) — высокий риск ложного срабатывания, обязательна сверка идентификаторов.",
    id_match: "Точное совпадение по идентификатору",
    no_results: "Совпадений не найдено.",
    no_results_sub: "Отсутствие совпадения в этом срезе не является юридическим заключением. Проверьте написание и альтернативные транслитерации.",
    select_hint: "Выберите запись слева, чтобы увидеть детали.",
    d_aliases: "Также известен как", d_countries: "Страны", d_programs: "Программы", d_ids: "Идентификаторы",
    d_dob: "Дата рождения", d_listed: "Включён в список", d_listed_os: "Отслеживается с (по данным агрегатора)", d_source: "Списки", d_type: "Тип", d_measures: "Меры", d_remarks: "Примечания",
    d_warn: "Совпадение по названию — это не совпадение объекта. Сверьте идентификаторы в карточке выше.",
    d_warn_person: "Совпадение по имени — это не совпадение личности. Сверьте дату рождения, серию и номер документа, адрес в карточке выше.",
    d_warn_entity: "Совпадение по названию — это не совпадение компании. Сверьте ИНН / регистрационный номер, юридический адрес и санкционные программы в карточке выше.",
    d_warn_vessel: "Совпадение по названию — это не совпадение судна: одноимённые суда (и серии «имя + номер») встречаются часто. Сверьте номер IMO в карточке выше — он не меняется при смене имени и флага. Проверить судно можно также по внешним базам выше.",
    d_warn_aircraft: "Совпадение по названию — это не совпадение воздушного судна. Сверьте бортовой (регистрационный) или серийный номер в карточке выше — он привязан к борту, а не к названию. Проверить борт можно также по внешним базам выше.",
    d_warn_crypto: "Криптовалютный адрес идентифицирует кошелёк, но не раскрывает его владельца. Для оценки связи с проверяемым лицом используйте данные первоисточника и блокчейн-аналитики.",
    d_extcheck: "Проверить по номеру (внешние базы)",
    d_extcheck_note: "Позиция, статус и история — открываются в новой вкладке, внешние сайты.",
    t_person: "Физлицо", t_entity: "Организация", t_vessel: "Судно", t_aircraft: "Возд. судно", t_crypto: "Криптокошелёк", t_unknown: "Прочее",
    added: "добавлено", removed: "удалено", initial_load: "Первичная загрузка данных",
    log_csv: "Скачать CSV",
    log_eyebrow: "Аудит-трейл данных",
    log_hint: "Обновления источников, добавленные и удалённые записи.",
    log_search: "Имя или ID записи", log_all_sources: "Все источники", log_all_actions: "Все действия",
    log_period_7: "За 7 дней", log_period_30: "За 30 дней", log_period_all: "За всё время",
    log_added_only: "Только добавленные", log_removed_only: "Только удалённые",
    log_by_dates: "По датам", log_by_sources: "По источникам", log_reset: "Сбросить",
    log_group_dates: "Сгруппировано по обновлениям", log_group_sources: "Сгруппировано по источникам",
    log_updates_7: "обновлений за 7 дней", log_updates_30: "обновлений за 30 дней", log_updates_all: "обновлений за всё время",
    log_added_records: "добавлено записей", log_removed_records: "удалено записей", log_active_sources: "активных источников",
    log_date_time: "Дата и время", log_sources: "Источники", log_added: "Добавлено", log_removed: "Удалено",
    log_activity: "Активность", log_activity_7: "Активность за 7 дней", log_activity_30: "Активность за 30 дней", log_activity_all: "Активность за всё время",
    log_activity_hint: "Добавления и удаления по источникам", log_quick: "Быстрый просмотр",
    log_note: "Нажатие на строку открывает имена здесь. Поиск находит конкретную запись по имени или ID во всём журнале.",
    log_show_all: "Показать все записи", log_showing: "Показано", log_of: "из", log_updates_n: "обновлений",
    log_no_data: "Нет записей по выбранным условиям.", log_no_names: "Нет имён для отображения.",
    log_drawer_update: "Записи обновления", log_drawer_source: "Записи источника", log_drawer_search: "Поиск внутри списка",
    log_sources_n: "источников", log_without_removals: "без удалений", log_without_additions: "без добавлений",
    country_unknown: "Без страны", lang_btn: "EN",
    col_name: "Название", col_count: "Записей", col_url: "URL", col_fmt: "Формат", col_status: "Статус",
    hs_ok: "OK", hs_stale: "кеш (сбой загрузки)", hs_failed: "недоступен", hs_checked: "Проверка источников",
    years_title: "Динамика включений по годам",
    years_hint: "Официальные даты — UK (с 2020), ООН (с 2001) и суда ЕС под ст. 3s (EUMARE, из текстов регламентов). Прокси — первое появление в мониторинге OpenSanctions (EU/AU/JP/CA/CH и суда США): записи до 2022 означают «не ранее», пик 2023 — старт трекинга агрегатора, а не всплеск санкций. OFAC историю дат не публикует.",
    years_official: "UK + ООН + суда ЕС (официальные даты)",
    years_os: "Прокси (OpenSanctions, «не ранее»)",
    f_source: "Источник", f_type: "Тип", f_country: "Страна", f_program: "Программа", f_measure: "Мера", f_year: "Год",
    reset_all: "Сбросить всё", filters_loading: "фильтры: загрузка данных",
    click_to_filter: "клик — фильтр",
    a_eyebrow: "Аналитика охвата", a_title: "Пересечения санкционных списков", a_subtitle: "Как объекты распределены между источниками, мерами и юрисдикциями",
    a_records: "Записи", a_objects: "Уникальные объекты", a_loading: "Загрузка полного массива данных…", a_ready: "Расчёт по полному срезу базы",
    a_total: "Итого", a_total_objects: "Уникальных объектов в выборке", a_total_records: "Записей в выборке", a_2plus: "В двух и более списках", a_5plus: "В пяти и более списках", a_combos_n: "Комбинаций источников", a_sources_n: "источников",
    a_date: "Дата включения", a_date_hint: "Дата включения в конкретный список. Объект попадает в выборку, если хотя бы одна запись соответствует источнику и периоду, даже если ранее он уже был в других списках. Записи без даты при активном периоде исключаются. Часть дат OpenSanctions означает «отслеживается с», а не официальную дату включения; у OFAC даты в основном отсутствуют.",
    a_date_all: "За всё время", a_today: "Сегодня", a_yesterday: "Вчера", a_days_7: "Последние 7 дней", a_days_30: "Последние 30 дней", a_days_90: "Последние 90 дней", a_custom: "Произвольный период", a_from: "С", a_to: "По",
    a_min_lists: "Минимум списков", a_all_list_counts: "Все (1+)", a_exclude: "Исключить", a_no_exclude: "Не выбрано", a_any: "Любое", a_export: "Экспорт XLSX",
    a_combinations: "Комбинации списков", a_sort_hint: "«Объекты» — сортировка по числу объектов или записей. «Списки» — по числу источников в комбинации. Стрелка в заголовке столбца меняет направление.", a_combo_hint: "Нажмите на строку для детализации", a_sources: "Источники", a_share: "Доля от общего числа", a_sort_objects: "Объекты", a_sort_lists: "Списки",
    a_pairs: "Пары источников", a_pairs_hint: "Пересечения по текущей выборке", a_percent: "Показать проценты", a_counts: "Показать количество", a_less: "Меньше", a_more: "Больше", a_matrix_click: "Клик — фильтр по паре",
    a_all_objects: "Объекты текущей выборки", a_all_records: "Записи текущей выборки", a_selected_combo: "Выбранная комбинация", a_selected_pair: "Выбранная пара источников", a_clear_selection: "Сбросить выбор",
    a_object: "Объект", a_identifier: "Идентификатор", a_open: "Открыть", a_no_data: "Нет данных для выбранных условий.", a_shown: "Показано", a_of: "из", a_prev: "Назад", a_next: "Вперёд", a_remove_filter: "Убрать условие",
    a_method: "Комбинация — точный набор источников объекта. Пересечение в матрице — присутствие минимум в двух источниках, возможно и в других. Для судов приоритет дедупликации по IMO.",
    a_sheet_objects: "Объекты", a_sheet_records: "Записи", a_sheet_combos: "Комбинации", a_sheet_pairs: "Пересечения",
    b_title: "Пакетная проверка списка",
    b_hint: "Загрузите реестр контрагентов, судов или физлиц (XLSX, CSV) — каждая строка будет проверена по всем санкционным спискам. Колонки распознаются автоматически, перед запуском их можно скорректировать.",
    b_drop: "Перетащите файл сюда или нажмите для выбора",
    b_drop_sub: "XLSX, XLS или CSV — до 10 000 строк",
    b_tpl: "Скачать шаблон (XLSX)",
    b_privacy: "Файл обрабатывается целиком в вашем браузере и никуда не отправляется.",
    b_map_title: "Сопоставление колонок",
    b_map_name: "Название / ФИО",
    b_map_id: "Идентификатор",
    b_map_id_hint: "ИНН, ОГРН, IMO, бортовой/серийный номер, паспорт, налоговый номер — по этой колонке выполняется точный поиск (100% совпадение)",
    b_map_dob: "Дата рождения",
    b_map_country: "Страна",
    b_map_skip: "— не использовать —",
    b_map_type: "Тип сущности",
    b_type_any: "Любой",
    b_type_vessel: "Судно",
    b_type_entity: "Юрлицо",
    b_type_person: "Физлицо",
    b_type_aircraft: "Воздушное судно",
    b_type_crypto: "Криптокошелёк",
    b_run: "Запустить проверку",
    b_back: "Назад",
    b_res_title: "Результаты проверки",
    b_export: "Скачать отчёт (XLSX)",
    b_export_csv: "Скачать детализацию (CSV)",
    b_again: "Новая проверка",
    b_again_title: "Начать новую проверку?",
    b_again_warning: "Текущие результаты и раскрытая детализация будут удалены. Если они нужны, сначала скачайте отчёт XLSX или CSV.",
    b_again_cancel: "Отмена", b_again_confirm: "Начать новую",
    b_st_match: "Совпадение", b_st_review: "Проверить вручную", b_st_clean: "Чисто",
    b_f_all: "Все",
    b_th_row: "Ваша запись", b_th_status: "Статус", b_th_score: "Сходство",
    b_th_match: "Совпадение в списках", b_th_source: "Источник", b_th_type: "Тип",
    b_th_date: "Включён", b_th_programs: "Программы", b_th_measures: "Меры",
    b_shown: "показаны первые 300 из",
    b_rows: "строк",
    b_colrsz: "Потяните, чтобы изменить ширину столбца",
    b_err: "Не удалось прочитать файл. Поддерживаются XLSX, XLS и CSV.",
    b_need_name: "Укажите колонку с названием или идентификатором — без них проверка невозможна.",
    b_wait: "Дождитесь загрузки данных…",
    b_running: "проверяю…",
    b_idm: "по идентификатору",
    b_match_none: "—",
    b_th_basis: "Основание", b_th_record_id: "ID записи", b_th_ids: "Идентификаторы",
    b_basis_imo: "Точно по IMO", b_basis_id: "Точно по ID", b_basis_name: "По имени",
    b_matches_n: "совпадений", b_lists_n: "списков",
    b_details_show: "Показать детали", b_details_hide: "Скрыть детали",
    b_all_matches: "Все найденные записи", b_in_details: "в деталях",
    b_origin_source_field: "поле источника", b_origin_uk_ship_details: "поле UK ShipDetails",
    b_origin_uk_remarks: "извлечено из примечания UK", b_origin_ch_full_notes: "полная запись CH, notes",
    b_origin_ch_full_referents: "полная запись CH, referents",
    b_detail_note: "Дата, мера и программа сохранены отдельно для каждого источника.",
    b_sheet_results: "Результаты", b_sheet_details: "Детализация",
    b_export_matches: "Количество совпадений", b_export_lists: "Количество списков",
    b_export_basis: "Основание совпадения", b_export_origin: "Происхождение идентификатора",
  },
  en: {
    nav_dash: "Overview", nav_analytics: "Analytics", nav_screen: "Screening", nav_batch: "Register", nav_log: "Changelog", nav_sources: "Sources",
    map_title: "Sanctions geography",
    map_hint: "Country = subject's citizenship/registration (not the sanctioning state). Intensity = number of subjects, log scale. Click a country to filter the whole dashboard.",
    by_country: "Top countries by entries",
    by_type: "Entity types",
    measure_title: "Measure types",
    measure_hint: "Blocking — asset freeze and full dealing ban; secondary — risk for third-country parties (subset of blocking); non-SDN — restrictions on specific dealings (debt, equity, securities); port access ban — Art. 3s of EU Reg. 833/2014 for vessels: EU ports and maritime services are closed, assets are NOT frozen",
    m_blocking: "Asset blocking", m_non_sdn: "non-SDN — restricted dealings",
    m_port_ban: "Port access / maritime services ban (EU)",
    m_ssi: "· SSI (sectoral)", m_cmic: "· NS-CMIC (securities)",
    m_ns_plc: "· NS-PLC", m_capta: "· CAPTA", m_ns_mbs: "· NS-MBS (menu-based)",
    m_secondary: "Secondary sanctions risk",

    by_program: "Thematic programs · top 15",
    meth_title: "How to read the numbers",
    meth_records: "list entries — each designation in each list is counted separately (one person in 6 lists = 6 entries)",
    meth_unique: "unique subjects — estimate after cross-list deduplication by name and date of birth",
    meth_note: "Media figures (\"20,000+ sanctions\") typically also count sectoral measures (embargoes, export controls, price caps) and 30+ jurisdictions. This dashboard covers personal/corporate listings from 8 registers plus vessels under Art. 3s of EU Reg. 833/2014 (port access ban — not an asset freeze).",
    total: "Total entries", persons: "Individuals", entities: "Entities", vessels: "Vessels", aircraft: "Aircraft", cryptos: "Crypto wallets",
    q_ph: "Name, company, vessel, tax ID, IMO…",
    all_sources: "All sources", all_types: "All types",
    log_title: "List changelog",
    src_title: "Data sources",
    src_note: "US (SDN + Consolidated non-SDN) / UK / UN are fetched directly from official registers. EU / EUMARE / AU / JP / CA / CH come via OpenSanctions normalization (updated daily from official lists; EUMARE — vessels under Art. 3s of Reg. 833/2014, transcribed from EUR-Lex annexes). For legally significant decisions, verify against the primary source.",
    foot_data: "Data: OFAC · FCDO · EU · UN · GAC · SECO · DFAT · MOF. Refreshed nightly (MSK).",
    generated: "snapshot",
    results_n: "matches",
    r_f_all: "All", r_f_hi: "Match", r_f_md: "Review", r_f_lo: "Weak",
    searching: "searching…",
    type_q: "Type a query to screen — at least 2 characters.",
    refine: "Refine", adv_dob: "Birth date / year", adv_dob_ph: "MM/DD/YYYY / YYYY", adv_country: "Country", adv_doc: "Document / Tax ID", adv_imo: "IMO / tail no.", adv_reset: "Reset", adv_any: "Any",
    adv_tip_country: "Country as recorded in the sanctions lists: citizenship, registration or port of registry. A record may list several countries.",
    adv_tip_dob: "Enter a year (1966) or a full date (03/25/1966). Records without a birth date are not excluded.",
    adv_tip_doc: "Passport, national ID, tax ID — an exact number match scores 100% regardless of name spelling.",
    adv_tip_imo: "Vessel IMO or aircraft tail/serial number — an exact match scores 100% regardless of the name.",
    d_weak_aliases: "Weak aliases (OFAC)",
    weak_match: "Match via an OFAC weak alias only — high false-positive risk, verify identifiers before treating as a hit.",
    id_match: "Exact identifier match",
    no_results: "No matches found.",
    no_results_sub: "Absence of a match in this snapshot is not a legal conclusion. Check spelling and alternative transliterations.",
    select_hint: "Select an entry on the left to see details.",
    d_aliases: "Also known as", d_countries: "Countries", d_programs: "Programs", d_ids: "Identifiers",
    d_dob: "Date of birth", d_listed: "Listed on", d_listed_os: "Tracked since (aggregator data)", d_source: "Lists", d_type: "Type", d_measures: "Measures", d_remarks: "Remarks",
    d_warn: "A name match is not an identity match. Verify the identifiers in the record above.",
    d_warn_person: "A name match is not an identity match. Verify the date of birth, document series/number and address in the record above.",
    d_warn_entity: "A name match is not a company match. Verify the tax/registration number, registered address and sanctions programs in the record above.",
    d_warn_vessel: "A name match is not a vessel match: same-name vessels (and 'name + number' series) are common. Verify the IMO number in the record above — it never changes with name or flag. You can also check the vessel via the external databases above.",
    d_warn_aircraft: "A name match is not an aircraft match. Verify the tail (registration) or serial number in the record above — it is tied to the airframe, not the name. You can also check it via the external databases above.",
    d_warn_crypto: "A cryptocurrency address identifies a wallet, not its owner. Use the primary source and blockchain analytics to assess any connection to the screened subject.",
    d_extcheck: "Verify by number (external databases)",
    d_extcheck_note: "Position, status and history — open in a new tab, external sites.",
    t_person: "Individual", t_entity: "Entity", t_vessel: "Vessel", t_aircraft: "Aircraft", t_crypto: "Crypto wallet", t_unknown: "Other",
    added: "added", removed: "removed", initial_load: "Initial data load",
    log_csv: "Download CSV",
    log_eyebrow: "Data audit trail",
    log_hint: "Source updates, added and removed entries.",
    log_search: "Entry name or ID", log_all_sources: "All sources", log_all_actions: "All actions",
    log_period_7: "Last 7 days", log_period_30: "Last 30 days", log_period_all: "All time",
    log_added_only: "Added only", log_removed_only: "Removed only",
    log_by_dates: "By date", log_by_sources: "By source", log_reset: "Reset",
    log_group_dates: "Grouped by update", log_group_sources: "Grouped by source",
    log_updates_7: "updates in 7 days", log_updates_30: "updates in 30 days", log_updates_all: "updates all time",
    log_added_records: "entries added", log_removed_records: "entries removed", log_active_sources: "active sources",
    log_date_time: "Date and time", log_sources: "Sources", log_added: "Added", log_removed: "Removed",
    log_activity: "Activity", log_activity_7: "Activity · 7 days", log_activity_30: "Activity · 30 days", log_activity_all: "Activity · all time",
    log_activity_hint: "Additions and removals by source", log_quick: "Quick preview",
    log_note: "Select a row to preview names here. Search finds an entry by name or ID across the changelog.",
    log_show_all: "Show all entries", log_showing: "Showing", log_of: "of", log_updates_n: "updates",
    log_no_data: "No entries match the selected conditions.", log_no_names: "No names to display.",
    log_drawer_update: "Update entries", log_drawer_source: "Source entries", log_drawer_search: "Search within this list",
    log_sources_n: "sources", log_without_removals: "no removals", log_without_additions: "no additions",
    country_unknown: "No country", lang_btn: "RU",
    col_name: "Name", col_count: "Entries", col_url: "URL", col_fmt: "Format", col_status: "Status",
    hs_ok: "OK", hs_stale: "cache (fetch failed)", hs_failed: "unavailable", hs_checked: "Sources checked",
    years_title: "Listings by year",
    years_hint: "Official dates — UK (since 2020), UN (since 2001) and EU vessels under Art. 3s (EUMARE, from regulation texts). Proxy — first seen in OpenSanctions monitoring (EU/AU/JP/CA/CH and US vessels): entries before 2022 mean 'not earlier than'; the 2023 peak is the aggregator's tracking start, not a sanctions surge. OFAC does not publish designation dates.",
    years_official: "UK + UN + EU vessels (official dates)",
    years_os: "Proxy (OpenSanctions, 'not earlier than')",
    f_source: "Source", f_type: "Type", f_country: "Country", f_program: "Program", f_measure: "Measure", f_year: "Year",
    reset_all: "Reset all", filters_loading: "filters: loading data",
    click_to_filter: "click to filter",
    a_eyebrow: "Coverage analytics", a_title: "Sanctions list intersections", a_subtitle: "How subjects are distributed across sources, measures and jurisdictions",
    a_records: "Entries", a_objects: "Unique subjects", a_loading: "Loading the full dataset…", a_ready: "Calculated from the full dataset",
    a_total: "Total", a_total_objects: "Unique subjects in selection", a_total_records: "Entries in selection", a_2plus: "In two or more lists", a_5plus: "In five or more lists", a_combos_n: "Source combinations", a_sources_n: "sources",
    a_date: "Listing date", a_date_hint: "Date of inclusion in a specific list. A subject is included if at least one entry matches the source and period, even if it was already listed elsewhere. Undated entries are excluded when a period is active. Some OpenSanctions dates mean 'tracked since', not the official designation date; OFAC dates are mostly unavailable.",
    a_date_all: "All time", a_today: "Today", a_yesterday: "Yesterday", a_days_7: "Last 7 days", a_days_30: "Last 30 days", a_days_90: "Last 90 days", a_custom: "Custom period", a_from: "From", a_to: "To",
    a_min_lists: "Minimum lists", a_all_list_counts: "All (1+)", a_exclude: "Exclude", a_no_exclude: "None", a_any: "Any", a_export: "Export XLSX",
    a_combinations: "List combinations", a_sort_hint: "‘Subjects’ sorts by subject or entry count. ‘Lists’ sorts by the number of sources in a combination. The column-header arrow changes direction.", a_combo_hint: "Select a row for details", a_sources: "Sources", a_share: "Share of total", a_sort_objects: "Subjects", a_sort_lists: "Lists",
    a_pairs: "Source pairs", a_pairs_hint: "Intersections within the current selection", a_percent: "Show percentages", a_counts: "Show counts", a_less: "Less", a_more: "More", a_matrix_click: "Click to filter by pair",
    a_all_objects: "Subjects in current selection", a_all_records: "Entries in current selection", a_selected_combo: "Selected combination", a_selected_pair: "Selected source pair", a_clear_selection: "Clear selection",
    a_object: "Subject", a_identifier: "Identifier", a_open: "Open", a_no_data: "No data for the selected conditions.", a_shown: "Showing", a_of: "of", a_prev: "Previous", a_next: "Next", a_remove_filter: "Remove condition",
    a_method: "A combination is the subject's exact source set. A matrix intersection means presence in at least two sources, possibly including others. Vessel deduplication prioritises IMO.",
    a_sheet_objects: "Subjects", a_sheet_records: "Entries", a_sheet_combos: "Combinations", a_sheet_pairs: "Intersections",
    b_title: "Batch list screening",
    b_hint: "Upload a register of counterparties, vessels or individuals (XLSX, CSV) — every row is checked against all sanctions lists. Columns are detected automatically and can be adjusted before the run.",
    b_drop: "Drop a file here or click to browse",
    b_drop_sub: "XLSX, XLS or CSV — up to 10,000 rows",
    b_tpl: "Download template (XLSX)",
    b_privacy: "The file is processed entirely in your browser and is never uploaded anywhere.",
    b_map_title: "Column mapping",
    b_map_name: "Name",
    b_map_id: "Identifier",
    b_map_id_hint: "Tax ID, IMO, tail/serial number, passport, registration number — this column is used for exact-match lookup (100% score)",
    b_map_dob: "Date of birth",
    b_map_country: "Country",
    b_map_skip: "— skip —",
    b_map_type: "Entity type",
    b_type_any: "Any",
    b_type_vessel: "Vessel",
    b_type_entity: "Legal entity",
    b_type_person: "Individual",
    b_type_aircraft: "Aircraft",
    b_type_crypto: "Crypto wallet",
    b_run: "Run screening",
    b_back: "Back",
    b_res_title: "Screening results",
    b_export: "Download report (XLSX)",
    b_export_csv: "Download details (CSV)",
    b_again: "New check",
    b_again_title: "Start a new check?",
    b_again_warning: "The current results and expanded details will be deleted. If you need them, download the XLSX or CSV report first.",
    b_again_cancel: "Cancel", b_again_confirm: "Start new",
    b_st_match: "Match", b_st_review: "Review manually", b_st_clean: "Clear",
    b_f_all: "All",
    b_th_row: "Your entry", b_th_status: "Status", b_th_score: "Similarity",
    b_th_match: "Matched record", b_th_source: "Source", b_th_type: "Type",
    b_th_date: "Listed", b_th_programs: "Programs", b_th_measures: "Measures",
    b_shown: "showing first 300 of",
    b_rows: "rows",
    b_colrsz: "Drag to resize the column",
    b_err: "Could not read the file. XLSX, XLS and CSV are supported.",
    b_need_name: "Map a name or identifier column — screening is impossible without one.",
    b_wait: "Waiting for data to load…",
    b_running: "screening…",
    b_idm: "ID match",
    b_match_none: "—",
    b_th_basis: "Match basis", b_th_record_id: "Record ID", b_th_ids: "Identifiers",
    b_basis_imo: "Exact IMO", b_basis_id: "Exact ID", b_basis_name: "Name match",
    b_matches_n: "matches", b_lists_n: "lists",
    b_details_show: "Show details", b_details_hide: "Hide details",
    b_all_matches: "All matched records", b_in_details: "see details",
    b_origin_source_field: "source field", b_origin_uk_ship_details: "UK ShipDetails field",
    b_origin_uk_remarks: "extracted from UK remarks", b_origin_ch_full_notes: "CH full record, notes",
    b_origin_ch_full_referents: "CH full record, referents",
    b_detail_note: "Date, measure and program are preserved separately for each source.",
    b_sheet_results: "Results", b_sheet_details: "Details",
    b_export_matches: "Match count", b_export_lists: "List count",
    b_export_basis: "Match basis", b_export_origin: "Identifier origin",
  },
};
let LANG = localStorage.getItem("sw_lang") || "ru";
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || k;
const grp = (g) => (LANG === "en" ? (GRP_EN[g] || g) : g);
// ISO 3166-1 alpha-2 → localized country name via built-in Intl, fallback to code
let _cdn = null;
function countryName(code) {
  if (!code || code.length !== 2) return code;
  if (!_cdn || _cdn.lang !== LANG) {
    try { _cdn = { lang: LANG, dn: new Intl.DisplayNames([LANG], { type: "region" }) }; }
    catch { _cdn = { lang: LANG, dn: null }; }
  }
  try { return (_cdn.dn && _cdn.dn.of(code)) || code; } catch { return code; }
}

function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => (el.title = t(el.dataset.i18nTitle)));
  document.getElementById("langToggle").textContent = t("lang_btn");
}

function fillScreenSelects() {
  const fs = document.getElementById("fSource"), ft = document.getElementById("fType");
  const v1 = fs.value, v2 = ft.value;
  fs.innerHTML = `<option value="">${t("all_sources")}</option>` + SOURCES_ORDER.map((k) => `<option value="${k}">${k}</option>`).join("");
  ft.innerHTML = `<option value="">${t("all_types")}</option>` + ["person", "entity", "vessel", "aircraft", "crypto"].map((k) => `<option value="${k}">${t("t_" + k)}</option>`).join("");
  fs.value = v1; ft.value = v2;
}

/* ---------- theme ---------- */
let THEME = localStorage.getItem("sw_theme") || "light";
const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function applyTheme() {
  document.documentElement.dataset.theme = THEME;
  document.getElementById("themeToggle").innerHTML = THEME === "light" ? ICON_MOON : ICON_SUN;
}

/* ---------- data ---------- */
let STATS = null;   // precomputed snapshot (fast first paint)
let ALL = null;     // full records, needed for cross-filters
const SOURCES_ORDER = ["US", "UK", "EU", "EUMARE", "UN", "CA", "CH", "AU", "JP"];
// мини-флаги источников (lipis flag-icons 4x3, UN — упрощённый) — ~5.4 КБ инлайн
const FLAGS = {"US": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-us" viewBox="0 0 640 480"><path fill="#bd3d44" d="M0 0h640v480H0"/><path stroke="#fff" stroke-width="37" d="M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640"/><path fill="#192f5d" d="M0 0h364.8v258.5H0"/><marker id="us-a" markerHeight="30" markerWidth="30"><path fill="#fff" d="m14 0 9 27L0 10h28L5 27z"/></marker><path fill="none" marker-mid="url(#us-a)" d="m0 0 16 11h61 61 61 61 60L47 37h61 61 60 61L16 63h61 61 61 61 60L47 89h61 61 60 61L16 115h61 61 61 61 60L47 141h61 61 60 61L16 166h61 61 61 61 60L47 192h61 61 60 61L16 218h61 61 61 61 60z"/></svg>', "UK": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-gb" viewBox="0 0 640 480"><path fill="#012169" d="M0 0h640v480H0z"/><path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"/><path fill="#C8102E" d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"/><path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z"/><path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z"/></svg>', "EU": '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="flag-icons-eu" viewBox="0 0 640 480"><defs><g id="eu-d"><g id="eu-b"><path id="eu-a" d="m0-1-.3 1 .5.1z"/><use xlink:href="#eu-a" transform="scale(-1 1)"/></g><g id="eu-c"><use xlink:href="#eu-b" transform="rotate(72)"/><use xlink:href="#eu-b" transform="rotate(144)"/></g><use xlink:href="#eu-c" transform="scale(-1 1)"/></g></defs><path fill="#039" d="M0 0h640v480H0z"/><g fill="#fc0" transform="translate(320 242.3)scale(23.7037)"><use xlink:href="#eu-d" width="100%" height="100%" y="-6"/><use xlink:href="#eu-d" width="100%" height="100%" y="6"/><g id="eu-e"><use xlink:href="#eu-d" width="100%" height="100%" x="-6"/><use xlink:href="#eu-d" width="100%" height="100%" transform="rotate(-144 -2.3 -2.1)"/><use xlink:href="#eu-d" width="100%" height="100%" transform="rotate(144 -2.1 -2.3)"/><use xlink:href="#eu-d" width="100%" height="100%" transform="rotate(72 -4.7 -2)"/><use xlink:href="#eu-d" width="100%" height="100%" transform="rotate(72 -5 .5)"/></g><use xlink:href="#eu-e" width="100%" height="100%" transform="scale(-1 1)"/></g></svg>', "CA": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-ca" viewBox="0 0 640 480"><path fill="#fff" d="M150.1 0h339.7v480H150z"/><path fill="#d52b1e" d="M-19.7 0h169.8v480H-19.7zm509.5 0h169.8v480H489.9zM201 232l-13.3 4.4 61.4 54c4.7 13.7-1.6 17.8-5.6 25l66.6-8.4-1.6 67 13.9-.3-3.1-66.6 66.7 8c-4.1-8.7-7.8-13.3-4-27.2l61.3-51-10.7-4c-8.8-6.8 3.8-32.6 5.6-48.9 0 0-35.7 12.3-38 5.8l-9.2-17.5-32.6 35.8c-3.5.9-5-.5-5.9-3.5l15-74.8-23.8 13.4q-3.2 1.3-5.2-2.2l-23-46-23.6 47.8q-2.8 2.5-5 .7L264 130.8l13.7 74.1c-1.1 3-3.7 3.8-6.7 2.2l-31.2-35.3c-4 6.5-6.8 17.1-12.2 19.5s-23.5-4.5-35.6-7c4.2 14.8 17 39.6 9 47.7"/></svg>', "CH": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-ch" viewBox="0 0 640 480"><g fill-rule="evenodd" stroke-width="1pt"><path fill="red" d="M0 0h640v480H0z"/><g fill="#fff"><path d="M170 195h300v90H170z"/><path d="M275 90h90v300h-90z"/></g></g></svg>', "AU": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-au" viewBox="0 0 640 480"><path fill="#00008B" d="M0 0h640v480H0z"/><path fill="#fff" d="m37.5 0 122 90.5L281 0h39v31l-120 89.5 120 89V240h-40l-120-89.5L40.5 240H0v-30l119.5-89L0 32V0z"/><path fill="red" d="M212 140.5 320 220v20l-135.5-99.5zm-92 10 3 17.5-96 72H0zM320 0v1.5l-124.5 94 1-22L295 0zM0 0l119.5 88h-30L0 21z"/><path fill="#fff" d="M120.5 0v240h80V0zM0 80v80h320V80z"/><path fill="red" d="M0 96.5v48h320v-48zM136.5 0v240h48V0z"/><path fill="#fff" d="m527 396.7-20.5 2.6 2.2 20.5-14.8-14.4-14.7 14.5 2-20.5-20.5-2.4 17.3-11.2-10.9-17.5 19.6 6.5 6.9-19.5 7.1 19.4 19.5-6.7-10.7 17.6zm-3.7-117.2 2.7-13-9.8-9 13.2-1.5 5.5-12.1 5.5 12.1 13.2 1.5-9.8 9 2.7 13-11.6-6.6zm-104.1-60-20.3 2.2 1.8 20.3-14.4-14.5-14.8 14.1 2.4-20.3-20.2-2.7 17.3-10.8-10.5-17.5 19.3 6.8L387 178l6.7 19.3 19.4-6.3-10.9 17.3 17.1 11.2ZM623 186.7l-20.9 2.7 2.3 20.9-15.1-14.7-15 14.8 2.1-21-20.9-2.4 17.7-11.5-11.1-17.9 20 6.7 7-19.8 7.2 19.8 19.9-6.9-11 18zm-96.1-83.5-20.7 2.3 1.9 20.8-14.7-14.8-15.1 14.4 2.4-20.7-20.7-2.8 17.7-11L467 73.5l19.7 6.9 7.3-19.5 6.8 19.7 19.8-6.5-11.1 17.6zM234 385.7l-45.8 5.4 4.6 45.9-32.8-32.4-33 32.2 4.9-45.9-45.8-5.8 38.9-24.8-24-39.4 43.6 15 15.8-43.4 15.5 43.5 43.7-14.7-24.3 39.2 38.8 25.1Z"/></svg>', "JP": '<svg xmlns="http://www.w3.org/2000/svg" id="flag-icons-jp" viewBox="0 0 640 480"><defs><clipPath id="jp-a"><path fill-opacity=".7" d="M-88 32h640v480H-88z"/></clipPath></defs><g fill-rule="evenodd" stroke-width="1pt" clip-path="url(#jp-a)" transform="translate(88 -32)"><path fill="#fff" d="M-128 32h720v480h-720z"/><circle cx="523.1" cy="344.1" r="194.9" fill="#bc002d" transform="translate(-168.4 8.6)scale(.76554)"/></g></svg>', "UN": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="#5b92e5"/><g fill="none" stroke="#fff" stroke-width="14"><circle cx="320" cy="200" r="110"/><ellipse cx="320" cy="200" rx="46" ry="110"/><path d="M320 90v220M215 165h210M215 235h210"/><path d="M120 330c40 60 110 90 200 90M520 330c-40 60-110 90-200 90"/></g><g fill="#fff"><circle cx="150" cy="300" r="12"/><circle cx="185" cy="345" r="12"/><circle cx="230" cy="378" r="12"/><circle cx="490" cy="300" r="12"/><circle cx="455" cy="345" r="12"/><circle cx="410" cy="378" r="12"/></g></svg>'};
FLAGS.EUMARE = FLAGS.EU; // теневой флот ЕС — флаг ЕС
const SOURCE_FMT = { US: "XML / API", UK: "XML / CSV", EU: "XML / CSV", EUMARE: "EUR-Lex→CSV", UN: "XML",
  CA: "XLSX→CSV", CH: "XML→CSV", AU: "XLSX→CSV", JP: "XLSX→CSV" };

async function loadStats() {
  STATS = await (await fetch("data/stats.json")).json();
}
let ALL_PROMISE = null;
function loadAll(onprogress) {
  if (!ALL_PROMISE)
    ALL_PROMISE = fetch("data/entities/all.json").then(async (r) => {
      const total = +r.headers.get("Content-Length") || 0;
      if (!r.body || !total) return r.json();
      const reader = r.body.getReader();
      const chunks = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value); got += value.length;
        if (onprogress) onprogress(got / total);
      }
      const buf = new Uint8Array(got);
      let off = 0;
      for (const c of chunks) { buf.set(c, off); off += c.length; }
      return JSON.parse(new TextDecoder().decode(buf));
    });
  return ALL_PROMISE;
}

/* ---------- program grouping (ported from pipeline) ---------- */
const PROGRAM_GROUPS = [
  ["Россия / Украина", /RUSSIA|UKRAINE|UKR\b|\bRUS\b|RUSDA|ロシア|クリミア|ウクライナ/i],
  ["Беларусь", /BELARUS|\bBLR\b/i],
  ["Иран", /IRAN|\bIRN\b|IFSR/i],
  ["КНДР", /DPRK|NORTH KOREA|KOREA|\bPRK\b/i],
  ["Терроризм", /SDGT|FTO|TERROR|AL-QA|ISIS|DAESH|ISIL|TALIBAN|TAQA|タリバーン|アル・カーイダ/i],
  ["Наркотрафик", /SDNT|NARCOTIC|TCO|FENTANYL|ILLICIT-DRUGS/i],
  ["Кибер", /CYBER|MALICIOUS CYBER/i],
  ["Magnitsky / права человека", /MAGNIT|GLOMAG|GLOBAL HUMAN RIGHTS|HRIT|\bHR\b/i],
  ["Сирия", /SYRIA|CAESAR|\bSYR\b|EO13894/i],
  ["Ирак", /IRAQ|\bIRQ\b/i],
  ["Венесуэла", /VENEZUELA|\bVEN\b/i],
  ["Куба", /CUBA/i],
  ["Ливия", /LIBYA|\bLYB\b/i],
  ["Йемен", /YEMEN|\bYEM\b/i],
  ["Сомали", /SOMALIA|\bSOM\b/i],
  ["Судан / Юж. Судан", /SUDAN|\bSDN\b/i],
  ["Мьянма", /MYANMAR|BURMA|\bMMR\b/i],
  ["Афганистан", /AFGHAN|\bAFG\b/i],
  ["Китай / Синьцзян / Гонконг", /XINJIANG|HONG KONG|HK-EO|CHINA|XPCC|CMIC/i],
  ["Балканы", /BALKAN|BOSNIA|SERBIA|KOSOVO/i],
  ["Никарагуа", /NICARAGUA|\bNIC\b/i],
  ["Зимбабве", /ZIMBABWE|\bZIM\b/i],
  ["Африка (Мали, ЦАР, Конго)", /MALI|CAR\b|CENTRAL AFRICAN|DRCONGO|\bCOD\b|CONGO/i],
  ["Непролиферация", /NPWMD|WMD|PROLIF|ITSR/i],
  ["Морские / теневой флот", /PIRACY|MARITIME|\(VESSELS\)|VESSELS\) -/i],
];
function programGroups(programs) {
  const text = (programs || []).join(" ");
  const out = [];
  for (const [g, rx] of PROGRAM_GROUPS) if (rx.test(text)) out.push(g);
  return out.length ? out : ["Прочие / без программы"];
}
/* не-ISO значения стран из источников (UK OFSI и OFAC пишут страны строками) → ISO 3166-1 alpha-2.
   Ключи сравниваются через norm() — регистр и знаки не важны. Спорные регионы без однозначного
   кода (Kafia Kingi, Jammu And Kashmir, «Congo», «Former Soviet Union», Csxx/Yucs/Suhh) не маппим. */
const COUNTRY_FIX_RAW = {
  "Tunisia": "TN", "Algeria": "DZ", "Maldives": "MV", "Seychelles": "SC",
  "Morocco": "MA", "Mauritania": "MR", "Mauritius": "MU", "Comoros": "KM",
  "Democratic People'S Republic Of Korea": "KP", "Dprk": "KP", "Korea, South": "KR",
  "Congo (Democratic Republic)": "CD", "Congo, Republic Of The": "CG",
  "Iran (Islamic Republic Of)": "IR", "Region: Iran": "IR",
  "Saint Kitts And Nevis": "KN", "Saint Vincent And The Grenadines": "VC", "Saint Lucia": "LC",
  "The Gambia": "GM", "Dominica": "DM", "Guyana": "GY", "Suriname": "SR",
  "United Kingdom Of Great Britain And Northern Ireland": "GB", "Gb-Nir": "GB",
  "United States Of America": "US",
  "North Macedonia, The Republic Of": "MK", "Sierra Leone": "SL", "Benin": "BJ",
  "Palau": "PW", "Jersey": "JE", "Guernsey": "GG", "Man, Isle Of": "IM", "Gibraltar": "GI",
  "Cote D Ivoire": "CI", "Djibouti": "DJ", "Turkmenistan": "TM",
  "Vanuatu": "VU", "United Republic Of Tanzania": "TZ", "Barbados": "BB", "Namibia": "NA",
  "Bermuda": "BM", "Antigua And Barbuda": "AG", "Macau": "MO", "Bahamas, The": "BS",
  "Cape Verde": "CV", "Cabo Verde": "CV",
  "Palestinian": "PS", "Occupied Palestinian Territories": "PS", "State Of Palestine": "PS",
  "West Bank": "PS", "Region: Gaza": "PS", "Region: West Bank": "PS",
  "Region: North Gaza": "PS", "Region: Northern Gaza": "PS",
  "Region: Russia": "RU", "Region: Crimea": "UA", "Ua-Lpr": "UA",
  "Region: Northern Mali": "ML",
  "Curacao": "CW", "Aruba": "AW", "Iceland": "IS", "Samoa": "WS", "San Marino": "SM",
  "Viet Nam": "VN", "Madagascar": "MG",
  "China, Hong Kong Special Administrative Region": "HK",
};
const COUNTRY_FIX = {};
for (const [k, v] of Object.entries(COUNTRY_FIX_RAW)) COUNTRY_FIX[norm(k)] = v;
function fixCountry(c) { return COUNTRY_FIX[norm(c)] || c; }

/* ---------- cross-filters ---------- */
const FILTERS = { source: null, type: null, country: null, program: null, measure: null, year: null };
const filtersActive = () => Object.values(FILTERS).some((v) => v !== null);

function filteredRecords() {
  if (!ALL) return null;
  return ALL.filter((e) => {
    if (FILTERS.source && e.source !== FILTERS.source) return false;
    if (FILTERS.type && e.type !== FILTERS.type) return false;
    if (FILTERS.country) {
      const cs = (e.countries && e.countries.length ? e.countries : ["ZZ"]).map(fixCountry);
      if (!cs.includes(FILTERS.country)) return false;
    }
    if (FILTERS.program && !programGroups(e.programs).includes(FILTERS.program)) return false;
    if (FILTERS.measure &&
        !(e.measures && e.measures.length ? e.measures : ["blocking"]).includes(FILTERS.measure)) return false;
    if (FILTERS.year && (e.listed_on || "").slice(0, 4) !== FILTERS.year) return false;
    return true;
  });
}

let DEDUP_KEYS = null;
function aBaseKey(e) { return `${e.type}|${e.key || norm(e.name)}|${e.dob || ""}`; }
function aImo(e) {
  const m = (e.identifiers || []).join(" ").match(/\bimo\s*:?\s*(\d{7})\b/i);
  return m ? m[1] : "";
}
function buildDedup() {
  const baseImos = new Map();
  for (const e of ALL || []) {
    if (e.type !== "vessel") continue;
    const imo = aImo(e), base = aBaseKey(e);
    if (!baseImos.has(base)) baseImos.set(base, new Set());
    if (imo) baseImos.get(base).add(imo);
  }
  DEDUP_KEYS = new Map();
  for (const e of ALL || []) {
    const base = aBaseKey(e), imo = aImo(e);
    let key = base;
    if (e.type === "vessel") {
      if (imo) key = "vessel|imo|" + imo;
      else {
        const found = baseImos.get(base);
        if (found && found.size === 1) key = "vessel|imo|" + [...found][0];
      }
    }
    DEDUP_KEYS.set(e.id, key);
  }
}
function dedupKey(e) { return (DEDUP_KEYS && DEDUP_KEYS.get(e.id)) || aBaseKey(e); }

function computeStats(recs) {
  const bySource = {}, byType = {}, byCountry = {}, byProgram = {}, byMeasure = {};
  const uniq = new Set();
  for (const e of recs) {
    bySource[e.source] = (bySource[e.source] || 0) + 1;
    byType[e.type] = (byType[e.type] || 0) + 1;
    for (const c0 of (e.countries && e.countries.length ? e.countries : ["ZZ"])) {
      const c = fixCountry(c0);
      byCountry[c] = (byCountry[c] || 0) + 1;
    }
    for (const g of programGroups(e.programs))
      byProgram[g] = (byProgram[g] || 0) + 1;
    for (const m of (e.measures && e.measures.length ? e.measures : ["blocking"]))
      byMeasure[m] = (byMeasure[m] || 0) + 1;
    uniq.add(dedupKey(e));
  }
  const byYearOff = {}, byYearOs = {};
  for (const e of recs) {
    if (!e.listed_on) continue;
    const y = e.listed_on.slice(0, 4);
    (e.listed_on_kind === "official" ? byYearOff : byYearOs)[y] =
      ((e.listed_on_kind === "official" ? byYearOff : byYearOs)[y] || 0) + 1;
  }
  const sortY = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => a[0].localeCompare(b[0])));
  const sort = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]));
  return { total: recs.length, unique_subjects: uniq.size,
    by_source: sort(bySource), by_type: sort(byType),
    by_country: sort(byCountry), by_program: sort(byProgram),
    by_measure: sort(byMeasure),
    by_year_official: sortY(byYearOff), by_year_os: sortY(byYearOs),
    sources: STATS.sources, generated_at: STATS.generated_at };
}

function curStats() {
  if (ALL && filtersActive()) return computeStats(filteredRecords());
  if (ALL && ALL.length) { const s = computeStats(ALL); return s; }
  return STATS;
}

function setFilter(key, value) {
  FILTERS[key] = FILTERS[key] === value ? null : value;
  renderDashboard();
}

function renderChips() {
  const box = document.getElementById("chips");
  if (!ALL) {
    box.innerHTML = "";
    return;
  }
  if (!filtersActive()) { box.innerHTML = ""; return; }
  const labels = {
    source: [t("f_source"), FILTERS.source],
    type: [t("f_type"), t("t_" + FILTERS.type)],
    country: [t("f_country"), FILTERS.country === "ZZ" ? t("country_unknown") : countryName(FILTERS.country)],
    program: [t("f_program"), grp(FILTERS.program)],
    measure: [t("f_measure"), t("m_" + FILTERS.measure)],
    year: [t("f_year"), FILTERS.year],
  };
  box.innerHTML = Object.keys(labels).filter((k) => FILTERS[k]).map((k) =>
    `<span class="chip"><span class="k">${labels[k][0]}</span>${esc(String(labels[k][1]))}
     <button data-f="${k}" aria-label="×">×</button></span>`).join("") +
    `<button class="reset">${t("reset_all")}</button>`;
  box.querySelectorAll(".chip button").forEach((b) =>
    b.addEventListener("click", () => { FILTERS[b.dataset.f] = null; renderDashboard(); }));
  box.querySelector(".reset").addEventListener("click", () => {
    Object.keys(FILTERS).forEach((k) => (FILTERS[k] = null)); renderDashboard();
  });
}

/* ---------- router ---------- */
const ROUTES = ["dashboard", "analytics", "screening", "batch", "changelog", "sources"];
function route() {
  const r = (location.hash.replace("#/", "") || "dashboard").split("?")[0];
  const view = ROUTES.includes(r) ? r : "dashboard";
  ROUTES.forEach((x) => document.getElementById("view-" + x).classList.toggle("active", x === view));
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === view));
  syncNavScroll();
  if (view === "changelog") renderChangelog();
  if (view === "analytics") renderAnalytics();
  if (view === "screening") {
    // сквозные фильтры дашборда → селекты скрининга
    if (FILTERS.source) document.getElementById("fSource").value = FILTERS.source;
    if (FILTERS.type) document.getElementById("fType").value = FILTERS.type;
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

// плашка разделов: тени-намёки, когда не влезает, и докрутка до активной вкладки
function syncNavScroll() {
  const nav = document.getElementById("nav"), wrap = document.getElementById("navwrap");
  if (!nav || !wrap) return;
  wrap.classList.toggle("scr", nav.scrollWidth > nav.clientWidth + 2);
  const act = nav.querySelector("a.active");
  if (act) act.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  // sticky-панели фильтров липнут вплотную под шапкой (высота шапки меняется на мобильном)
  const hdr = document.querySelector(".top");
  if (hdr) for (const id of ["chips", "aChips"]) {
    const ch = document.getElementById(id);
    if (ch) ch.style.top = hdr.getBoundingClientRect().height + "px";
  }
}
window.addEventListener("resize", syncNavScroll);

/* ---------- dashboard ---------- */
const fmt = new Intl.NumberFormat("ru-RU");
const interactive = () => !!ALL; // фильтры работают после загрузки полного среза

function renderDashboard() {
  const s = curStats();
  document.getElementById("updated").textContent =
    `${t("generated")} ${new Date(s.generated_at).toLocaleString(LANG === "ru" ? "ru-RU" : "en-GB")}`;
  document.getElementById("footGen").textContent = `© SanctionsWatch · ${s.generated_at.slice(0, 10)}`;
  renderChips();

  // stat cards (источники кликабельны)
  const cards = [{ n: s.total, l: t("total"), cls: "" }];
  for (const src of SOURCES_ORDER)
    cards.push({ n: s.by_source[src] || 0, l: src, cls: "src", src });
  const st = document.getElementById("statrow");
  const infoTip =
    `<b>${fmt.format(s.total)}</b> — ${t("meth_records")}<br><br>` +
    `<b>${fmt.format(s.unique_subjects || 0)}</b> — ${t("meth_unique")}<br><br>${t("meth_note")}`;
  st.innerHTML = cards.map((c, i) =>
    `<div class="stat ${c.cls}${interactive() && c.src ? " clickable" : ""}${FILTERS.source === c.src && c.src ? " on" : ""}" data-i="${i}" data-src="${c.src || ""}">
      <div class="n">${fmt.format(c.n)}</div>
      <div class="l">${c.src ? `<span class="flagchip" aria-hidden="true">${FLAGS[c.src] || ""}</span>` : ""}${c.l}${i === 0 ? `<button class="info-i" type="button" aria-label="${esc(t("meth_title"))}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="10.5" x2="12" y2="16.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.2" r="1.3" fill="currentColor"/></svg></button>` : ""}</div>
      ${i === 0 ? `<span class="info-tip" role="tooltip">${infoTip}</span>` : ""}</div>`).join("");
  const infoBtn = st.querySelector(".info-i");
  if (infoBtn) {
    const tip = st.querySelector(".info-tip");
    let hideTimer = null;
    const place = () => smartPlace(tip, infoBtn.getBoundingClientRect());
    const show = () => { clearTimeout(hideTimer); place(); tip.classList.add("show"); };
    const hide = () => { hideTimer = setTimeout(() => tip.classList.remove("show"), 160); };
    infoBtn.addEventListener("mouseenter", show);
    infoBtn.addEventListener("mouseleave", hide);
    tip.addEventListener("mouseenter", show);
    tip.addEventListener("mouseleave", hide);
    infoBtn.addEventListener("click", (e) => { e.stopPropagation(); show(); });
    document.addEventListener("click", () => tip.classList.remove("show"));
  }
  // тултипы с полными названиями источников: hover на десктопе, long-press на тач-устройствах
  let srcTip = window.__srcTip;
  if (!srcTip) {
    srcTip = document.createElement("span");
    srcTip.className = "info-tip src-tip";
    document.body.appendChild(srcTip);
    srcTip.addEventListener("mouseenter", () => clearTimeout(window.__srcTipHideT));
    srcTip.addEventListener("mouseleave", () => { window.__srcTipHideT = setTimeout(() => srcTip.classList.remove("show"), 160); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".stat.src")) srcTip.classList.remove("show"); });
    window.__srcTip = srcTip;
  }
  srcTip.classList.remove("show");
  const showSrcTip = (el) => {
    if (!el.isConnected) return;
    const k = el.dataset.src;
    srcTip.textContent = (STATS.sources[k] && STATS.sources[k].name) || k;
    const r = el.getBoundingClientRect();
    srcTip.style.left = Math.max(8, Math.min(r.left, innerWidth - 336)) + "px";
    srcTip.style.top = (r.bottom + 6) + "px";
    srcTip.classList.add("show");
  };
  st.querySelectorAll(".stat.src").forEach((el) => {
    let hoverT = null, lpTimer = null, lpFired = false;
    el.addEventListener("mouseenter", () => {
      if (!matchMedia("(hover: hover)").matches) return;
      clearTimeout(window.__srcTipHideT);
      hoverT = setTimeout(() => showSrcTip(el), 200);
    });
    el.addEventListener("mouseleave", () => {
      clearTimeout(hoverT);
      window.__srcTipHideT = setTimeout(() => srcTip.classList.remove("show"), 160);
    });
    el.addEventListener("touchstart", () => {
      lpFired = false;
      clearTimeout(lpTimer);
      lpTimer = setTimeout(() => { lpFired = true; showSrcTip(el); }, 500);
    }, { passive: true });
    el.addEventListener("touchmove", () => clearTimeout(lpTimer), { passive: true });
    el.addEventListener("touchend", () => {
      clearTimeout(lpTimer);
      if (lpFired) window.__srcTipHideT = setTimeout(() => srcTip.classList.remove("show"), 2000);
    });
    el.addEventListener("click", (e) => {
      if (lpFired) { lpFired = false; e.preventDefault(); e.stopImmediatePropagation(); }
    });
  });

  if (interactive())
    st.querySelectorAll(".stat.clickable").forEach((el) =>
      el.addEventListener("click", () => setFilter("source", cards[+el.dataset.i].src)));

  // types — compact bar rows (same style as countries/programs)
  const typeMeta = [["person", t("persons")], ["entity", t("entities")], ["vessel", t("vessels")], ["aircraft", t("aircraft")], ["crypto", t("cryptos")]];
  const tmax = Math.max(1, ...typeMeta.map(([k]) => s.by_type[k] || 0));
  const tc = document.getElementById("typeChart");
  tc.innerHTML = typeMeta.map(([k, l]) => {
    const n = s.by_type[k] || 0;
    return `<div class="bar-row type${interactive() ? " clickable" : ""}${FILTERS.type === k ? " on" : FILTERS.type ? " dim" : ""}" data-type="${k}" title="${l}: ${fmt.format(n)}">
      <span class="cc">${l}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(n / tmax) * 100}%"></span></span>
      <span class="v">${fmt.format(n)}</span></div>`;
  }).join("");
  if (interactive())
    tc.querySelectorAll(".bar-row.clickable").forEach((el) =>
      el.addEventListener("click", () => setFilter("type", el.dataset.type)));

  // countries bars
  const cc = Object.entries(s.by_country).filter(([k]) => k !== "ZZ").slice(0, 15);
  const cmax = cc.length ? cc[0][1] : 1;
  const cCh = document.getElementById("countryChart");
  cCh.innerHTML = cc.map(([c, n]) =>
    `<div class="bar-row cty${interactive() ? " clickable" : ""}${FILTERS.country === c ? " on" : FILTERS.country ? " dim" : ""}" data-c="${c}" title="${esc(countryName(c))} (${c}): ${fmt.format(n)}">
      <span class="cc">${esc(countryName(c))}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(n / cmax) * 100}%"></span></span>
      <span class="v">${fmt.format(n)}</span></div>`).join("");
  if (interactive())
    cCh.querySelectorAll(".bar-row.clickable").forEach((el) =>
      el.addEventListener("click", () => setFilter("country", el.dataset.c)));

  // programs
  const progs = Object.entries(s.by_program || {}).slice(0, 15);
  const pmax = progs.length ? progs[0][1] : 1;
  const pCh = document.getElementById("programChart");
  pCh.innerHTML = progs.map(([g, n]) =>
    `<div class="bar-row prog${interactive() ? " clickable" : ""}${FILTERS.program === g ? " on" : FILTERS.program ? " dim" : ""}" data-p="${esc(g)}" title="${esc(grp(g))}: ${fmt.format(n)}">
      <span class="cc">${esc(grp(g))}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(n / pmax) * 100}%"></span></span>
      <span class="v">${fmt.format(n)}</span></div>`).join("");
  if (interactive())
    pCh.querySelectorAll(".bar-row.clickable").forEach((el) =>
      el.addEventListener("click", () => setFilter("program", el.dataset.p)));

  // measures (blocking / secondary / non-SDN; подтипы non-SDN — в подсказке)
  const bm = s.by_measure || {};
  const mc = document.getElementById("measureChart");
  const sub = ["ssi", "cmic", "ns_plc", "capta", "ns_mbs"].filter((k) => bm[k]);
  const subTitle = sub.map((k) => `${t("m_" + k).replace(/^· /, "")}: ${fmt.format(bm[k])}`).join("\n");
  const mEntries = ["blocking", "secondary", "non_sdn", "port_ban"].filter((k) => bm[k]).map((k) => [k, bm[k]]);
  if (mEntries.length) {
    const mmax = Math.max(...mEntries.map(([, n]) => n));
    mc.innerHTML = mEntries.map(([k, n]) =>
      `<div class="bar-row type${interactive() ? " clickable" : ""}${FILTERS.measure === k ? " on" : FILTERS.measure ? " dim" : ""}" data-m="${k}" title="${t("m_" + k)}: ${fmt.format(n)}${k === "non_sdn" && subTitle ? "\n" + subTitle : ""}${interactive() ? "\n" + t("click_to_filter") : ""}">
        <span class="cc">${t("m_" + k)}</span>
        <span class="bar-track"><span class="bar-fill${k !== "blocking" ? " amber" : ""}" style="width:${(n / mmax) * 100}%"></span></span>
        <span class="v">${fmt.format(n)}</span></div>`).join("");
    if (interactive())
      mc.querySelectorAll(".bar-row.clickable").forEach((el) =>
        el.addEventListener("click", () => setFilter("measure", el.dataset.m)));
  } else {
    mc.innerHTML = `<span class="muted small">${t("filters_loading")}…</span>`;
  }

  // listings by year: официальные даты (UK/UN) + прокси first_seen (остальные).
  // График всегда показывает ПОЛНЫЙ ряд (без учёта фильтров) — фильтр по году
  // только подсвечивает столбец (.on) и приглушает остальные (.dim), как ТОПы.
  const sY = (ALL && ALL.length && filtersActive()) ? computeStats(ALL) : s;
  const yc = document.getElementById("yearChart");
  if (yc && (sY.by_year_official || sY.by_year_os)) {
    const off = sY.by_year_official || {}, os = sY.by_year_os || {};
    const years = [...new Set([...Object.keys(off), ...Object.keys(os)])].sort();
    const tot = (y) => (off[y] || 0) + (os[y] || 0);
    const max = Math.max(1, ...years.map(tot));
    const lastY = +years[years.length - 1];
    const lastLabeled = Math.floor(lastY / 5) * 5; // ближайший «круглый» год снизу
    yc.innerHTML =
      `<div class="ygrid">` + years.map((y) => {
        const o = off[y] || 0, p = os[y] || 0, sum = o + p;
        const bh = Math.sqrt(sum / max) * 100; // sqrt-шкала: 2023 не забивает мелкие годы
        const offH = sum ? (o / sum) * 100 : 0;
        // подпись — на круглых годах; последний год — только если не слипается с круглой подписью
        const showLab = (+y % 5 === 0) || (+y === lastY && lastY - lastLabeled > 2);
        const kv = sum >= 1000 ? (Math.round(sum / 100) / 10).toString().replace(".", LANG === "ru" ? "," : ".") + "k" : (sum || "");
        return `<div class="ycol${interactive() ? " clickable" : ""}${FILTERS.year === y ? " on" : FILTERS.year ? " dim" : ""}" data-y="${y}" title="${y}: ${t("years_official")} — ${fmt.format(o)}; ${t("years_os")} — ${fmt.format(p)}${interactive() ? "\n" + t("click_to_filter") : ""}">
          <div class="ybars"><div class="yval" style="bottom:calc(${bh}% + 2px)">${kv}</div><div class="ybar" style="height:${bh}%">
            <div class="yseg os" style="height:${100 - offH}%"></div>
            <div class="yseg off" style="height:${offH}%"></div>
          </div></div>
          <div class="ytick${showLab ? " big" : ""}"></div>
          <div class="ylab">${showLab ? y : ""}</div>
        </div>`;
      }).join("") +
      `</div>
       <div class="ylegend">
         <span><i class="ysw off"></i>${t("years_official")}</span>
         <span><i class="ysw os"></i>${t("years_os")}</span>
       </div>`;
    if (interactive())
      yc.querySelectorAll(".ycol.clickable").forEach((el) =>
        el.addEventListener("click", () => setFilter("year", el.dataset.y)));
  }

  renderMap(s);
}

/* ---------- world map ---------- */
let GEO = null;
const mapState = { counts: {}, max: 1 };
function proj(lon, lat) {
  return [((lon + 180) / 360) * 1000, ((85 - lat) / 145) * 470];
}
function ringToPath(ring) {
  let d = "";
  for (let i = 0; i < ring.length; i++) {
    const [x, y] = proj(ring[i][0], ring[i][1]);
    d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  }
  return d + "Z";
}
function geomToPath(g) {
  if (!g) return "";
  if (g.type === "Polygon") return g.coordinates.map(ringToPath).join("");
  if (g.type === "MultiPolygon") return g.coordinates.map((p) => p.map(ringToPath).join("")).join("");
  return "";
}
async function loadGeo() {
  if (GEO) return GEO;
  GEO = await (await fetch("data/countries.geo.json")).json();
  return GEO;
}
function mapFill(n) {
  if (!n) return { cls: "d0", op: null };
  const tt = Math.log10(n + 1) / Math.log10(mapState.max + 1);
  return { cls: "dn", op: (0.18 + 0.82 * tt).toFixed(2) };
}
async function renderMap(s) {
  const svg = document.getElementById("worldmap");
  const tip = document.getElementById("mapTip");
  await loadGeo();
  mapState.counts = s.by_country || {};
  mapState.max = Math.max(1, ...Object.entries(mapState.counts)
    .filter(([k]) => k.length === 2 && k !== "ZZ").map(([, v]) => v));
  document.getElementById("mapMax").textContent = fmt.format(mapState.max);
  svg.classList.toggle("filterable", interactive());
  svg.classList.toggle("hascountry", !!FILTERS.country); // выбранная страна: яркая заливка, остальные приглушены
  svg.innerHTML = GEO.features.map((f) => {
    const iso = f.properties.iso2;
    const n = iso ? (mapState.counts[iso] || 0) : 0;
    const fl = mapFill(n);
    const sel = FILTERS.country && FILTERS.country === iso ? " on" : "";
    return `<path class="${fl.cls}${sel}"${fl.op ? ` fill-opacity="${fl.op}"` : ""}
      data-iso="${iso || ""}" data-name="${esc(f.properties.name)}" data-n="${n}"
      d="${geomToPath(f.geometry)}"/>`;
  }).join("");

  svg.querySelectorAll("path").forEach((p) => {
    p.addEventListener("mousemove", (ev) => {
      const iso = p.dataset.iso;
      if (!iso) return;
      p.classList.add("hover");
      const wrap = svg.closest(".mapwrap").getBoundingClientRect();
      const n = +p.dataset.n;
      tip.innerHTML = `<div class="tt-name">${esc(countryName(iso) !== iso ? countryName(iso) : p.dataset.name)} <span class="muted">${iso}</span></div>
        <span class="tt-n">${fmt.format(n)}</span> ${t("total").toLowerCase()}
        ${interactive() ? `<div class="tt-hint">${t("click_to_filter")}</div>` : ""}`;
      tip.style.display = "block";
      let tx = ev.clientX - wrap.left + 14, ty = ev.clientY - wrap.top + 12;
      if (tx + 250 > wrap.width) tx -= 270;
      if (ty + 90 > wrap.height) ty -= 100;
      tip.style.left = tx + "px"; tip.style.top = ty + "px";
    });
    p.addEventListener("mouseleave", () => { p.classList.remove("hover"); tip.style.display = "none"; });
    if (interactive())
      p.addEventListener("click", () => {
        tip.style.display = "none";
        if (p.dataset.iso) setFilter("country", p.dataset.iso);
      });
  });
}

/* ---------- normalization & matching ---------- */
const CYR2LAT = {
  а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",
  н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",
  ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya",
};
function translit(s) {
  return s.split("").map((c) => CYR2LAT[c] || c).join("");
}
function norm(s) {
  return (s || "").toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036F]/g, "").replace(/[^a-z0-9\u0400-\u04FF]+/g, " ").trim();
}
function tokens(s) { return norm(s).split(" ").filter((w) => w.length > 1); }

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const m = a.length, n = b.length;
  if (!m || !n) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function numTokens(s) { return norm(s).match(/\d+/g) || []; }
function tokenScore(qt, et) {
  if (qt === et) return 1;
  // префиксный бонус — только для токенов от 4 букв (иначе «as» матчится с «astrol»)
  if ((et.startsWith(qt) || qt.startsWith(et)) && Math.min(qt.length, et.length) >= 4) return 0.85;
  const d = levenshtein(qt, et);
  const mx = Math.max(qt.length, et.length);
  if (mx >= 5 && d <= 1) return 0.75;
  if (mx >= 7 && d <= 2) return 0.6;
  return 0;
}

function scoreVariants(tokenSets, qNorm, variants) {
  let best = 0;
  const qNums = numTokens(qNorm); // числа в запросе — различитель «Астрол-1» vs «Астрол-2»
  for (const v of variants) {
    const et = tokens(v);
    if (!et.length) continue;
    const vNorm = norm(v);
    const vNums = numTokens(vNorm);
    // число из запроса не подтверждено именем записи (нет или другое) → это, скорее всего,
    // другой объект: кап в зону ручной проверки. Лишние числа в имени записи не штрафуются.
    const numClash = qNums.length && qNums.some((n) => !vNums.includes(n));
    for (const qTokens of tokenSets) {
      if (!qTokens.length) continue;
      let sum = 0;
      for (const qt of qTokens) {
        let b = 0;
        for (const tok of et) b = Math.max(b, tokenScore(qt, tok));
        sum += b;
      }
      let s = sum / qTokens.length;
      if (vNorm === qNorm) s = 1;
      else if (vNorm.includes(qNorm) && qNorm.length > 3) s = Math.max(s, 0.9);
      if (numClash) s = Math.min(s, 0.65);
      best = Math.max(best, s);
    }
    if (best === 1) break;
  }
  return best;
}

function scoreEntity(tokenSets, qNorm, entity) {
  const strong = [entity.name, ...(entity.aliases || []).slice(0, 6)];
  let best = scoreVariants(tokenSets, qNorm, strong);
  // weak-aka OFAC: совпадение возможно, но ограничено 0.6 и помечается в карточке
  const weak = (entity.weak_aliases || []).slice(0, 6);
  const bestWeak = weak.length ? scoreVariants(tokenSets, qNorm, weak) : 0;
  entity._weakm = bestWeak > best && bestWeak >= 0.5;
  if (bestWeak > best) best = Math.min(bestWeak, 0.6);
  const idq = qNorm.replace(/\s+/g, "");
  if (idq.length > 4 && (entity.identifiers || []).some((i) => norm(i).replace(/\s+/g, "").includes(idq)))
    best = Math.max(best, 0.95);
  return best;
}

/* ---------- cross-list xref & identifier completeness ---------- */
let XL = null; // key|year -> Set(sources)
function dobYear(e) { const m = (e.dob || "").match(/(\d{4})/); return m ? m[1] : ""; }
function buildXref() {
  XL = new Map();
  for (const e of ALL) {
    const k = e.key + "|" + dobYear(e);
    if (!XL.has(k)) XL.set(k, new Set());
    XL.get(k).add(e.source);
  }
}
function xlists(e) {
  if (!XL) return 1;
  const s = XL.get(e.key + "|" + dobYear(e));
  return s ? s.size : 1;
}
function idFlags(e) {
  const ids = (e.identifiers || []).join(" ").toLowerCase();
  return {
    dob: !!e.dob,
    doc: /passport|document|national id|id no|identification(?!: imo)|cedula|dpi/.test(ids) && !/vessel registration/.test(ids),
    tax: /fiscal|tax|inn|tin|инн/.test(ids),
    imo: /\bimo\s*:?\s*\d{7}\b/.test(ids),
  };
}
function pluralLists(n) {
  if (LANG === "en") return n === 1 ? "list" : "lists";
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "список";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "списка";
  return "списков";
}

/* ---------- screening ---------- */
const qEl = document.getElementById("q");
const metaEl = document.getElementById("searchMeta");
const resEl = document.getElementById("results");
const detEl = document.getElementById("detail");
let results = [];
let selected = -1;
let searchSeq = 0;
let rFilter = "all"; // фильтр выдачи по уровню совпадения: all/hi/md/lo
// hi = только точные: 100% по имени или 99% (точное совпадение по идентификатору, буст 0.99);
// 85–98% (в т.ч. префиксный бонус) — частичные, уходят в «Проверить»
const rLevel = (s) => { const sc = Math.round(s * 100); return sc >= 99 ? "hi" : sc >= 65 ? "md" : "lo"; };

const advEls = {
  dob: document.getElementById("advDob"),
  country: document.getElementById("advCountry"),
  doc: document.getElementById("advDoc"),
  imo: document.getElementById("advImo"),
};
/* --- даты рождения: нормализация форматов источников и ввода --- */
const MONTHS3 = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function parseDobQuery(s) {
  s = (s || "").trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);              // ISO: 1966-03-25
  if (m) return { y: +m[1], mo: +m[2], d: +m[3] };
  m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);            // ДД.ММ.ГГГГ (ru) / MM/DD/YYYY (en)
  if (m) {
    const a = +m[1], b = +m[2];
    const [d, mo] = LANG === "en" ? [b, a] : [a, b];
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return { y: +m[3], mo, d };
  }
  m = s.match(/^(\d{4})$/);                                       // только год: 1966
  if (m) return { y: +m[1], mo: 0, d: 0 };
  return null;
}
function dobCandidates(dob) { // все полные даты, встречающиеся в строке dob записи
  const out = [];
  const s = dob || "";
  for (const m of s.matchAll(/(\d{4})-(\d{2})-(\d{2})/g)) out.push({ y: +m[1], mo: +m[2], d: +m[3] });
  for (const m of s.matchAll(/(\d{1,2})[./](\d{1,2})[./](\d{4})/g)) out.push({ y: +m[3], mo: +m[2], d: +m[1] });
  for (const m of s.matchAll(/(\d{1,2})\s+([A-Za-z]{3,})\w*\.?,?\s+(\d{4})/g)) {
    const mo = MONTHS3[m[2].slice(0, 3).toLowerCase()];
    if (mo) out.push({ y: +m[3], mo, d: +m[1] });
  }
  return out;
}
function readAdv() {
  return {
    dob: parseDobQuery(advEls.dob.value),
    country: advEls.country.value,
    doc: norm(advEls.doc.value).replace(/[^a-z0-9\u0400-\u04FF]/g, ""),
    imo: alnum(advEls.imo.value).slice(0, 10), // IMO судна или бортовой/серийный № самолёта (буквы+цифры)
  };
}
function advCount(a) { return (a.dob ? 1 : 0) + (a.country ? 1 : 0) + (a.doc ? 1 : 0) + (a.imo ? 1 : 0); }
function alnum(x) { return norm(x).replace(/[^a-z0-9\u0400-\u04FF]/g, ""); }

async function search(query) {
  const seq = ++searchSeq;
  rFilter = "all";
  const qNorm0 = norm(query);
  const adv = readAdv();
  const hasAdv = advCount(adv) > 0;
  if (qNorm0.length < 2 && !hasAdv) {
    results = []; selected = -1;
    renderResults(); renderDetail();
    metaEl.textContent = "";
    resEl.innerHTML = `<div class="empty"><div>${t("type_q")}</div></div>`;
    return;
  }
  metaEl.textContent = t("searching");
  let pool;
  try {
    pool = await loadAll((f) => { if (seq === searchSeq) metaEl.textContent = `${t("searching")} ${Math.round(f * 100)}%`; });
    ALL = pool; XL = null; buildXref(); fillAdvCountries(); // фильтры дашборда тоже получают данные
    if (seq === searchSeq) renderDashboard();
  } catch {
    metaEl.textContent = "data load error";
    return;
  }
  if (seq !== searchSeq) return;

  const fSrc = document.getElementById("fSource").value;
  const fTyp = document.getElementById("fType").value;
  if (fSrc) pool = pool.filter((e) => e.source === fSrc);
  if (fTyp) pool = pool.filter((e) => e.type === fTyp);

  // --- уточняющие фильтры (жёсткие) ---
  if (adv.country) pool = pool.filter((e) => (e.countries || []).map(fixCountry).includes(adv.country));
  if (adv.imo) pool = pool.filter((e) => (e.identifiers || []).some((i) => alnum(i).includes(adv.imo)));
  if (adv.doc) pool = pool.filter((e) => (e.identifiers || []).some((i) => alnum(i).includes(adv.doc)));
  if (adv.dob) pool = pool.filter((e) => {
    const c = dobCandidates(e.dob);
    if (c.length) return adv.dob.mo
      ? c.some((x) => x.y === adv.dob.y && x.mo === adv.dob.mo && x.d === adv.dob.d)
      : c.some((x) => x.y === adv.dob.y); // введён только год — сверяем год
    const ys = (e.dob || "").match(/\d{4}/g); // в записи только год — сверяем год
    return !ys || ys.includes(String(adv.dob.y));
  });
  const idMatched = new Set();
  if (adv.imo || adv.doc) pool.forEach((e) => idMatched.add(e));

  // --- поиск только по уточняющим полям (без имени) ---
  if (qNorm0.length < 2) {
    results = pool.slice(0, 100).map((e) => [idMatched.has(e) ? 1 : 0.85, e]);
    results.forEach(([, e]) => { e._idm = idMatched.has(e); });
    selected = results.length ? 0 : -1;
    renderResults(); renderDetail();
    metaEl.textContent = `${results.length}${pool.length > 100 ? "+" : ""} ${t("results_n")}`;
    return;
  }

  const qNorm = norm(query);
  const tokenSets = [tokens(qNorm)];
  const latTokens = tokens(translit(qNorm));
  if (latTokens.join(" ") !== tokenSets[0].join(" ")) tokenSets.push(latTokens);

  const idq = qNorm0.replace(/\s+/g, "");
  const prefilter = (e) => {
    if (idq.length > 4 && (e.identifiers || []).some((i) => norm(i).replace(/\s+/g, "").includes(idq)))
      return true;
    const hay = e.key + " " + (e.aliases || []).slice(0, 6).map(norm).join(" ") + " " +
      (e.weak_aliases || []).slice(0, 4).map(norm).join(" ");
    for (const set of tokenSets)
      for (const qt of set)
        if (hay.includes(qt)) return true;
    for (const set of tokenSets)
      for (const qt of set)
        for (const tok of e.key.split(" "))
          if (tok[0] === qt[0] && Math.abs(tok.length - qt.length) <= 2) return true;
    return false;
  };

  const scored = [];
  for (const e of pool) {
    if (!prefilter(e)) continue;
    let s = scoreEntity(tokenSets, qNorm, e);
    e._idm = idMatched.has(e);
    if (e._idm) s = Math.max(s, 0.99); // точное по идентификатору — наверх
    if (s >= 0.5) scored.push([s, e]);
  }
  scored.sort((a, b) => b[0] - a[0]);
  results = scored.slice(0, 100);
  selected = results.length ? 0 : -1;
  renderResults();
  renderDetail();
  metaEl.textContent = `${results.length} ${t("results_n")}`;
}

function renderResults() {
  const rf = document.getElementById("rFilter");
  if (!results.length) {
    rf.hidden = true;
    resEl.classList.remove("filled");
    if (norm(qEl.value).length >= 2)
      resEl.innerHTML = `<div class="empty"><div>${t("no_results")}</div></div>`;
    return;
  }
  // чипы фильтра по уровню совпадения (как в Реестре)
  const cnt = { hi: 0, md: 0, lo: 0 };
  results.forEach(([s]) => cnt[rLevel(s)]++);
  const chip = (k, n) =>
    `<button type="button" class="rchip${k !== "all" ? " " + k : ""}${rFilter === k ? " on" : ""}" data-f="${k}"${!n ? " disabled" : ""}><b>${n}</b>${t("r_f_" + k)}</button>`;
  rf.hidden = false;
  rf.innerHTML = chip("all", results.length) + chip("hi", cnt.hi) + chip("md", cnt.md) + chip("lo", cnt.lo);
  rf.querySelectorAll(".rchip").forEach((c) =>
    c.addEventListener("click", () => { rFilter = c.dataset.f; renderResults(); }));
  const view = results.map((r, i) => [r, i]).filter(([[s]]) => rFilter === "all" || rLevel(s) === rFilter);
  if (!view.length) {
    resEl.classList.remove("filled");
    resEl.innerHTML = `<div class="empty"><div>${t("no_results")}</div></div>`;
    return;
  }
  resEl.classList.add("filled");
  resEl.innerHTML = view.map(([[s, e], i]) => {
    const sc = Math.round(s * 100);
    const cls = rLevel(s);
    const type = t("t_" + e.type) || e.type;
    const sub = [type, (e.countries || []).join(" · "), e.dob].filter(Boolean).join(" · ");
    const xl = xlists(e);
    const f = idFlags(e);
    const L = LANG === "en" ? ["DOB", "DOC", "TAX"] : ["ДР", "ДОК", "ИНН"];
    const idb = e.type === "vessel"
      ? `<span class="idb"><span class="${f.imo ? "y" : ""}">IMO</span><span class="${f.tax ? "y" : ""}">${L[2]}</span></span>`
      : `<span class="idb"><span class="${f.dob ? "y" : ""}">${L[0]}</span><span class="${f.doc ? "y" : ""}">${L[1]}</span><span class="${f.tax ? "y" : ""}">${L[2]}</span></span>`;
    return `<div class="r-row ${i === selected ? "sel" : ""}" data-i="${i}" role="option" tabindex="-1">
      <span class="badge a-src a-src-${e.source.toLowerCase()}">${e.source}</span>
      <span><div class="nm">${esc(e.name)}</div>
      <div class="sub">${esc(sub)}</div></span>
      <span class="xmeta">${(e.measures || []).includes("non_sdn") ? `<span class="xlists nonsdn">non-SDN</span>` : ""}<span class="xlists${xl >= 3 ? " hot" : ""}"><b>${xl}</b> ${pluralLists(xl)}</span>${idb}</span>
      <span class="score ${cls}">${sc}%</span></div>`;
  }).join("");
  resEl.querySelectorAll(".r-row").forEach((r) =>
    r.addEventListener("click", () => { selected = +r.dataset.i; renderResults(); renderDetail(); }));
}

function extLinks(e) {
  // внешние базы по номеру: IMO для судов, бортовой номер для самолётов
  const ids = (e.identifiers || []).join("\n");
  const out = [];
  if (e.type === "vessel") {
    const m = ids.match(/imo[:\s]*(\d{7})/i);
    if (m) {
      const imo = m[1];
      out.push(["MarineTraffic", `https://www.marinetraffic.com/en/ais/details/ships/imo:${imo}`]);
      out.push(["VesselFinder", `https://www.vesselfinder.com/vessels/details/${imo}`]);
      out.push(["BalticShipping", `https://www.balticshipping.com/vessel/imo/${imo}`]);
    }
  }
  if (e.type === "aircraft") {
    const t = ids.match(/tail number[:\s]*([A-Z0-9][A-Z0-9-]{2,9})/i);
    const nm = (e.name || "").match(/^([A-Z0-9]{1,2}-[A-Z0-9]{2,6})$/);
    const reg = (t ? t[1] : nm ? nm[1] : "").toLowerCase();
    if (reg) {
      out.push(["FlightRadar24", `https://www.flightradar24.com/data/aircraft/${reg}`]);
      out.push(["Planespotters", `https://www.planespotters.net/search?q=${reg}`]);
      out.push(["FlightAware", `https://www.flightaware.com/resources/registration/${reg.toUpperCase()}`]);
    }
  }
  return out;
}
function renderDetail() {
  const searched = norm(qEl.value).length >= 2 || advCount(readAdv()) > 0;
  if ((selected < 0 || !results[selected]) && searched) {
    detEl.innerHTML = `<div class="empty"><div>${t("no_results")}</div></div><div class="warn" style="margin-top:14px">${t("no_results_sub")}</div>`;
    return;
  }
  if (selected < 0 || !results[selected]) {
    detEl.innerHTML = `<div class="empty">${t("select_hint")}</div>`;
    return;
  }
  const [score, e] = results[selected];
  const ext = extLinks(e);
  const ms = (e.measures && e.measures.length ? e.measures : ["blocking"]);
  // все списки, где встречается субъект (та же дедупликация по имени+году, что в чипе «N списков»)
  const srcSet = XL ? XL.get(e.key + "|" + dobYear(e)) : null;
  const srcKeys = srcSet ? [...srcSet] : [e.source];
  srcKeys.sort((a, b) => SOURCES_ORDER.indexOf(a) - SOURCES_ORDER.indexOf(b));
  const tipBtn = (tip) =>
    `<button class="info-i adv-info" type="button" data-tip="${tip}" aria-label="i"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="10.5" x2="12" y2="16.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.2" r="1.3" fill="currentColor"/></svg></button>`;
  detEl.innerHTML = `
    <h3>${esc(e.name)}</h3>
    <div class="d-sub">${e.id} · ${Math.round(score * 100)}%</div>
    <div class="d-sec"><h4>${t("d_measures")}</h4><div class="mchips" style="margin:2px 0 2px">${ms.map((m) =>
      `<span class="mchip ${m === "blocking" ? "block" : "nonsdn"}">${t("m_" + m).replace(/^· /, "")}</span>`).join("")}</div></div>
    <div class="d-sec"><h4>${t("d_type")}</h4><div class="val">${t("t_" + e.type) || e.type}</div></div>
    <div class="d-sec"><h4>${t("d_source")} (${srcKeys.length})</h4><div class="srclist">${srcKeys.map((k) =>
      `<div class="srcrow${k === e.source ? " cur" : ""}"><span class="srcn"><span class="a-src a-src-${k.toLowerCase()}">${k}</span> ${esc(srcShort(k))}</span><span class="srcc"> · ${esc(srcCountry(k))}</span><span class="srcf">${esc(srcFull(k))}</span></div>`).join("")}</div></div>
    ${e.dob ? `<div class="d-sec"><h4>${t("d_dob")}</h4><div class="mono">${esc(e.dob)}</div></div>` : ""}
    ${e.listed_on ? `<div class="d-sec"><h4>${e.listed_on_kind === "os" ? t("d_listed_os") : t("d_listed")}</h4><div class="mono">${esc(fmtDate(e.listed_on))}</div></div>` : ""}
    ${(e.countries || []).length ? `<div class="d-sec"><h4>${t("d_countries")}</h4><div>${e.countries.map((c) => `<span class="tag ct">${esc(c)}</span>`).join("")}</div></div>` : ""}
    ${(e.programs || []).length ? `<div class="d-sec"><h4>${t("d_programs")}</h4><div>${e.programs.map((p) => `<span class="tag">${esc(p)}</span>`).join("")}</div></div>` : ""}
    ${(e.identifiers || []).length ? `<div class="d-sec"><h4>${t("d_ids")}</h4><div class="mono">${e.identifiers.map(escIds).join("<br>")}</div></div>` : ""}
    ${ext.length ? `<div class="d-sec"><h4>${t("d_extcheck")}${tipBtn("d_extcheck_note")}</h4><div class="extlinks">${ext.map(([n, u]) => `<a class="extlink" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}</div></div>` : ""}
    ${(e.aliases || []).length ? `<div class="d-sec"><h4>${t("d_aliases")}</h4><div class="mono">${e.aliases.slice(0, 12).map(esc).join("<br>")}${e.aliases.length > 12 ? `<br><span class="muted">…+${e.aliases.length - 12}</span>` : ""}</div></div>` : ""}
    ${(e.weak_aliases || []).length ? `<div class="d-sec"><h4>${t("d_weak_aliases")}</h4><div class="mono muted">${e.weak_aliases.slice(0, 8).map(esc).join("<br>")}${e.weak_aliases.length > 8 ? `<br>…+${e.weak_aliases.length - 8}` : ""}</div></div>` : ""}
    ${e._weakm ? `<div class="warn">${t("weak_match")}</div>` : ""}
    ${e.remarks ? `<div class="d-sec"><h4>${t("d_remarks")}</h4><div class="val muted">${esc(e.remarks)}</div></div>` : ""}
    ${e._idm ? `<div class="idmatch">${t("id_match")}</div>` : ""}
    <div class="warn">${t({ person: "d_warn_person", entity: "d_warn_entity", vessel: "d_warn_vessel", aircraft: "d_warn_aircraft", crypto: "d_warn_crypto" }[e.type] || "d_warn")}</div>`;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// нормализация написания IMO при показе: источники пишут и «IMO9274800», и «IMO 9906544»
function escIds(s) { return esc(s).replace(/\bIMO\s?(\d{7})\b/gi, "IMO $1"); }
// дата ISO → локальный формат: RU ДД.ММ.ГГГГ, EN MM/DD/YYYY (неполные даты — как есть)
function fmtDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return iso;
  return LANG === "en" ? `${m[2]}/${m[3]}/${m[1]}` : `${m[3]}.${m[2]}.${m[1]}`;
}
// короткие названия списков и страны-инициаторы (RU/EN), полное имя — из stats.json
const SRC_SHORT = {
  US: ["OFAC SDN + non-SDN", "OFAC SDN + non-SDN"],
  UK: ["UK Sanctions List", "UK Sanctions List"],
  EU: ["EU FSF", "EU FSF"],
  EUMARE: ["Суда ЕС, ст. 3s", "EU vessels, Art. 3s"],
  UN: ["Список СБ ООН", "UN SC List"],
  CA: ["GAC Consolidated", "GAC Consolidated"],
  CH: ["SECO", "SECO"],
  AU: ["DFAT", "DFAT"],
  JP: ["MOF", "MOF"],
};
const SRC_COUNTRY = {
  US: ["США", "USA"], UK: ["Великобритания", "United Kingdom"], EU: ["ЕС", "EU"],
  EUMARE: ["ЕС", "EU"], UN: ["ООН", "UN"], CA: ["Канада", "Canada"],
  CH: ["Швейцария", "Switzerland"], AU: ["Австралия", "Australia"], JP: ["Япония", "Japan"],
};
function srcShort(k) { const v = SRC_SHORT[k]; return v ? v[LANG === "en" ? 1 : 0] : k; }
function srcCountry(k) { const v = SRC_COUNTRY[k]; return v ? v[LANG === "en" ? 1 : 0] : ""; }
function srcFull(k) {
  let nm = (STATS.sources[k] || {}).name || k;
  nm = nm.replace(/\s*\([^()]*\)\s*$/, ""); // срезаем «(США)»/«(ЕС, теневой флот)» из stats
  if (LANG === "en") nm = nm.replace("ст. 3s Регл.", "Art. 3s Reg.");
  const c = srcCountry(k);
  return c ? `${nm} (${c})` : nm;
}

let debounce;
function qSyncClear() {
  document.getElementById("qClear").hidden = !qEl.value;
  qEl.closest(".qbox").classList.toggle("has-text", !!qEl.value);
}
qEl.addEventListener("input", () => {
  qSyncClear();
  clearTimeout(debounce); debounce = setTimeout(() => search(qEl.value), 250);
});
document.getElementById("qClear").addEventListener("click", () => {
  qEl.value = ""; document.getElementById("qClear").hidden = true;
  qEl.closest(".qbox").classList.remove("has-text");
  search(""); qEl.focus();
});
qEl.addEventListener("keydown", (ev) => {
  if (ev.key === "ArrowDown" && results.length) { ev.preventDefault(); selected = Math.min(selected + 1, results.length - 1); renderResults(); renderDetail(); }
  if (ev.key === "ArrowUp" && results.length) { ev.preventDefault(); selected = Math.max(selected - 1, 0); renderResults(); renderDetail(); }
});
document.getElementById("fSource").addEventListener("change", () => search(qEl.value));
document.getElementById("fType").addEventListener("change", () => search(qEl.value));

/* --- advanced search UI --- */
const advPanel = document.getElementById("advPanel");
const advToggle = document.getElementById("advToggle");
function refreshAdvN() {
  const n = advCount(readAdv());
  const el = document.getElementById("advN");
  el.hidden = !n; el.textContent = n;
  advToggle.classList.toggle("active", n > 0);
  document.getElementById("advReset").classList.toggle("has-values", n > 0);
}
advToggle.addEventListener("click", () => {
  const open = advPanel.hidden;
  advPanel.hidden = !open;
  advToggle.setAttribute("aria-expanded", open);
  if (open && !advEls.country.options.length) fillAdvCountries();
});
function fillAdvCountries() {
  if (!ALL || !ALL.length) return;
  const cnt = {};
  for (const e of ALL) for (const c0 of e.countries || []) {
    const c = fixCountry(c0);
    cnt[c] = (cnt[c] || 0) + 1;
  }
  const opts = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([c]) => {
    const nm = countryName(c);
    const label = c === "ZZ" ? t("country_unknown") : (nm && nm !== c ? `${nm} (${c})` : c);
    return `<option value="${c}">${esc(label)}</option>`;
  }).join("");
  const cur = advEls.country.value;
  advEls.country.innerHTML = `<option value="">${t("adv_any")}</option>` + opts;
  advEls.country.value = cur;
}
["advDob", "advDoc", "advImo"].forEach((id) =>
  document.getElementById(id).addEventListener("input", () => {
    refreshAdvN();
    clearTimeout(debounce); debounce = setTimeout(() => search(qEl.value), 300);
  }));
advEls.country.addEventListener("change", () => { refreshAdvN(); search(qEl.value); });
document.getElementById("advReset").addEventListener("click", () => {
  advEls.dob.value = ""; advEls.doc.value = ""; advEls.imo.value = ""; advEls.country.value = "";
  advTip.classList.remove("show");
  refreshAdvN(); search(qEl.value); qEl.focus();
});

/* --- тултипы (i) у подписей полей доп. фильтров и заголовка «Типы мер» --- */
/* Умное позиционирование тултипа: выбирает сторону, где больше места;
   если не влезает целиком даже туда — ограничивает высоту (скролл внутри, см. .info-tip overflow-y:auto) */
function smartPlace(tip, r, forceBelow = false) {
  tip.style.maxHeight = "";
  tip.classList.add("show"); // показываем, чтобы измерить
  const h = tip.offsetHeight, w = tip.offsetWidth;
  const below = innerHeight - r.bottom - 16; // свободное место под кнопкой
  const above = r.top - 16;                  // свободное место над кнопкой
  let top = r.bottom + 8;
  if (!forceBelow && h > below && above > below) { // снизу не влезает, сверху места больше — переворачиваем вверх
    top = Math.max(8, r.top - 8 - h);
    if (h > above) tip.style.maxHeight = above + "px";
  } else if (h > below) {
    tip.style.maxHeight = (forceBelow ? Math.max(40, below) : Math.max(120, below)) + "px";
  }
  tip.style.left = Math.max(8, Math.min(r.left - 150, innerWidth - w - 8)) + "px";
  tip.style.top = top + "px";
}
const advTip = document.getElementById("advTip");
{
  let advHideTimer = null;
  const placeTip = (btn) => {
    advTip.textContent = t(btn.dataset.tip);
    smartPlace(advTip, btn.getBoundingClientRect(), btn.dataset.place === "below");
  };
  const showTip = (btn) => { clearTimeout(advHideTimer); placeTip(btn); advTip.classList.add("show"); };
  const hideTip = () => { advHideTimer = setTimeout(() => advTip.classList.remove("show"), 160); };
  // делегирование — работает и для динамически отрисованных кнопок (напр., панель «Реестр»)
  const infoOf = (e) => (e.target && e.target.closest ? e.target.closest(".adv-info") : null);
  document.addEventListener("mouseover", (e) => { const b = infoOf(e); if (b) showTip(b); });
  document.addEventListener("mouseout", (e) => { const b = infoOf(e); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) hideTip(); });
  document.addEventListener("click", (e) => { const b = infoOf(e); if (b) { e.preventDefault(); showTip(b); } });
  advTip.addEventListener("mouseenter", () => clearTimeout(advHideTimer));
  advTip.addEventListener("mouseleave", hideTip);
  document.addEventListener("click", (e) => { if (!infoOf(e)) advTip.classList.remove("show"); });
}

/* ---------- analytics ---------- */
const A = { mode: "objects", type: "", source: "", measure: "", country: "", date: "", from: "", to: "", min: 1, exclude: "", sortBy: "objects", sortDir: "desc", detailSort: "name", detailDir: "asc", matrixPct: false, combo: "", pair: null, page: 1 };
const A_PAGE_SIZE = 50;
let A_GROUPS = null, A_VIEW = null, A_SELECTS_READY = false;
const a$ = (id) => document.getElementById(id);
const aSrcSort = (a, b) => SOURCES_ORDER.indexOf(a) - SOURCES_ORDER.indexOf(b);
const aMeasures = (e) => e.measures && e.measures.length ? e.measures : ["blocking"];
const aWeight = (g) => A.mode === "objects" ? 1 : g.matches.length;
const aComboKey = (sources) => sources.join("|");

function aFillSelects() {
  const vals = { type: A.type, source: A.source, measure: A.measure, country: A.country, date: A.date, min: String(A.min), exclude: A.exclude, sortBy: A.sortBy };
  a$("aType").innerHTML = `<option value="">${t("all_types")}</option>` + ["person", "entity", "vessel", "aircraft", "crypto"].map((x) => `<option value="${x}">${t("t_" + x)}</option>`).join("");
  a$("aSource").innerHTML = `<option value="">${t("all_sources")}</option>` + SOURCES_ORDER.map((x) => `<option value="${x}">${x}</option>`).join("");
  a$("aMeasure").innerHTML = `<option value="">${t("a_any")}</option>` + ["blocking", "secondary", "non_sdn", "port_ban", "ssi", "ns_plc", "cmic", "capta", "ns_mbs"].map((x) => `<option value="${x}">${t("m_" + x)}</option>`).join("");
  a$("aDate").innerHTML = [["", "a_date_all"], ["today", "a_today"], ["yesterday", "a_yesterday"], ["7", "a_days_7"], ["30", "a_days_30"], ["90", "a_days_90"], ["custom", "a_custom"]].map(([v, k]) => `<option value="${v}">${t(k)}</option>`).join("");
  a$("aMin").innerHTML = [1, 2, 3, 4, 5].map((x) => `<option value="${x}">${x === 1 ? t("a_all_list_counts") : `${x}+`}</option>`).join("");
  a$("aExclude").innerHTML = `<option value="">${t("a_no_exclude")}</option>` + SOURCES_ORDER.map((x) => `<option value="${x}">${x}</option>`).join("");
  a$("aSortBy").innerHTML = `<option value="objects">${t("a_sort_objects")}</option><option value="lists">${t("a_sort_lists")}</option>`;
  const countries = new Set();
  for (const e of ALL || []) for (const c0 of (e.countries && e.countries.length ? e.countries : ["ZZ"])) countries.add(fixCountry(c0));
  const cs = [...countries].sort((a, b) => (a === "ZZ" ? t("country_unknown") : countryName(a)).localeCompare(b === "ZZ" ? t("country_unknown") : countryName(b), LANG));
  a$("aCountry").innerHTML = `<option value="">${t("adv_any")}</option>` + cs.map((c) => `<option value="${c}">${esc(c === "ZZ" ? t("country_unknown") : `${countryName(c)} (${c})`)}</option>`).join("");
  for (const [k, v] of Object.entries(vals)) { const el = a$("a" + k[0].toUpperCase() + k.slice(1)); if (el) el.value = v; }
  a$("aDateFrom").value = A.from; a$("aDateTo").value = A.to;
  a$("aCustomDates").hidden = A.date !== "custom";
  A_SELECTS_READY = true;
}

function aBuildGroups() {
  const map = new Map();
  for (const e of ALL || []) {
    const key = dedupKey(e);
    if (!map.has(key)) map.set(key, { key, records: [] });
    map.get(key).records.push(e);
  }
  A_GROUPS = [...map.values()].map((g) => {
    g.records.sort((a, b) => aSrcSort(a.source, b.source));
    g.primary = g.records[0];
    g.sources = [...new Set(g.records.map((e) => e.source))].sort(aSrcSort);
    return g;
  });
}

function aLocalISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function aDateRange() {
  if (!A.date) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let from = "", to = aLocalISO(today);
  if (A.date === "today") from = to;
  else if (A.date === "yesterday") { const d = new Date(today); d.setDate(d.getDate() - 1); from = to = aLocalISO(d); }
  else if (["7", "30", "90"].includes(A.date)) { const d = new Date(today); d.setDate(d.getDate() - (+A.date - 1)); from = aLocalISO(d); }
  else if (A.date === "custom") { from = A.from; to = A.to; }
  return { from, to };
}
function aRecordMatches(e, range) {
  if (A.type && e.type !== A.type) return false;
  if (A.source && e.source !== A.source) return false;
  if (A.measure && !aMeasures(e).includes(A.measure)) return false;
  if (A.country) {
    const cs = (e.countries && e.countries.length ? e.countries : ["ZZ"]).map(fixCountry);
    if (!cs.includes(A.country)) return false;
  }
  if (range && (range.from || range.to)) {
    const d = (e.listed_on || "").slice(0, 10);
    if (!d || (range.from && d < range.from) || (range.to && d > range.to)) return false;
  }
  return true;
}

function aCompute() {
  if (!A_GROUPS) aBuildGroups();
  const range = aDateRange(), base = [];
  for (const g of A_GROUPS) {
    if (A.exclude && g.records.some((e) => e.source === A.exclude)) continue;
    const matches = g.records.filter((e) => aRecordMatches(e, range));
    if (!matches.length || g.sources.length < A.min) continue;
    base.push({ ...g, matches });
  }
  const groups = base.filter((g) => {
    if (A.combo && aComboKey(g.sources) !== A.combo) return false;
    if (A.pair && !A.pair.every((s) => g.sources.includes(s))) return false;
    return true;
  });
  const combos = new Map();
  let total = 0, plus2 = 0, plus5 = 0;
  for (const g of groups) {
    const w = aWeight(g), key = aComboKey(g.sources);
    total += w; if (g.sources.length >= 2) plus2 += w; if (g.sources.length >= 5) plus5 += w;
    if (!combos.has(key)) combos.set(key, { key, sources: g.sources, count: 0, groups: [] });
    const c = combos.get(key); c.count += w; c.groups.push(g);
  }
  const comboRows = [...combos.values()].sort((a, b) => {
    const primary = A.sortBy === "lists" ? a.sources.length - b.sources.length : a.count - b.count;
    const dir = A.sortDir === "asc" ? 1 : -1;
    return primary * dir || b.count - a.count || a.key.localeCompare(b.key);
  });
  const sources = SOURCES_ORDER.filter((s) => base.some((g) => g.sources.includes(s)));
  const matrix = new Map();
  for (const a of sources) for (const b of sources) matrix.set(a + "|" + b, 0);
  for (const g of groups) {
    const w = aWeight(g);
    for (let i = 0; i < sources.length; i++) for (let j = i + 1; j < sources.length; j++) {
      const a = sources[i], b = sources[j];
      if (g.sources.includes(a) && g.sources.includes(b)) { matrix.set(a + "|" + b, matrix.get(a + "|" + b) + w); matrix.set(b + "|" + a, matrix.get(b + "|" + a) + w); }
    }
  }
  let rows = [];
  for (const g of groups) {
    if (A.mode === "records") for (const e of g.matches) rows.push({ g, e, name: e.name, type: e.type, date: e.listed_on || "", record: e });
    else {
      const dates = g.matches.map((e) => e.listed_on).filter(Boolean).sort();
      rows.push({ g, e: g.primary, name: g.primary.name, type: g.primary.type, date: dates[0] || "", record: g.primary });
    }
  }
  const detailDir = A.detailDir === "asc" ? 1 : -1;
  rows.sort((a, b) => {
    if (A.detailSort === "date") {
      if (!a.date || !b.date) return a.date ? -1 : b.date ? 1 : a.name.localeCompare(b.name, LANG);
      return a.date.localeCompare(b.date) * detailDir || a.name.localeCompare(b.name, LANG);
    }
    const value = (r) => A.detailSort === "type" ? t("t_" + r.type)
      : A.detailSort === "identifier" ? aIdentifier(r.e)
      : A.detailSort === "sources" ? r.g.sources.join(" ")
      : A.detailSort === "measure" ? aMeasureText(r.e) : r.name;
    return value(a).localeCompare(value(b), LANG, { numeric: true }) * detailDir || a.name.localeCompare(b.name, LANG);
  });
  return { base, groups, combos: comboRows, sources, matrix, rows, total, plus2, plus5 };
}

function aBadges(sources) { return sources.map((s) => `<span class="a-src a-src-${s.toLowerCase()}">${s}</span>`).join(""); }
function aMeasureText(e) { return aMeasures(e).map((m) => t("m_" + m)).join("; "); }
function aIdentifier(e) {
  const imo = aImo(e); if (imo) return "IMO " + imo;
  if (e.dob) return e.dob;
  const id = (e.identifiers || []).find((x) => /tax|fiscal|registration|passport|national id|инн|огрн/i.test(x));
  return id || "—";
}
function aRenderChips() {
  const box = a$("aChips"), items = [];
  const add = (key, label, value) => items.push({ key, label, value: String(value) });
  if (A.type) add("type", t("f_type"), t("t_" + A.type));
  if (A.source) add("source", t("f_source"), A.source);
  if (A.measure) add("measure", t("f_measure"), t("m_" + A.measure));
  if (A.country) add("country", t("f_country"), A.country === "ZZ" ? t("country_unknown") : `${countryName(A.country)} (${A.country})`);
  if (A.date) {
    let value = a$("aDate").selectedOptions[0]?.textContent || t("a_custom");
    if (A.date === "custom" && (A.from || A.to)) {
      const parts = [];
      if (A.from) parts.push(`${t("a_from")} ${A.from.split("-").reverse().join(".")}`);
      if (A.to) parts.push(`${t("a_to")} ${A.to.split("-").reverse().join(".")}`);
      value += ": " + parts.join(" · ");
    }
    add("date", t("a_date"), value);
  }
  if (A.min !== 1) add("min", t("a_min_lists"), `${A.min}+`);
  if (A.exclude) add("exclude", t("a_exclude"), A.exclude);
  if (A.combo) add("combo", t("a_selected_combo"), A.combo.split("|").join(" + "));
  if (A.pair) add("pair", t("a_selected_pair"), A.pair.join(" + "));
  box.innerHTML = items.map((x) => `<span class="chip"><span class="k">${esc(x.label)}</span>${esc(x.value)}<button type="button" data-f="${x.key}" aria-label="${esc(t("a_remove_filter"))}: ${esc(x.label)}">×</button></span>`).join("") +
    (items.length ? `<button class="reset" type="button">${t("reset_all")}</button>` : "");
  box.querySelectorAll(".chip button").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.f;
    if (key === "combo" || key === "pair") aResetSelection();
    else if (key === "date") {
      A.date = ""; A.from = ""; A.to = "";
      a$("aDate").value = ""; a$("aDateFrom").value = ""; a$("aDateTo").value = "";
      a$("aCustomDates").hidden = true; aResetSelection();
    } else if (key === "min") { A.min = 1; a$("aMin").value = "1"; aResetSelection(); }
    else {
      A[key] = "";
      const id = "a" + key[0].toUpperCase() + key.slice(1);
      if (a$(id)) a$(id).value = "";
      aResetSelection();
    }
    renderAnalytics();
  }));
  box.querySelector(".reset")?.addEventListener("click", aResetAll);
}

function aRenderStats(v) {
  const cards = [
    [v.total, t(A.mode === "objects" ? "a_total_objects" : "a_total_records"), ""],
    [v.plus2, t("a_2plus"), v.total ? (v.plus2 / v.total * 100).toFixed(1).replace(".", LANG === "ru" ? "," : ".") + "%" : "0%"],
    [v.plus5, t("a_5plus"), ""],
    [v.combos.length, t("a_combos_n"), `${v.sources.length} ${t("a_sources_n")}`],
  ];
  a$("aStats").innerHTML = cards.map(([n, l, d]) => `<div class="a-stat"><div class="n">${fmt.format(n)}</div><div class="l">${l}</div>${d ? `<div class="d">${d}</div>` : ""}</div>`).join("");
}
function aRenderCombos(v) {
  const arrow = A.sortDir === "desc" ? "↓" : "↑";
  a$("aSortBy").value = A.sortBy;
  a$("aSortDir").innerHTML = `${t(A.mode === "objects" ? "a_sort_objects" : "a_records")} ${A.sortBy === "objects" ? `<b>${arrow}</b>` : ""}`;
  a$("aSourceDir").innerHTML = `${t("a_sources")} ${A.sortBy === "lists" ? `<b>${arrow}</b>` : ""}`;
  const max = Math.max(1, ...v.combos.map((c) => c.count));
  const rows = v.combos.map((c) => `<button type="button" class="a-combo${A.combo === c.key ? " on" : ""}" data-key="${esc(c.key)}"><span class="a-combo-src">${aBadges(c.sources)}</span><span class="a-count">${fmt.format(c.count)}</span><span class="a-share"><span class="a-track"><i style="width:${Math.max(1, c.count / max * 100)}%"></i></span><span>${(v.total ? c.count / v.total * 100 : 0).toFixed(1).replace(".", LANG === "ru" ? "," : ".")}%</span></span></button>`).join("");
  const total = `<div class="a-combo-total"><span>${t("a_total")}</span><span class="a-count">${fmt.format(v.total)}</span><span class="a-share"><span class="a-track"><i style="width:100%"></i></span><span>${v.total ? "100" : "0"}%</span></span></div>`;
  a$("aCombos").innerHTML = v.combos.length ? rows + total : `<div class="empty">${t("a_no_data")}</div>`;
  a$("aCombos").querySelectorAll(".a-combo").forEach((b) => b.addEventListener("click", () => { A.combo = A.combo === b.dataset.key ? "" : b.dataset.key; A.pair = null; A.page = 1; renderAnalytics(); }));
}
function aRenderMatrix(v) {
  a$("aMatrixMode").textContent = t(A.matrixPct ? "a_counts" : "a_percent");
  if (!v.sources.length) { a$("aMatrix").innerHTML = `<div class="empty">${t("a_no_data")}</div>`; return; }
  const vals = [...v.matrix.values()], max = Math.max(1, ...vals);
  let html = `<div class="a-matrix-grid" style="--a-n:${v.sources.length}"><span></span>${v.sources.map((s) => `<span class="a-mh">${s}</span>`).join("")}`;
  for (const a of v.sources) {
    html += `<span class="a-mh a-mr">${a}</span>`;
    for (const b of v.sources) {
      if (a === b) { html += `<span class="a-cell diag">—</span>`; continue; }
      const n = v.matrix.get(a + "|" + b) || 0, ratio = n / max, pct = 8 + Math.sqrt(ratio) * 72;
      const selected = A.pair && A.pair.includes(a) && A.pair.includes(b);
      html += `<button type="button" class="a-cell${ratio > .55 ? " hot" : ""}${selected ? " on" : ""}" data-a="${a}" data-b="${b}" style="background:color-mix(in srgb,var(--accent) ${pct}%,var(--panel))" title="${a} + ${b}: ${fmt.format(n)}">${A.matrixPct ? (v.total ? n / v.total * 100 : 0).toFixed(1) + "%" : fmt.format(n)}</button>`;
    }
  }
  a$("aMatrix").innerHTML = html + "</div>";
  a$("aMatrix").querySelectorAll("button.a-cell").forEach((b) => b.addEventListener("click", () => { const pair = [b.dataset.a, b.dataset.b].sort(aSrcSort); A.pair = A.pair && A.pair.join("|") === pair.join("|") ? null : pair; A.combo = ""; A.page = 1; renderAnalytics(); }));
}
function aRenderDetails(v) {
  const pages = Math.max(1, Math.ceil(v.rows.length / A_PAGE_SIZE)); A.page = Math.min(A.page, pages);
  const start = (A.page - 1) * A_PAGE_SIZE, pageRows = v.rows.slice(start, start + A_PAGE_SIZE);
  a$("aDetailTitle").textContent = A.combo ? t("a_selected_combo") : A.pair ? t("a_selected_pair") : t(A.mode === "objects" ? "a_all_objects" : "a_all_records");
  a$("aDetailMeta").textContent = `${t("a_shown")} ${v.rows.length ? start + 1 : 0}–${Math.min(start + A_PAGE_SIZE, v.rows.length)} ${t("a_of")} ${fmt.format(v.rows.length)}`;
  a$("aClearSelection").hidden = !A.combo && !A.pair;
  const columns = [["name", "a_object"], ["type", "f_type"], ["identifier", "a_identifier"], ["sources", "a_sources"], ["measure", "f_measure"], ["date", "a_date"]];
  const head = columns.map(([key, label]) => {
    const on = A.detailSort === key, arrow = on ? (A.detailDir === "asc" ? "↑" : "↓") : "";
    return `<th${on ? ` aria-sort="${A.detailDir === "asc" ? "ascending" : "descending"}"` : ""}><button type="button" class="a-th-sort${on ? " on" : ""}" data-sort="${key}">${esc(t(label))}<span>${arrow}</span></button></th>`;
  }).join("") + `<th>${esc(t("nav_screen"))}</th>`;
  a$("aTable").innerHTML = `<thead><tr>${head}</tr></thead><tbody>${pageRows.length ? pageRows.map((r) => `<tr><td class="a-name">${esc(r.name)}</td><td>${t("t_" + r.type)}</td><td class="a-id" title="${esc(aIdentifier(r.e))}">${esc(aIdentifier(r.e))}</td><td><span class="a-row-src">${aBadges(r.g.sources)}</span></td><td class="a-measure" title="${esc(aMeasureText(r.e))}"><span class="a-row-measures">${bMeasureBadges(aMeasures(r.e))}</span></td><td class="a-date">${r.date ? r.date.split("-").reverse().join(".") : "—"}</td><td><button class="a-open" type="button" data-id="${esc(r.record.id)}">${t("a_open")} →</button></td></tr>`).join("") : `<tr><td colspan="7" class="empty">${t("a_no_data")}</td></tr>`}</tbody>`;
  bInitColResize(a$("aTable"));
  a$("aTable").querySelectorAll(".a-th-sort").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.sort;
    A.detailDir = A.detailSort === key ? (A.detailDir === "asc" ? "desc" : "asc") : (key === "date" ? "desc" : "asc");
    A.detailSort = key; A.page = 1; renderAnalytics();
  }));
  a$("aTable").querySelectorAll(".a-open").forEach((b) => b.addEventListener("click", () => aOpenScreening(b.dataset.id)));
  a$("aPager").innerHTML = pages > 1 ? `<button class="btn" id="aPrev" ${A.page === 1 ? "disabled" : ""}>← ${t("a_prev")}</button><span>${A.page} / ${pages}</span><button class="btn" id="aNext" ${A.page === pages ? "disabled" : ""}>${t("a_next")} →</button>` : "";
  if (pages > 1) { a$("aPrev").addEventListener("click", () => { A.page--; renderAnalytics(); }); a$("aNext").addEventListener("click", () => { A.page++; renderAnalytics(); }); }
}

function renderAnalytics() {
  if (!A_SELECTS_READY) aFillSelects();
  if (!ALL) { a$("aStatus").textContent = t("a_loading"); return; }
  const v = A_VIEW = aCompute();
  a$("aStatus").textContent = `${t("a_ready")} · ${fmt.format(ALL.length)} ${t("a_records").toLowerCase()}`;
  a$("aMode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.mode === A.mode));
  aRenderChips(); aRenderStats(v); aRenderCombos(v); aRenderMatrix(v); aRenderDetails(v);
}
function aResetSelection() { A.combo = ""; A.pair = null; A.page = 1; }
function aResetAll() {
  Object.assign(A, { type: "", source: "", measure: "", country: "", date: "", from: "", to: "", min: 1, exclude: "", combo: "", pair: null, page: 1 });
  aFillSelects(); renderAnalytics();
}
function aOpenScreening(id) {
  const e = (ALL || []).find((x) => x.id === id); if (!e) return;
  searchSeq++; qEl.value = e.name; results = [[1, e]]; selected = 0; rFilter = "all"; qSyncClear();
  document.getElementById("fSource").value = ""; document.getElementById("fType").value = "";
  advEls.dob.value = ""; advEls.doc.value = ""; advEls.imo.value = ""; advEls.country.value = ""; refreshAdvN();
  location.hash = "#/screening"; renderResults(); renderDetail(); metaEl.textContent = `1 ${t("results_n")}`;
}
function aExportXlsx() {
  if (!A_VIEW || !window.XLSX) return;
  const v = A_VIEW, objectMode = A.mode === "objects";
  const rows = [[t("a_object"), t("f_type"), t("a_identifier"), t("a_sources"), t("f_country"), t("f_measure"), t("a_date"), ...(!objectMode ? [t("f_source"), "ID"] : ["ID"])]];
  for (const r of v.rows) rows.push([r.name, t("t_" + r.type), aIdentifier(r.e), r.g.sources.join(", "), (r.e.countries || []).map(countryName).join(", "), aMeasureText(r.e), r.date, ...(!objectMode ? [r.record.source, r.record.id] : [r.record.id])]);
  const combos = [[t("a_sources"), t(objectMode ? "a_objects" : "a_records"), t("a_share")]];
  for (const c of v.combos) combos.push([c.sources.join(" + "), c.count, v.total ? c.count / v.total : 0]);
  const pairs = [[t("a_sources") + " 1", t("a_sources") + " 2", t(objectMode ? "a_objects" : "a_records"), t("a_share")]];
  for (let i = 0; i < v.sources.length; i++) for (let j = i + 1; j < v.sources.length; j++) { const a = v.sources[i], b = v.sources[j], n = v.matrix.get(a + "|" + b) || 0; pairs.push([a, b, n, v.total ? n / v.total : 0]); }
  const wb = XLSX.utils.book_new();
  const sh1 = XLSX.utils.aoa_to_sheet(rows), sh2 = XLSX.utils.aoa_to_sheet(combos), sh3 = XLSX.utils.aoa_to_sheet(pairs);
  sh1["!cols"] = [{ wch: 38 }, { wch: 16 }, { wch: 30 }, { wch: 28 }, { wch: 24 }, { wch: 42 }, { wch: 14 }, { wch: 14 }, { wch: 24 }];
  sh2["!cols"] = [{ wch: 42 }, { wch: 16 }, { wch: 14 }]; sh3["!cols"] = [{ wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 14 }];
  for (let r = 1; r < combos.length; r++) sh2["C" + (r + 1)].z = "0.0%";
  for (let r = 1; r < pairs.length; r++) sh3["D" + (r + 1)].z = "0.0%";
  XLSX.utils.book_append_sheet(wb, sh1, t(objectMode ? "a_sheet_objects" : "a_sheet_records"));
  XLSX.utils.book_append_sheet(wb, sh2, t("a_sheet_combos")); XLSX.utils.book_append_sheet(wb, sh3, t("a_sheet_pairs"));
  XLSX.writeFile(wb, `sanctionswatch-analytics-${aLocalISO(new Date())}.xlsx`);
}

[["aType", "type"], ["aSource", "source"], ["aMeasure", "measure"], ["aCountry", "country"], ["aExclude", "exclude"]].forEach(([id, key]) => a$(id).addEventListener("change", (e) => { A[key] = e.target.value; aResetSelection(); renderAnalytics(); }));
a$("aMin").addEventListener("change", (e) => { A.min = +e.target.value; aResetSelection(); renderAnalytics(); });
a$("aDate").addEventListener("change", (e) => { A.date = e.target.value; a$("aCustomDates").hidden = A.date !== "custom"; aResetSelection(); renderAnalytics(); });
[["aDateFrom", "from"], ["aDateTo", "to"]].forEach(([id, key]) => a$(id).addEventListener("change", (e) => { A[key] = e.target.value; aResetSelection(); renderAnalytics(); }));
a$("aSortBy").addEventListener("change", (e) => { A.sortBy = e.target.value; renderAnalytics(); });
a$("aSortDir").addEventListener("click", () => { if (A.sortBy === "objects") A.sortDir = A.sortDir === "desc" ? "asc" : "desc"; else A.sortBy = "objects"; renderAnalytics(); });
a$("aSourceDir").addEventListener("click", () => { if (A.sortBy === "lists") A.sortDir = A.sortDir === "desc" ? "asc" : "desc"; else A.sortBy = "lists"; renderAnalytics(); });
a$("aMatrixMode").addEventListener("click", () => { A.matrixPct = !A.matrixPct; renderAnalytics(); });
a$("aClearSelection").addEventListener("click", () => { aResetSelection(); renderAnalytics(); });
a$("aExport").addEventListener("click", aExportXlsx);
a$("aMode").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { A.mode = b.dataset.mode; A.page = 1; renderAnalytics(); }));

/* ---------- changelog ---------- */
let changelogLoaded = false;
let CHANGELOG = [];
const LOG = {
  period: "7", source: "", action: "", query: "", group: "date",
  page: 1, perPage: 5, previewKey: "", previewAction: "added",
  drawerKey: "", drawerAction: "added", drawerSource: "", drawerQuery: "", drawerPage: 1, drawerPerPage: 15,
};
const logEls = {};
["Search", "Source", "Period", "Action", "Group", "GroupNote", "Reset", "ResultCount", "Stats", "ActivityTitle", "Activity", "Preview", "Pager", "Csv", "Drawer", "DrawerTitle", "DrawerSub", "DrawerClose", "DrawerSearch", "DrawerSource", "DrawerAction", "DrawerCount", "DrawerCsv", "DrawerList", "DrawerPager"].forEach((id) => { logEls[id[0].toLowerCase() + id.slice(1)] = document.getElementById("log" + id); });
logEls.box = document.getElementById("changelog");

const logFmt = () => new Intl.NumberFormat(LANG === "ru" ? "ru-RU" : "en-GB");
function logPlural(n, one, few, many) {
  if (LANG === "en") return n === 1 ? one : many;
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
const logRecordWord = (n) => logPlural(n, LANG === "en" ? "entry" : "запись", LANG === "en" ? "entries" : "записи", LANG === "en" ? "entries" : "записей");
const logUpdateWord = (n) => logPlural(n, LANG === "en" ? "update" : "обновление", LANG === "en" ? "updates" : "обновления", LANG === "en" ? "updates" : "обновлений");
const logSourceWord = (n) => logPlural(n, LANG === "en" ? "source" : "источник", LANG === "en" ? "sources" : "источника", LANG === "en" ? "sources" : "источников");
function logDateParts(ts) {
  const d = new Date(ts), locale = LANG === "ru" ? "ru-RU" : "en-GB";
  return {
    date: d.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" }),
    time: d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
  };
}
function logEntryRecords(en) {
  const out = [];
  for (const [source, change] of Object.entries(en.changes || {})) {
    for (const r of change.added || []) out.push({ ts: en.ts, source, action: "added", id: r.id || "", name: r.name || "" });
    for (const r of change.removed || []) out.push({ ts: en.ts, source, action: "removed", id: r.id || "", name: r.name || "" });
  }
  return out;
}
function logSourceChip(source) {
  return `<span class="log-src log-src-${source.toLowerCase()}">${esc(source)}</span>`;
}
function logRows() {
  if (!CHANGELOG.length) return [];
  const latest = Math.max(...CHANGELOG.map((en) => Date.parse(en.ts)).filter(Number.isFinite));
  const from = LOG.period === "all" ? -Infinity : latest - Number(LOG.period) * 86400000;
  const query = LOG.query.trim().toLowerCase();
  const dateRows = [];
  for (const en of CHANGELOG) {
    const stamp = Date.parse(en.ts);
    if (!Number.isFinite(stamp) || stamp < from || stamp > latest + 1000) continue;
    const records = logEntryRecords(en).filter((r) =>
      (!LOG.source || r.source === LOG.source) &&
      (!LOG.action || r.action === LOG.action) &&
      (!query || `${r.name} ${r.id}`.toLowerCase().includes(query)));
    if (!records.length) {
      if (en.initial && !LOG.source && !LOG.action && !query) dateRows.push({ key: `date:${en.ts}`, ts: en.ts, timestamps: [en.ts], records: [], sources: [], added: 0, removed: 0, updates: 1, initial: true });
      continue;
    }
    const sources = [...new Set(records.map((r) => r.source))].sort((a, b) => SOURCES_ORDER.indexOf(a) - SOURCES_ORDER.indexOf(b));
    dateRows.push({
      key: `date:${en.ts}`, ts: en.ts, timestamps: [en.ts], records, sources,
      added: records.filter((r) => r.action === "added").length,
      removed: records.filter((r) => r.action === "removed").length,
      updates: 1, initial: false,
    });
  }
  dateRows.sort((a, b) => Date.parse(b.ts) - Date.parse(a.ts));
  if (LOG.group === "date") return dateRows;
  const groups = new Map();
  for (const row of dateRows) {
    for (const source of row.sources) {
      if (!groups.has(source)) groups.set(source, { key: `source:${source}`, ts: row.ts, records: [], sources: [source], added: 0, removed: 0, updates: 0, initial: false, _stamps: new Set() });
      const g = groups.get(source), records = row.records.filter((r) => r.source === source);
      g.records.push(...records); g._stamps.add(row.ts);
      if (Date.parse(row.ts) > Date.parse(g.ts)) g.ts = row.ts;
    }
  }
  return [...groups.values()].map((g) => ({
    ...g, timestamps: [...g._stamps], updates: g._stamps.size,
    added: g.records.filter((r) => r.action === "added").length,
    removed: g.records.filter((r) => r.action === "removed").length,
  })).sort((a, b) => b.records.length - a.records.length || a.sources[0].localeCompare(b.sources[0]));
}
function logStats(rows) {
  const records = rows.flatMap((r) => r.records);
  const stamps = new Set(rows.filter((r) => !r.initial).flatMap((r) => r.timestamps || []));
  const sources = new Set(records.map((r) => r.source));
  const added = records.filter((r) => r.action === "added").length;
  const removed = records.length - added;
  const periodKey = LOG.period === "all" ? "all" : LOG.period;
  logEls.stats.innerHTML = `
    <div class="log-stat"><div class="n">${logFmt().format(stamps.size)}</div><div class="l">${t(`log_updates_${periodKey}`)}</div></div>
    <div class="log-stat add"><div class="n">${added ? "+" : ""}${logFmt().format(added)}</div><div class="l">${t("log_added_records")}</div></div>
    <div class="log-stat rem"><div class="n">${removed ? "−" : ""}${logFmt().format(removed)}</div><div class="l">${t("log_removed_records")}</div></div>
    <div class="log-stat"><div class="n">${logFmt().format(sources.size)}</div><div class="l">${t("log_active_sources")}</div></div>`;
}
function logRowHtml(row) {
  const d = logDateParts(row.ts), selected = row.key === LOG.previewKey;
  if (row.initial) return `<div class="log-row ${selected ? "selected" : ""}" data-key="${esc(row.key)}" tabindex="0"><div class="log-date"><b>${esc(d.date)}</b><span>${esc(d.time)}</span></div><div class="log-sources muted">${t("initial_load")}</div><div></div><div></div><span class="muted">—</span></div>`;
  const total = row.records.length;
  const sub = LOG.group === "source" ? `${row.updates} ${logUpdateWord(row.updates)}` : `${row.sources.length} ${logSourceWord(row.sources.length)}`;
  return `<div class="log-row ${selected ? "selected" : ""}" data-key="${esc(row.key)}" tabindex="0" role="button">
    <div class="log-date"><b>${esc(d.date)}</b><span>${esc(d.time)}</span></div>
    <div class="log-sources">${row.sources.map(logSourceChip).join("")}</div>
    <div class="log-num add">+${logFmt().format(row.added)}<small>${esc(sub)}</small></div>
    <div class="log-num ${row.removed ? "rem" : "zero"}">${row.removed ? "−" : ""}${logFmt().format(row.removed)}<small>${row.removed ? esc(sub) : t("log_without_removals")}</small></div>
    <button type="button" class="log-detail" data-key="${esc(row.key)}">${logFmt().format(total)} ${logRecordWord(total)} <span>›</span></button>
  </div>`;
}
function logMain(rows) {
  const pages = Math.max(1, Math.ceil(rows.length / LOG.perPage));
  LOG.page = Math.min(Math.max(1, LOG.page), pages);
  const start = (LOG.page - 1) * LOG.perPage, visible = rows.slice(start, start + LOG.perPage);
  logEls.box.innerHTML = visible.length ? visible.map(logRowHtml).join("") : `<div class="log-empty">${t("log_no_data")}</div>`;
  logEls.resultCount.textContent = `${logFmt().format(rows.length)} ${LOG.group === "source" ? logSourceWord(rows.length) : logUpdateWord(rows.length)}`;
  if (!rows.length) { logEls.pager.innerHTML = ""; return; }
  const nums = Array.from({ length: pages }, (_, i) => i + 1).map((p) => `<button type="button" data-page="${p}" class="${p === LOG.page ? "on" : ""}">${p}</button>`).join("");
  logEls.pager.innerHTML = `<span>${t("log_showing")} ${start + 1}–${Math.min(start + LOG.perPage, rows.length)} ${t("log_of")} ${rows.length}</span><div><button type="button" data-page="${LOG.page - 1}" ${LOG.page === 1 ? "disabled" : ""}>‹</button>${nums}<button type="button" data-page="${LOG.page + 1}" ${LOG.page === pages ? "disabled" : ""}>›</button></div>`;
}
function logActivity(rows) {
  const bySource = new Map();
  for (const r of rows.flatMap((row) => row.records)) {
    if (!bySource.has(r.source)) bySource.set(r.source, { added: 0, removed: 0 });
    bySource.get(r.source)[r.action]++;
  }
  const items = [...bySource.entries()].map(([source, v]) => ({ source, ...v, total: v.added + v.removed })).sort((a, b) => b.total - a.total);
  const max = Math.max(0, ...items.map((x) => x.total));
  logEls.activityTitle.textContent = t(`log_activity_${LOG.period === "all" ? "all" : LOG.period}`);
  logEls.activity.innerHTML = items.length ? `<div class="log-bars">${items.map((x) => `<div class="log-bar" title="${x.source}: +${x.added} / −${x.removed}"><b>${esc(x.source)}</b><div class="log-track"><i class="add" style="width:${max ? x.added / max * 100 : 0}%"></i><i class="rem" style="width:${max ? x.removed / max * 100 : 0}%"></i></div><span>${logFmt().format(x.total)}</span></div>`).join("")}</div>` : `<div class="log-side-empty">${t("log_no_data")}</div>`;
}
function logPreviewRecord(r) {
  return `<div class="log-name"><b>${esc(r.name || r.id)}</b><span>${logSourceChip(r.source)} ${esc(r.id)}</span></div>`;
}
function logPreview(rows) {
  const row = rows.find((r) => r.key === LOG.previewKey && !r.initial);
  if (!row) { logEls.preview.innerHTML = `<h2>${t("log_quick")}</h2><div class="log-side-empty">${t("log_no_names")}</div>`; return; }
  let records = row.records.filter((r) => r.action === LOG.previewAction);
  if (!records.length) {
    LOG.previewAction = LOG.previewAction === "added" ? "removed" : "added";
    records = row.records.filter((r) => r.action === LOG.previewAction);
  }
  const added = row.records.filter((r) => r.action === "added").length;
  const removed = row.records.length - added, d = logDateParts(row.ts);
  const titleDate = LOG.group === "source" ? row.sources[0] : `${d.date} · ${d.time}`;
  logEls.preview.innerHTML = `<div class="log-preview-title"><h2>${t("log_quick")}</h2><time>${esc(titleDate)}</time></div>
    <div class="log-preview-switch"><button type="button" data-preview-action="added" class="${LOG.previewAction === "added" ? "on add" : ""}">${logFmt().format(added)} ${t("added")}</button><button type="button" data-preview-action="removed" class="${LOG.previewAction === "removed" ? "on rem" : ""}">${logFmt().format(removed)} ${t("removed")}</button></div>
    <div class="log-names">${records.length ? records.slice(0, 3).map(logPreviewRecord).join("") : `<div class="log-side-empty">${t("log_no_names")}</div>`}</div>
    ${records.length ? `<button type="button" class="log-show-all" id="logShowAll">${t("log_show_all")} ${logFmt().format(records.length)} →</button>` : ""}`;
}
function renderChangelogView() {
  if (!CHANGELOG.length) { logEls.box.innerHTML = `<div class="log-empty">${t("log_no_data")}</div>`; return; }
  logEls.period.value = LOG.period; logEls.action.value = LOG.action; logEls.source.value = LOG.source;
  logEls.group.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.group === LOG.group));
  logEls.groupNote.textContent = t(LOG.group === "source" ? "log_group_sources" : "log_group_dates");
  logEls.reset.hidden = LOG.period === "7" && !LOG.source && !LOG.action && !LOG.query && LOG.group === "date";
  const rows = logRows();
  if (!rows.some((r) => r.key === LOG.previewKey && !r.initial)) LOG.previewKey = (rows.find((r) => !r.initial) || {}).key || "";
  const preview = rows.find((r) => r.key === LOG.previewKey);
  if (preview && !preview.records.some((r) => r.action === LOG.previewAction)) LOG.previewAction = preview.added ? "added" : "removed";
  logStats(rows); logMain(rows); logActivity(rows); logPreview(rows);
}
function fillLogSources() {
  logEls.source.innerHTML = `<option value="">${t("log_all_sources")}</option>` + SOURCES_ORDER.map((s) => `<option value="${s}">${s}</option>`).join("");
  logEls.source.value = LOG.source;
}
async function renderChangelog() {
  fillLogSources();
  if (changelogLoaded) { renderChangelogView(); return; }
  changelogLoaded = true;
  logEls.box.innerHTML = `<div class="log-empty">…</div>`;
  try {
    const txt = await (await fetch("data/changelog.jsonl")).text();
    CHANGELOG = txt.trim().split("\n").filter(Boolean).map(JSON.parse).reverse();
    renderChangelogView();
  } catch {
    changelogLoaded = false;
    logEls.box.innerHTML = `<div class="log-empty">${t("log_no_data")}</div>`;
  }
}
function selectLogRow(key) {
  const row = logRows().find((r) => r.key === key && !r.initial);
  if (!row) return;
  LOG.previewKey = key;
  LOG.previewAction = row.added ? "added" : "removed";
  renderChangelogView();
}
function downloadLogCsv(records, suffix = "changelog") {
  if (!records.length) return;
  const rows = [["timestamp", "source", "action", "id", "name"], ...[...records].sort((a, b) => a.ts.localeCompare(b.ts)).map((r) => [r.ts, r.source, r.action, r.id, r.name])];
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `sanctionswatch-${suffix}.csv` });
  a.click(); setTimeout(() => URL.revokeObjectURL(url), 0);
}
function drawerRow() { return logRows().find((r) => r.key === LOG.drawerKey); }
function drawerRecords() {
  const row = drawerRow(), q = LOG.drawerQuery.trim().toLowerCase();
  if (!row) return [];
  return row.records.filter((r) => (!LOG.drawerAction || r.action === LOG.drawerAction) && (!LOG.drawerSource || r.source === LOG.drawerSource) && (!q || `${r.name} ${r.id}`.toLowerCase().includes(q)));
}
function renderLogDrawer() {
  const row = drawerRow();
  if (!row) { if (logEls.drawer.open) logEls.drawer.close(); return; }
  const d = logDateParts(row.ts);
  logEls.drawerTitle.textContent = t(LOG.group === "source" ? "log_drawer_source" : "log_drawer_update");
  logEls.drawerSub.textContent = LOG.group === "source" ? `${row.sources[0]} · ${row.updates} ${logUpdateWord(row.updates)}` : `${d.date} · ${d.time}`;
  logEls.drawerSource.innerHTML = `<option value="">${t("log_all_sources")}</option>` + row.sources.map((s) => `<option value="${s}">${s}</option>`).join("");
  logEls.drawerSource.value = LOG.drawerSource; logEls.drawerAction.value = LOG.drawerAction;
  const records = drawerRecords(), pages = Math.max(1, Math.ceil(records.length / LOG.drawerPerPage));
  LOG.drawerPage = Math.min(Math.max(1, LOG.drawerPage), pages);
  const start = (LOG.drawerPage - 1) * LOG.drawerPerPage;
  logEls.drawerCount.textContent = `${logFmt().format(records.length)} ${logRecordWord(records.length)}`;
  logEls.drawerCsv.disabled = !records.length;
  logEls.drawerList.innerHTML = records.length ? records.slice(start, start + LOG.drawerPerPage).map((r) => `<div class="log-drawer-item"><div><b>${esc(r.name || r.id)}</b><span>${esc(r.id)}</span></div><div class="log-drawer-item-meta">${logSourceChip(r.source)}<span class="log-action ${r.action}">${t(r.action)}</span><time>${esc(logDateParts(r.ts).date)}</time></div></div>`).join("") : `<div class="log-empty">${t("log_no_data")}</div>`;
  logEls.drawerPager.innerHTML = records.length ? `<button type="button" data-dpage="${LOG.drawerPage - 1}" ${LOG.drawerPage === 1 ? "disabled" : ""}>‹</button><span>${LOG.drawerPage} / ${pages}</span><button type="button" data-dpage="${LOG.drawerPage + 1}" ${LOG.drawerPage === pages ? "disabled" : ""}>›</button>` : "";
}
function openLogDrawer() {
  if (!LOG.previewKey) return;
  LOG.drawerKey = LOG.previewKey; LOG.drawerAction = LOG.previewAction; LOG.drawerSource = ""; LOG.drawerQuery = ""; LOG.drawerPage = 1;
  logEls.drawerSearch.value = "";
  renderLogDrawer();
  if (!logEls.drawer.open) logEls.drawer.showModal();
  document.body.classList.add("log-drawer-open");
}
let logSearchTimer = 0;
logEls.search.addEventListener("input", () => {
  clearTimeout(logSearchTimer);
  logSearchTimer = setTimeout(() => { LOG.query = logEls.search.value; LOG.page = 1; LOG.previewKey = ""; renderChangelogView(); }, 120);
});
[["period", "period"], ["source", "source"], ["action", "action"]].forEach(([el, key]) => logEls[el].addEventListener("change", () => { LOG[key] = logEls[el].value; LOG.page = 1; LOG.previewKey = ""; renderChangelogView(); }));
logEls.group.addEventListener("click", (e) => {
  const b = e.target.closest("[data-group]"); if (!b) return;
  LOG.group = b.dataset.group; LOG.page = 1; LOG.previewKey = ""; renderChangelogView();
});
logEls.reset.addEventListener("click", () => {
  Object.assign(LOG, { period: "7", source: "", action: "", query: "", group: "date", page: 1, previewKey: "" });
  logEls.search.value = ""; renderChangelogView();
});
logEls.box.addEventListener("click", (e) => { const el = e.target.closest("[data-key]"); if (el) selectLogRow(el.dataset.key); });
logEls.box.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.key) { e.preventDefault(); selectLogRow(e.target.dataset.key); } });
logEls.pager.addEventListener("click", (e) => { const b = e.target.closest("[data-page]"); if (!b || b.disabled) return; LOG.page = Number(b.dataset.page); renderChangelogView(); });
logEls.preview.addEventListener("click", (e) => {
  const action = e.target.closest("[data-preview-action]");
  if (action) { LOG.previewAction = action.dataset.previewAction; renderChangelogView(); return; }
  if (e.target.closest("#logShowAll")) openLogDrawer();
});
logEls.csv.addEventListener("click", () => downloadLogCsv(logRows().flatMap((r) => r.records)));
logEls.drawerClose.addEventListener("click", () => logEls.drawer.close());
logEls.drawer.addEventListener("close", () => document.body.classList.remove("log-drawer-open"));
logEls.drawer.addEventListener("click", (e) => {
  if (e.target !== logEls.drawer) return;
  const r = logEls.drawer.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) logEls.drawer.close();
});
logEls.drawerSearch.addEventListener("input", () => { LOG.drawerQuery = logEls.drawerSearch.value; LOG.drawerPage = 1; renderLogDrawer(); });
logEls.drawerSource.addEventListener("change", () => { LOG.drawerSource = logEls.drawerSource.value; LOG.drawerPage = 1; renderLogDrawer(); });
logEls.drawerAction.addEventListener("change", () => { LOG.drawerAction = logEls.drawerAction.value; LOG.drawerPage = 1; renderLogDrawer(); });
logEls.drawerPager.addEventListener("click", (e) => { const b = e.target.closest("[data-dpage]"); if (!b || b.disabled) return; LOG.drawerPage = Number(b.dataset.dpage); renderLogDrawer(); });
logEls.drawerCsv.addEventListener("click", () => downloadLogCsv(drawerRecords(), "changelog-selection"));

/* ---------- sources view ---------- */
async function renderSources() {
  const s = STATS;
  let health = null;
  try { health = await (await fetch("data/health.json")).json(); } catch { /* старая версия данных */ }
  const hs = (health && health.sources) || {};
  const badge = (k) => {
    const h = hs[k];
    if (!h) return "";
    if (h.status === "ok") return `<span class="hbadge ok">${t("hs_ok")}</span>`;
    if (h.status === "stale") return `<span class="hbadge stale" title="${esc(h.error)}">${t("hs_stale")}</span>`;
    return `<span class="hbadge bad" title="${esc(h.error)}">${t("hs_failed")}</span>`;
  };
  const mainRows = SOURCES_ORDER.map((k) => {
    const v = s.sources[k];
    const host = v.url.replace(/^https?:\/\//, "").split("/")[0];
    return `<tr><td class="muted" style="font-family:var(--mono)">${k}</td>
      <td>${esc(v.name)}<br><span class="muted small">${esc(v.via)}</span></td>
      <td class="num">${fmt.format(s.by_source[k] || 0)}</td>
      <td>${badge(k)}</td>
      <td class="muted">${SOURCE_FMT[k]}</td>
      <td><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(host)} ↗</a></td></tr>`;
  }).join("");
  const auxRows = Object.entries(hs)
    .filter(([k, h]) => !SOURCES_ORDER.includes(k))
    .map(([k, h]) => {
      const host = h.url.replace(/^https?:\/\//, "").split("/")[0];
      return `<tr class="auxrow"><td class="muted" style="font-family:var(--mono)">${k}</td>
        <td>${esc(h.name)}<br><span class="muted small">${esc(h.note || "")}</span></td>
        <td class="num">${h.records ? fmt.format(h.records) : "—"}</td>
        <td>${badge(k)}</td><td></td>
        <td><a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(host)} ↗</a></td></tr>`;
    }).join("");
  document.getElementById("sourcesTable").innerHTML =
    `<tr><th></th><th>${t("col_name")}</th><th class="num">${t("col_count")}</th><th>${t("col_status")}</th><th>${t("col_fmt")}</th><th>${t("col_url")}</th></tr>` +
    mainRows + auxRows +
    (health && health.generated_at ? `<tr class="auxrow"><td></td><td colspan="5" class="muted small">${t("hs_checked")}: ${esc(health.generated_at.replace("T", " ").slice(0, 16))} UTC</td></tr>` : "");
}

/* ---------- batch ---------- */
const bEls = {
  uploadPanel: document.getElementById("bUploadPanel"),
  mapPanel: document.getElementById("bMapPanel"),
  resPanel: document.getElementById("bResPanel"),
  drop: document.getElementById("bDrop"),
  file: document.getElementById("bFile"),
  map: document.getElementById("bMap"),
  preview: document.getElementById("bPreview"),
  fileInfo: document.getElementById("bFileInfo"),
  run: document.getElementById("bRun"),
  back: document.getElementById("bBack"),
  export: document.getElementById("bExport"),
  exportCsv: document.getElementById("bExportCsv"),
  again: document.getElementById("bAgain"),
  sum: document.getElementById("bSum"),
  resFilter: document.getElementById("bResFilter"),
  resTable: document.getElementById("bResTable"),
  tpl: document.getElementById("bTpl"),
};
let bHeaders = [], bData = [], bResults = null, bFilter = "all", bFileName = "";
let bExpanded = new Set();

// --- чтение файла ---
function parseCsv(text) {
  const first = text.slice(0, 2000).split("\n")[0] || "";
  const delim = [";", ",", "\t"].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], cur = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else inQ = false; }
      else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === delim) { row.push(cur); cur = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); cur = ""; rows.push(row); row = [];
    } else cur += c;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
async function bReadFile(file) {
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  let rows;
  if (ext === "csv") rows = parseCsv(await file.text());
  else {
    if (!window.XLSX) throw new Error("xlsx lib not loaded");
    const wb = XLSX.read(await file.arrayBuffer());
    rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: "" });
  }
  rows = rows.map((r) => r.map((c) => String(c ?? "").trim())).filter((r) => r.some((c) => c !== ""));
  if (rows.length > 10001) rows = rows.slice(0, 10001);
  return rows;
}

// --- автоматическое угадывание колонок ---
function bGuess() {
  const H = bHeaders.map((h) => norm(h));
  const find = (re) => H.findIndex((h) => re.test(h));
  const colText = (i) => bData.slice(0, 30).map((r) => r[i] || "");
  const guess = {
    name: find(/наимен|назван|имя|фио|контрагент|компани|организац|судно|корабль|name|company|entity|vessel|counterparty|organisation|organization/),
    id: find(/имо|инн|огрн|\bimo\b|\binn\b|\bid\b|ogrn|идентификатор|номер|number|паспорт|passport|борт|tail|\breg\b|document|tax\s*id|registration/),
    dob: find(/дата\s*рожд|д\.?\s*р\.?|birth|\bdob\b/),
    country: find(/страна|country|гражданств|nationality/),
  };
  if (guess.name < 0) { // колонка с самым длинным «текстовым» содержимым
    let best = -1, bestLen = 0;
    for (let i = 0; i < bHeaders.length; i++) {
      if (Object.values(guess).includes(i)) continue;
      const cells = colText(i).filter(Boolean);
      const avg = cells.reduce((s, c) => s + c.length, 0) / (cells.length || 1);
      const numRatio = cells.filter((c) => /^[\d\s.,-]+$/.test(c)).length / (cells.length || 1);
      if (avg > bestLen && numRatio < 0.5) { bestLen = avg; best = i; }
    }
    guess.name = best;
  }
  return guess;
}

// --- UI сопоставления ---
const B_FIELDS = ["name", "id", "dob", "country"];
const B_TYPES = ["any", "vessel", "entity", "person", "aircraft", "crypto"];
function bGuessType(guess) { // авто-тип: заголовок → содержимое колонок
  const hId = guess.id >= 0 ? norm(bHeaders[guess.id] || "") : "";
  const hName = guess.name >= 0 ? norm(bHeaders[guess.name] || "") : "";
  // 1) заголовки
  if (/имо|\bimo\b/.test(hId)) return "vessel";
  if (/борт|tail|serial/.test(hId)) return "aircraft";
  if (/инн|огрн|\binn\b|ogrn|tax\s*id/.test(hId)) return "entity";
  if (/судно|корабль|танкер|vessel|ship/.test(hName)) return "vessel";
  if (/фио|passenger|employee|individual|person/.test(hName)) return "person";
  // 2) содержимое id-колонки
  if (guess.id >= 0) {
    const cells = bData.slice(0, 30).map((r) => (r[guess.id] || "").trim()).filter(Boolean);
    if (cells.length) {
      const imo = cells.filter((c) => /\bIMO\s*:?\s*\d{7}\b/i.test(c));
      if (imo.length / cells.length > 0.7) return "vessel";
      const numeric = cells.filter((c) => /^[\d\s-]+$/.test(c));
      if (numeric.length / cells.length > 0.7) {
        const d = numeric.map((c) => c.replace(/\D/g, ""));
        if (d.filter((x) => x.length === 7).length / numeric.length > 0.7) return "vessel";  // IMO — 7 цифр
        if (d.filter((x) => x.length === 13).length / numeric.length > 0.7) return "entity"; // ОГРН — 13 цифр
      }
      if (cells.filter((c) => /^(ra|rf|er|ep|vq|9m|n\d)/i.test(c)).length / cells.length > 0.5) return "aircraft";
    }
  }
  // 3) дата рождения → физлицо
  if (guess.dob >= 0) return "person";
  return "any";
}
function bRenderMap() {
  const guess = bGuess();
  const opts = (sel) => `<option value="-1">${t("b_map_skip")}</option>` +
    bHeaders.map((h, i) => `<option value="${i}"${i === sel ? " selected" : ""}>${esc(h || "—")}</option>`).join("");
  const infoBtn = (tip) =>
    `<button class="info-i adv-info" type="button" data-tip="${tip}" aria-label="i"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="10.5" x2="12" y2="16.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.2" r="1.3" fill="currentColor"/></svg></button>`;
  bEls.map.innerHTML =
    `<label><span>${t("b_map_type")}</span><select id="bType">${B_TYPES.map((ty) =>
      `<option value="${ty === "any" ? "" : ty}"${ty === bGuessType(guess) ? " selected" : ""}>${t("b_type_" + ty)}</option>`).join("")}</select></label>` +
    B_FIELDS.map((f) =>
    `<label><span>${t("b_map_" + f)}${f === "id" ? infoBtn("b_map_id_hint") : ""}</span><select data-f="${f}">${opts(guess[f])}</select></label>`).join("");
  const ncol = bHeaders.length;
  const head = bHeaders.map((h) => `<th>${esc(h || "—")}</th>`).join("");
  const body = bData.slice(0, 5).map((r) =>
    `<tr>${Array.from({ length: ncol }, (_, i) => `<td>${esc(r[i] || "")}</td>`).join("")}</tr>`).join("");
  bEls.preview.innerHTML = `<tr>${head}</tr>${body}`;
  bEls.map.querySelectorAll("select").forEach((s) => s.addEventListener("change", refreshBRun));
  refreshBRun();
}
function bMapping() {
  const m = {};
  bEls.map.querySelectorAll("select").forEach((s) => (m[s.dataset.f] = +s.value));
  return m;
}
function refreshBRun() {
  const m = bEls.map.querySelectorAll("select").length ? bMapping() : { name: -1, id: -1 };
  const ok = m.name >= 0 || m.id >= 0;
  bEls.run.disabled = !ALL || !ok;
  bEls.run.textContent = ALL ? t("b_run") : t("b_wait");
  bEls.run.title = !ok ? t("b_need_name") : "";
}

// --- страна: свободный текст → код записи ---
let _bCMap = null;
function bCountryCode(s) {
  const q = norm(s || "");
  if (!q || !ALL) return null;
  if (!_bCMap) {
    _bCMap = {};
    const codes = new Set();
    for (const e of ALL) for (const c of e.countries || []) if (c && c.length === 2) codes.add(c);
    try {
      for (const lang of ["ru", "en"]) {
        const dn = new Intl.DisplayNames([lang], { type: "region" });
        for (const c of codes) { const nm = dn.of(c); if (nm) _bCMap[norm(nm)] = c; }
      }
    } catch { /* нет Intl — только коды */ }
    for (const c of codes) _bCMap[norm(c)] = c;
  }
  return _bCMap[q] || null;
}

// --- нормализованные идентификаторы и матчинг одной строки ---
function bIdDetails(e) {
  const out = (e.id_details || []).map((d) => ({ ...d }));
  for (const raw of e.identifiers || []) {
    const m = String(raw).match(/\bIMO\s*:?\s*(\d{7})/i);
    if (m && !out.some((d) => d.type === "imo" && d.value === m[1]))
      out.push({ type: "imo", value: m[1], origin: "source_field" });
  }
  return out;
}
function bBasis(m) { return m.idm ? t(m.basis === "imo" ? "b_basis_imo" : "b_basis_id") : t("b_basis_name"); }
function bOrigin(d) { return t("b_origin_" + (d.origin || "source_field")); }
function bSourceCmp(a, b) {
  const d = SOURCES_ORDER.indexOf(a.e.source) - SOURCES_ORDER.indexOf(b.e.source);
  return d || a.e.id.localeCompare(b.e.id);
}
function bMakeGroup(matches) {
  const unique = new Map();
  for (const m of matches) if (!unique.has(m.e.id)) unique.set(m.e.id, m);
  const grouped = [...unique.values()].sort((a, b) =>
    (b.idm - a.idm) || (b.score - a.score) || bSourceCmp(a, b));
  if (!grouped.length) return null;
  const best = grouped[0];
  return { e: best.e, score: best.score, idm: grouped.some((m) => m.idm),
    basis: best.idm ? best.basis : "name", matches: grouped };
}
function bNameScore(e, tokenSets, qNorm, idMiss, dob, cc) {
  if (cc && (e.countries || []).length && !(e.countries || []).map(fixCountry).includes(cc)) return 0;
  if (dob && e.dob) {
    const cands = dobCandidates(e.dob);
    const ok = dob.mo
      ? cands.some((c) => c.y === dob.y && c.mo === dob.mo && c.d === dob.d)
      : cands.some((c) => c.y === dob.y);
    if (cands.length && !ok) return 0;
  }
  const hay = e.key + " " + (e.aliases || []).slice(0, 6).map(norm).join(" ") + " " +
    (e.weak_aliases || []).slice(0, 4).map(norm).join(" ");
  let hit = false;
  for (const set of tokenSets) { if (hit) break; for (const qt of set) if (hay.includes(qt)) { hit = true; break; } }
  if (!hit) return 0;
  let s = scoreEntity(tokenSets, qNorm, e);
  if (idMiss && s > 0.84) s = 0.84;
  return s;
}
function bMatchOne(nm, idq, dob, cc, typ) {
  const pool = typ ? ALL.filter((e) => e.type === typ) : ALL;
  const hasId = !!(idq && idq.length >= 5);
  const exact = [];
  // Точный идентификатор сильнее вспомогательной страны: собираем все записи без раннего return.
  if (hasId) {
    for (const e of pool) {
      if ((e.identifiers || []).some((i) => { const ii = alnum(i); return ii.length >= 5 && ii.includes(idq); }))
        exact.push({ e, score: 1, idm: true, basis: e.type === "vessel" && /^\d{7}$/.test(idq) ? "imo" : "id" });
    }
  }
  const qNorm = norm(nm);
  const tokenSets = qNorm.length >= 2 ? [tokens(qNorm)] : [];
  if (tokenSets.length) {
    const lat = tokens(translit(qNorm));
    if (lat.join(" ") !== tokenSets[0].join(" ")) tokenSets.push(lat);
  }
  if (exact.length) {
    // Записи без подтверждённого IMO можно добавить по имени, но с отдельным основанием.
    // Запись с другим IMO при том же названии не присоединяем.
    if (tokenSets.length) {
      const exactIds = new Set(exact.map((m) => m.e.id));
      for (const e of pool) {
        if (exactIds.has(e.id)) continue;
        const imos = bIdDetails(e).filter((d) => d.type === "imo").map((d) => d.value);
        if (e.type === "vessel" && imos.length && !imos.includes(idq)) continue;
        const s = bNameScore(e, tokenSets, qNorm, false, dob, cc);
        if (s >= 0.85) exact.push({ e, score: s, idm: false, basis: "name" });
      }
    }
    return bMakeGroup(exact);
  }
  if (!tokenSets.length) return null;
  const matches = [];
  for (const e of pool) {
    const s = bNameScore(e, tokenSets, qNorm, hasId, dob, cc);
    if (s >= 0.6) matches.push({ e, score: s, idm: false, basis: "name" });
  }
  return bMakeGroup(matches);
}

// --- запуск ---
async function bRunBatch() {
  const m = bMapping();
  if ((m.name < 0 && m.id < 0) || !ALL) return;
  const bTypeEl = document.getElementById("bType");
  const bType = bTypeEl ? bTypeEl.value : "";
  bEls.run.disabled = true;
  const out = [];
  const n = bData.length;
  for (let i = 0; i < n; i++) {
    const r = bData[i];
    const nm = m.name >= 0 ? (r[m.name] || "").trim() : "";
    const idq = m.id >= 0 ? alnum(r[m.id] || "").slice(0, 12) : "";
    const dob = m.dob >= 0 ? parseDobQuery(r[m.dob] || "") : null;
    const cc = m.country >= 0 ? bCountryCode(r[m.country]) : null;
    const res = (nm || idq) ? bMatchOne(nm, idq, dob, cc, bType) : null;
    const score = res ? res.score : 0;
    out.push({
      row: r, e: res ? res.e : null, score, idm: !!(res && res.idm),
      basis: res ? res.basis : "", matches: res ? res.matches : [],
      status: score >= 0.85 ? "match" : score >= 0.6 ? "review" : "clean",
    });
    if (i % 100 === 0) {
      bEls.run.textContent = `${t("b_running")} ${Math.round((i / n) * 100)}%`;
      await new Promise((r2) => setTimeout(r2, 0));
    }
  }
  bResults = out; bFilter = "all"; bExpanded = new Set();
  bEls.mapPanel.hidden = true;
  bEls.resPanel.hidden = false;
  bRender();
  bEls.run.textContent = t("b_run");
  bEls.run.disabled = false;
}

// --- вывод результатов ---
function bResultMatches(r) { return r.matches || (r.e ? [{ e: r.e, score: r.score, idm: r.idm, basis: r.basis || "name" }] : []); }
function bSources(matches) {
  return [...new Set(matches.map((m) => m.e.source))].sort((a, b) => SOURCES_ORDER.indexOf(a) - SOURCES_ORDER.indexOf(b));
}
function bMeasures(matches) {
  return [...new Set(matches.flatMap((m) => m.e.measures && m.e.measures.length ? m.e.measures : ["blocking"]))];
}
function bMeasureBadges(ms) {
  return ms.map((m) => `<span class="mchip ${m === "blocking" ? "block" : "nonsdn"}">${t("m_" + m).replace(/^· /, "")}</span>`).join("");
}
function bDetailIds(e) {
  const details = bIdDetails(e);
  const parts = details.map((d) => `<div><span class="mono">${esc(d.type.toUpperCase())}: ${esc(d.value)}</span><div class="b-id-origin">${esc(bOrigin(d))}</div></div>`);
  const other = (e.identifiers || []).filter((i) => i && !/\bIMO\s*:?\s*\d{7}/i.test(i));
  if (other.length) parts.push(`<div class="mono">${other.map(esc).join("<br>")}</div>`);
  return parts.join("") || "—";
}
function bToggleDetails(i) {
  if (bExpanded.has(i)) bExpanded.delete(i); else bExpanded.add(i);
  bRender();
}
function bDetailRow(r, i) {
  const matches = bResultMatches(r);
  return `<tr class="b-detail-row"><td colspan="10"><div class="b-details">
    <div class="b-details-head"><span class="b-details-title">${t("b_all_matches")}<button class="info-i adv-info b-detail-info" type="button" data-tip="b_detail_note" data-place="below" aria-label="i"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="10.5" x2="12" y2="16.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.2" r="1.3" fill="currentColor"/></svg></button></span><span class="muted small">${matches.length} ${t("b_matches_n")} · ${bSources(matches).length} ${t("b_lists_n")}</span></div>
    <div class="tblwrap b-detail-scroll"><table class="b-detailtbl fixed"><colgroup><col style="width:8%"><col style="width:18%"><col style="width:13%"><col style="width:10%"><col style="width:9%"><col style="width:18%"><col style="width:24%"></colgroup><thead><tr><th>${t("b_th_source")}</th><th>${t("b_th_match")} / ${t("b_th_record_id")}</th><th>${t("b_th_ids")}</th><th>${t("b_th_basis")}</th><th>${t("b_th_date")}</th><th>${t("b_th_measures")}</th><th>${t("b_th_programs")}</th></tr></thead><tbody>${matches.map((m) => {
      const e = m.e;
      return `<tr><td>${aBadges([e.source])}</td><td><div class="b-detail-name">${esc(e.name)}</div><div class="muted small mono">${esc(e.id)}</div></td><td>${bDetailIds(e)}</td><td><span class="b-basis${m.idm ? " exact" : ""}">${esc(bBasis(m))}</span><div class="muted small">${Math.round(m.score * 100)}%</div></td><td class="mono">${e.listed_on ? esc(e.listed_on) : "—"}</td><td>${bMeasureBadges(bMeasures([m]))}</td><td>${esc((e.programs || []).join(", ") || "—")}</td></tr>`;
    }).join("")}</tbody></table></div></div></td></tr>`;
}
function bRender() {
  if (!bResults) return;
  const cnt = { match: 0, review: 0, clean: 0 };
  bResults.forEach((r) => cnt[r.status]++);
  const stat = (k) =>
    `<span class="bstat ${k} ${bFilter === k ? "on" : ""}" data-f="${k}"><b>${cnt[k]}</b>${t("b_st_" + k)}</span>`;
  bEls.sum.innerHTML =
    `<span class="bstat ${bFilter === "all" ? "on" : ""}" data-f="all"><b>${bResults.length}</b>${t("b_f_all")}</span>` +
    stat("match") + stat("review") + stat("clean");
  bEls.sum.querySelectorAll(".bstat").forEach((s) =>
    s.addEventListener("click", () => { bFilter = s.dataset.f; bRender(); }));
  const rows = bResults.filter((r) => bFilter === "all" || r.status === bFilter);
  const shown = rows.slice(0, 300);
  bEls.resTable.innerHTML =
    `<tr><th>#</th><th>${t("b_th_row")}</th><th>${t("b_th_status")}</th><th class="num">${t("b_th_score")}</th>` +
    `<th>${t("b_th_match")}</th><th>${t("b_th_source")}</th><th>${t("b_th_type")}</th>` +
    `<th>${t("b_th_date")}</th><th>${t("b_th_programs")}</th><th>${t("b_th_measures")}</th></tr>` +
    shown.map((r) => {
      const i = bResults.indexOf(r);
      const matches = bResultMatches(r), sources = bSources(matches), ms = bMeasures(matches);
      const cell = esc(r.row.filter(Boolean).slice(0, 3).join(" · "));
      const expanded = bExpanded.has(i);
      const matchCell = r.e ? `<div class="b-match-name">${esc(r.e.name)}</div><div class="muted small">${matches.length} ${t("b_matches_n")} · ${sources.length} ${t("b_lists_n")}</div><button type="button" class="b-expand" data-expand="${i}" aria-expanded="${expanded}">${expanded ? "▾ " + t("b_details_hide") : "▸ " + t("b_details_show")}</button>` : `<span class="muted">${t("b_match_none")}</span>`;
      const pr = [...new Set(matches.flatMap((m) => m.e.programs || []))];
      const dates = [...new Set(matches.map((m) => m.e.listed_on).filter(Boolean))];
      const main = `<tr class="b-mainrow${r.e ? " expandable" : ""}" data-row="${i}"><td class="muted">${i + 2}</td><td>${cell}</td>` +
        `<td><span class="bst ${r.status}">${t("b_st_" + r.status)}</span></td>` +
        `<td class="num">${r.score ? Math.round(r.score * 100) + "%" : "—"}${r.e ? `<div class="b-basis${r.idm ? " exact" : ""}">${esc(r.idm ? t(r.basis === "imo" ? "b_basis_imo" : "b_basis_id") : t("b_basis_name"))}</div>` : ""}</td>` +
        `<td>${matchCell}</td><td>${sources.length ? `<div class="b-sources">${aBadges(sources)}</div><div class="muted small">${sources.length} ${pluralLists(sources.length)}</div>` : ""}</td><td>${r.e ? esc(t("t_" + r.e.type) || r.e.type) : ""}</td>` +
        `<td class="mono">${dates.length === 1 ? esc(dates[0]) : dates.length > 1 ? `<span class="muted">${t("b_in_details")}</span>` : "—"}</td>` +
        `<td>${pr.length ? `<span title="${esc(pr.join(", "))}">${esc(pr.slice(0, 2).map((p) => p.length > 60 ? p.slice(0, 60) + "…" : p).join(", "))}${pr.length > 2 ? ` <span class="muted">+${pr.length - 2}</span>` : ""}</span>` : "—"}</td>` +
        `<td>${bMeasureBadges(ms)}</td></tr>`;
      return main + (expanded && matches.length ? bDetailRow(r, i) : "");
    }).join("") +
    (rows.length > 300 ? `<tr><td colspan="10" class="muted">${t("b_shown")} ${rows.length} ${t("b_rows")}</td></tr>` : "");
  bEls.fileInfo.textContent = `${bFileName} · ${bResults.length} ${t("b_rows")}`;
  bEls.resTable.querySelectorAll(".b-expand").forEach((btn) =>
    btn.addEventListener("click", (ev) => { ev.stopPropagation(); bToggleDetails(+btn.dataset.expand); }));
  bEls.resTable.querySelectorAll(".b-mainrow.expandable").forEach((row) => {
    row.addEventListener("click", (ev) => {
      if (!ev.target.closest("button,a,input,select,.colrsz")) bToggleDetails(+row.dataset.row);
    });
  });
  bInitColResize();
  bEls.resTable.querySelectorAll(".b-detailtbl").forEach((tbl) => bInitColResize(tbl));
}

// --- регулируемая ширина столбцов (перетаскивание границы в заголовке) ---
function bInitColResize(tbl = bEls.resTable) {
  // Основная таблица перерисована: сбрасываем ручные ширины.
  // У детализации фиксированная сетка нужна всегда, чтобы заполнять контейнер.
  if (!tbl.classList.contains("b-detailtbl")) tbl.classList.remove("fixed");
  tbl.style.width = "";
  tbl.querySelectorAll(".colrsz").forEach((h) => h.remove());
  const ths = [...tbl.querySelector("tr").querySelectorAll(":scope > th")];
  ths.forEach((th, idx) => {
    if (idx === ths.length - 1) return;
    const h = document.createElement("span");
    h.className = "colrsz";
    h.title = t("b_colrsz");
    h.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!tbl.querySelector("colgroup")) {
        const cg = document.createElement("colgroup");
        ths.forEach((x) => {
          const c = document.createElement("col");
          c.style.width = x.getBoundingClientRect().width + "px";
          cg.appendChild(c);
        });
        tbl.insertBefore(cg, tbl.firstChild);
      }
      tbl.classList.add("fixed");
      const col = tbl.querySelectorAll("colgroup col")[idx];
      const startX = e.clientX;
      const startW = col.getBoundingClientRect().width;
      const tblStartW = tbl.getBoundingClientRect().width;
      document.body.classList.add("colresizing");
      const move = (ev) => {
        const w = Math.max(40, startW + ev.clientX - startX);
        col.style.width = w + "px";
        tbl.style.width = tblStartW + (w - startW) + "px";
      };
      const up = () => {
        document.removeEventListener("pointermove", move, true);
        document.removeEventListener("pointerup", up, true);
        document.removeEventListener("pointercancel", up, true);
        document.body.classList.remove("colresizing");
      };
      document.addEventListener("pointermove", move, true);
      document.addEventListener("pointerup", up, true);
      document.addEventListener("pointercancel", up, true);
    });
    th.appendChild(h);
  });
}

// --- экспорт: сводка + детализация по строкам текущего фильтра ---
function bExportRows() {
  return (bResults || []).filter((r) => bFilter === "all" || r.status === bFilter);
}
function bSummaryAoa() {
  const head = [...bHeaders, t("b_th_status"), t("b_th_score"), t("b_export_basis"),
    t("b_export_matches"), t("b_export_lists"), t("b_th_source"), t("b_th_match"), t("b_th_type"),
    t("b_th_date"), t("b_th_programs"), t("b_th_measures")];
  const aoa = [head];
  for (const r of bExportRows()) {
    const matches = bResultMatches(r), sources = bSources(matches);
    const dates = [...new Set(matches.map((m) => m.e.listed_on).filter(Boolean))];
    aoa.push([...r.row, t("b_st_" + r.status), r.score ? Math.round(r.score * 100) : "",
      r.e ? (r.idm ? t(r.basis === "imo" ? "b_basis_imo" : "b_basis_id") : t("b_basis_name")) : "",
      matches.length, sources.length, sources.join("; "), r.e ? r.e.name : "",
      r.e ? (t("t_" + r.e.type) || r.e.type) : "", dates.join("; "),
      [...new Set(matches.flatMap((m) => m.e.programs || []))].join("; "),
      bMeasures(matches).map((m) => t("m_" + m).replace(/^· /, "")).join("; ")]);
  }
  return aoa;
}
function bDetailAoa() {
  const head = [...bHeaders, t("b_th_status"), t("b_th_source"), t("b_th_record_id"), t("b_th_match"),
    t("b_export_basis"), t("b_th_score"), t("b_th_ids"), t("b_export_origin"), t("b_th_type"),
    t("b_th_date"), t("b_th_programs"), t("b_th_measures")];
  const aoa = [head];
  for (const r of bExportRows()) {
    const matches = bResultMatches(r);
    if (!matches.length) {
      aoa.push([...r.row, t("b_st_" + r.status), "", "", "", "", "", "", "", "", "", "", ""]);
      continue;
    }
    for (const m of matches) {
      const e = m.e, details = bIdDetails(e);
      aoa.push([...r.row, t("b_st_" + r.status), e.source, e.id, e.name, bBasis(m), Math.round(m.score * 100),
        (e.identifiers || []).filter(Boolean).join("; "), details.map((d) => `${d.type}:${d.value} (${bOrigin(d)})`).join("; "),
        t("t_" + e.type) || e.type, e.listed_on || "", (e.programs || []).join("; "),
        bMeasures([m]).map((x) => t("m_" + x).replace(/^· /, "")).join("; ")]);
    }
  }
  return aoa;
}
function bExportStem() { return (bFileName || "sanctionswatch-batch").replace(/\.[^.]+$/, "") + "-sanctionswatch"; }
function bExportXlsx() {
  if (!bResults || !window.XLSX) return;
  const summary = XLSX.utils.aoa_to_sheet(bSummaryAoa()), details = XLSX.utils.aoa_to_sheet(bDetailAoa());
  summary["!cols"] = bHeaders.map(() => ({ wch: 22 })).concat(Array.from({ length: 12 }, () => ({ wch: 18 })));
  details["!cols"] = bHeaders.map(() => ({ wch: 22 })).concat(Array.from({ length: 12 }, () => ({ wch: 20 })));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, summary, t("b_sheet_results"));
  XLSX.utils.book_append_sheet(wb, details, t("b_sheet_details"));
  XLSX.writeFile(wb, bExportStem() + ".xlsx");
}
function bExportCsv() {
  if (!bResults) return;
  const csv = "﻿" + bDetailAoa().map((row) => row.map((v) => {
    const s = String(v ?? "");
    return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = bExportStem() + "-details.csv"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// --- шаблон ---
function bDownloadTpl() {
  const aoa = [
    ["name", "id", "dob", "country"],
    [LANG === "ru" ? 'ООО "Пример"' : "Example LLC", "7712345678", "", LANG === "ru" ? "Россия" : "Russia"],
    ["NORD WIND", "IMO 9253325", "", ""],
    [LANG === "ru" ? "Иванов Иван Иванович" : "Ivanov Ivan", "", LANG === "ru" ? "25.03.1966" : "03/25/1966", ""],
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), "template");
  XLSX.writeFile(wb, "sanctionswatch-template.xlsx");
}

// --- события ---
async function bHandleFile(file) {
  try {
    const rows = await bReadFile(file);
    if (rows.length < 2) throw new Error("empty");
    bHeaders = rows[0]; bData = rows.slice(1); bFileName = file.name; bResults = null; bExpanded = new Set();
    bEls.uploadPanel.hidden = true; bEls.resPanel.hidden = true; bEls.mapPanel.hidden = false;
    bEls.fileInfo.textContent = `${file.name} · ${bData.length} ${t("b_rows")}`;
    bRenderMap();
  } catch {
    alert(t("b_err"));
  }
}
bEls.drop.addEventListener("click", () => bEls.file.click());
bEls.drop.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); bEls.file.click(); } });
bEls.file.addEventListener("change", () => { if (bEls.file.files[0]) bHandleFile(bEls.file.files[0]); });
["dragover", "dragleave", "drop"].forEach((ev) =>
  bEls.drop.addEventListener(ev, (e) => {
    e.preventDefault();
    bEls.drop.classList.toggle("over", ev === "dragover");
    if (ev === "drop" && e.dataTransfer.files[0]) bHandleFile(e.dataTransfer.files[0]);
  }));
bEls.run.addEventListener("click", bRunBatch);
bEls.back.addEventListener("click", () => { bEls.mapPanel.hidden = true; bEls.uploadPanel.hidden = false; });
const bAgainDialog = document.getElementById("bAgainDialog");
function bResetBatch() {
  bResults = null; bExpanded = new Set(); bFilter = "all";
  bHeaders = []; bData = []; bFileName = "";
  bEls.file.value = ""; bEls.fileInfo.textContent = "";
  bEls.resPanel.hidden = true; bEls.mapPanel.hidden = true; bEls.uploadPanel.hidden = false;
}
bEls.again.addEventListener("click", () => {
  bAgainDialog.showModal();
  document.getElementById("bAgainCancel").focus();
});
document.getElementById("bAgainCancel").addEventListener("click", () => bAgainDialog.close());
document.getElementById("bAgainConfirm").addEventListener("click", () => {
  bAgainDialog.close();
  bResetBatch();
});
bAgainDialog.addEventListener("click", (ev) => {
  if (ev.target !== bAgainDialog) return;
  const r = bAgainDialog.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) bAgainDialog.close();
});
window.addEventListener("beforeunload", (ev) => {
  if (bResults || bEls.run.disabled || (!bEls.mapPanel.hidden && bData.length)) {
    ev.preventDefault();
    ev.returnValue = "";
  }
});
bEls.export.addEventListener("click", bExportXlsx);
bEls.exportCsv.addEventListener("click", bExportCsv);
bEls.tpl.addEventListener("click", bDownloadTpl);

/* ---------- boot ---------- */
async function boot() {
  applyTheme();
  applyI18n();
  await loadStats();
  fillScreenSelects();
  renderDashboard();
  renderSources();
  renderDetail();
  route();
  resEl.innerHTML = `<div class="empty"><div>${t("type_q")}</div></div>`;

  // фоном подтягиваем полный срез — после этого включаются сквозные фильтры
  loadAll((f) => {
    if (!ALL) {
      const box = document.getElementById("chips");
      box.innerHTML = `<span class="loadnote">${t("filters_loading")} ${Math.round(f * 100)}%</span>`;
    }
  }).then((pool) => {
    ALL = pool; XL = null; DEDUP_KEYS = null; A_GROUPS = null; buildDedup(); buildXref(); fillAdvCountries(); aFillSelects(); refreshBRun();
    renderDashboard();
    if (document.getElementById("view-analytics").classList.contains("active")) renderAnalytics();
  }).catch(() => { /* фильтры останутся выключенными, дашборд работает по снапшоту */ });
}
document.getElementById("langToggle").addEventListener("click", () => {
  LANG = LANG === "ru" ? "en" : "ru";
  localStorage.setItem("sw_lang", LANG);
  applyI18n(); fillScreenSelects(); fillAdvCountries(); aFillSelects(); renderDashboard(); renderSources(); renderResults(); renderDetail();
  if (document.getElementById("view-analytics").classList.contains("active")) renderAnalytics();
  if (bResults) bRender();
  changelogLoaded = false; if (document.getElementById("view-changelog").classList.contains("active")) renderChangelog();
});
document.getElementById("themeToggle").addEventListener("click", () => {
  THEME = THEME === "light" ? "dark" : "light";
  localStorage.setItem("sw_theme", THEME);
  applyTheme();
});
boot();
