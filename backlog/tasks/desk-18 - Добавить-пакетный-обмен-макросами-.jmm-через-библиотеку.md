---
id: DESK-18
title: Добавить пакетный обмен макросами .jmm через библиотеку
status: To Do
assignee: []
created_date: '2026-12-30T08:25:24Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.866Z'
labels:
  - ulta
  - files
  - macros
milestone: m-3
dependencies:
  - DESK-14
  - DESK-16
references:
  - gpui/src/app/text_controls.rs
  - gpui/src/macro_runner/library.rs
  - gpui/src/app/macro_panel.rs
  - gpui/js/macros.ts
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
type: feature
ordinal: 18000
workflow_history:
  - at: '2026-12-30T08:25:24Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
После подтверждения .jmm в DESK-16 использовать общие диалоги и проверку файлов, SavedMacro и редактирование из DESK-14. Ограничения аппаратной записи брать из MP-13. Не дублировать кодек HID в Rust.

Связанные задачи — mouse-protocol::MP-13.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для нескольких файлов доступны предварительный просмотр, решение конфликтов имён и папок, отмена и отчёт об ошибках по каждому файлу. Повреждённый файл не затирает старый макрос.
- [ ] #2 Импорт и экспорт на проверенных образцах сохраняют имя, события, паузы и режим повторов. Неподдерживаемые поля перечислены. Проверено чтение прежней библиотеки JSON.
- [ ] #3 Импорт не привязывает и не запускает макрос. Назначение выполняется штатным редактором отдельно и только для совместимой модели.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
