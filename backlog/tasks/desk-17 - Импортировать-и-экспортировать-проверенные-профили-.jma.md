---
id: DESK-17
title: Импортировать и экспортировать проверенные профили .jma
status: To Do
assignee: []
created_date: '2026-12-30T08:25:24Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.806Z'
labels:
  - ulta
  - files
  - profiles
milestone: m-3
dependencies:
  - DESK-12
  - DESK-15
  - DESK-16
references:
  - gpui/src/app/text_controls.rs
  - gpui/src/profiles.rs
  - gpui/src/app/profile_ui.rs
  - gpui/js/entry.ts
  - gpui/src/app/safety.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-14
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: feature
ordinal: 17000
workflow_history:
  - at: '2026-12-30T08:25:24Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
После подтверждения .jma в DESK-16 преобразовывать данные в GameProfile. Использовать диалоги приложения, штатное хранилище, applyProfile и результат MP-14. Общую обработку файлов разделить с DESK-18.

Связанные задачи — mouse-protocol::MP-14.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 До применения виден список отличий, неподдерживаемых полей, выбранная мышь и профиль. Импорт и отмена не вызывают запись. Ошибка файла не повреждает существующие данные.
- [ ] #2 На проверенных образцах работают импорт, переименование, экспорт и повторное чтение. Потери несовместимых полей показаны до сохранения. Поддержка обратного импорта производителем заявлена только после проверки.
- [ ] #3 Запись по отдельному подтверждению проходит общую проверку устройства и сохраняет исходные значения. Обрыв применения виден по полям. Прежние JSON-профили читаются.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
