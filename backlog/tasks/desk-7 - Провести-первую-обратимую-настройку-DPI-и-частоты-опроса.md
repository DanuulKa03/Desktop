---
id: DESK-7
title: Провести первую обратимую настройку DPI и частоты опроса
status: To Do
assignee: []
created_date: '2026-12-30T08:24:46Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.191Z'
labels:
  - ulta
  - dpi
  - polling
  - manjaro
milestone: m-1
dependencies:
  - DESK-4
  - DESK-6
references:
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/dpi-stages.ts
  - gpui/tests/stages.rs
  - gpui/js/entry.ts
  - gpui/src/app/safety.rs
  - gpui/src/write_safety.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-3
  - mouse-protocol::MP-4
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: task
ordinal: 7000
workflow_history:
  - at: '2026-12-30T08:24:46Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Проверить MP-3 и MP-4 в штатном редакторе ступеней и частоты через dpiBounds, writeControl и очередь. Начать с имитатора. Реальную мышь менять только после подтверждённого чтения DESK-6 и согласования конкретного изменения с владельцем.

Связанные задачи — mouse-protocol::MP-3, mouse-protocol::MP-4.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Имитатор проверяет диапазон 50–26 000 DPI, шесть ступеней, невозможность отключить все ступени, сохранение цветов и четыре частоты. На другой модели используются её границы.
- [ ] #2 Для реальной проверки сохранены исходные настройки активного профиля. Менять по одному параметру, сверять чтением, возвращать исходное значение и проверять его снова. Зафиксированы подключение и результат каждой операции.
- [ ] #3 При потере связи, смене профиля, недостаточном питании или несовпадении ответа очередь остановлена. Непроверенная запись не помечена успешной. В русском интерфейсе понятно, что требуется перепроверить.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
