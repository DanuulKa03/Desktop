---
id: DESK-22
title: Определить границы системных настроек указателя в Linux
status: To Do
assignee: []
created_date: '2026-12-30T08:25:30Z'
updated_date: '2026-12-30T08:37:48Z'
field_updated_at:
  content: '2026-12-30T08:37:48.116Z'
labels:
  - ulta
  - linux
  - settings
milestone: m-4
dependencies: []
references:
  - gpui/src/pointer_speed.rs
  - gpui/src/app/device_page.rs
  - gpui/src/profiles.rs
  - gpui/src/app/profile_ui.rs
  - gpui/src/i18n/ru.rs
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: low
type: spike
ordinal: 22000
workflow_history:
  - at: '2026-12-30T08:25:30Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Сравнить параметры Windows из doc-1 с pointer_speed.rs, страницей устройства и настройками рабочего окружения Manjaro. Не относить скорость курсора, ускорение, двойной щелчок и прокрутку к командам Ulta.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для каждого параметра указаны владелец настройки, область действия, поддержка в доступном окружении Wayland или X11 и путь к системному интерфейсу.
- [ ] #2 Отдельно отмечено, где возможна интеграция через существующий код Desktop, где достаточно открыть системные настройки и какие параметры не имеют прямого эквивалента.
- [ ] #3 Результат передан в DESK-20. Исследование не меняет параметры сеанса и не добавляет системные значения в память мыши.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
