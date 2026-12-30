---
id: DESK-20
title: Сверить результат с ARDOR v1.0 на Manjaro
status: To Do
assignee: []
created_date: '2026-12-30T08:25:30Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.992Z'
labels:
  - ulta
  - qa
  - manjaro
milestone: m-4
dependencies:
  - DESK-7
  - DESK-8
  - DESK-9
  - DESK-10
  - DESK-12
  - DESK-13
  - DESK-14
  - DESK-15
  - DESK-17
  - DESK-18
  - DESK-19
  - DESK-22
references:
  - gpui/tests/bundle.rs
  - gpui/tests/candidates.rs
  - gpui/tests/stages.rs
  - gpui/tests/tabs.rs
  - gpui/src/app/safety.rs
  - gpui/src/write_safety.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-4
  - mouse-protocol::MP-5
  - mouse-protocol::MP-6
  - mouse-protocol::MP-16
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: task
ordinal: 20000
workflow_history:
  - at: '2026-12-30T08:25:30Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Обновить матрицу из doc-1 для проверенной пары ревизий с MP-16. Использовать штатные тесты Desktop и журнал наблюдений DESK-6 и DESK-7. Отделять проверки на имитаторе от результатов на реальном устройстве.

Связанные задачи — mouse-protocol::MP-4, mouse-protocol::MP-5, mouse-protocol::MP-6, mouse-protocol::MP-16.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для радио и USB-C, каждого положения переключателя и каждой функции указаны результат, источник, ограничения и пропуски. Покрыты DPI, частота, сенсор, питание, RGB, кнопки, макросы, файлы, профили и восстановление.
- [ ] #2 На имитаторе проверены ошибки и подмена модели. На мыши выполняются только согласованные обратимые операции с сохранением и сверкой исходных настроек. Непроверенные или опасные команды не объявлены рабочими.
- [ ] #3 Для русской и английской локалей проверены подписи, ошибки, сон и переподключение. Системные настройки отмечены отдельно. Для оставшихся расхождений указаны приоритет и блокирующее условие.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
