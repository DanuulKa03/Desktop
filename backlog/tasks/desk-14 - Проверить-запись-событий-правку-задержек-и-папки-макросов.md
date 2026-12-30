---
id: DESK-14
title: Проверить запись событий, правку задержек и папки макросов
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.626Z'
labels:
  - ulta
  - macros
  - library
milestone: m-2
dependencies:
  - DESK-13
references:
  - gpui/js/macros.ts
  - gpui/src/app/macro_panel.rs
  - gpui/src/macro_runner/library.rs
  - gpui/js/macros.test.ts
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-13
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: enhancement
ordinal: 14000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Сверить возможности ensure_macro_recorder, edit_library_macro и macro_runner/library.rs с редактором производителя. Дополнить отсутствующие действия в общей библиотеке. Ограничения аппаратного формата брать из MP-13.

Связанные задачи — mouse-protocol::MP-13.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Проверены явный запуск и остановка записи, отмена, вставка, удаление, перестановка шагов и правка пауз. После закрытия редактора захват прекращается.
- [ ] #2 Папки, имена и содержимое сохраняются после перезапуска. Старые записи JSON доступны без ручной миграции. Перенос и переименование не теряют ссылки на макрос.
- [ ] #3 Несовместимые с мышью события показаны до сохранения. Нет молчаливого обрезания, автоматической записи в устройство и отдельного каталога только для ARDOR.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
