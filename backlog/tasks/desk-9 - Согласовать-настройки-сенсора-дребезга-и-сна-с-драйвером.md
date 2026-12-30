---
id: DESK-9
title: Согласовать настройки сенсора, дребезга и сна с драйвером
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.309Z'
labels:
  - ulta
  - sensor
  - power
milestone: m-1
dependencies:
  - DESK-4
references:
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/extra-controls.ts
  - gpui/tests/tabs.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-6
  - mouse-protocol::MP-7
  - mouse-protocol::MP-8
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: task
ordinal: 9000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать deviceCapabilities, powerSectionsFor, существующие описания контролов и writeControl. Уточнить получение данных уже распознанной модели, если новый экземпляр ещё не знает её лимиты. Учитывать результаты MP-6, MP-7 и MP-8.

Связанные задачи — mouse-protocol::MP-6, mouse-protocol::MP-7, mouse-protocol::MP-8.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Поля высоты отрыва, Motion Sync, Ripple Control и Angle Snapping отражают состояние и доступные методы. Неизвестные значения не подменяются настройками по умолчанию.
- [ ] #2 Для дребезга используются debounceOptions или debounceMaxMs, для сна только подтверждённые sleepTimeouts. Секунды и минуты переводятся без округления. Без безопасной записи поле скрыто или доступно только для чтения.
- [ ] #3 Тесты вкладок сравнивают Ulta с устройством с другими ограничениями, повторное подключение и отказ записи. В Desktop нет собственной таблицы пределов Ulta.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
