---
id: DESK-11
title: Показать новые назначения шести кнопок в общем редакторе
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.436Z'
labels:
  - ulta
  - buttons
  - remap
milestone: m-2
dependencies:
  - DESK-4
references:
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/entry.ts
  - gpui/src/app/button_map.rs
  - gpui/tests/tabs.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-10
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: feature
ordinal: 11000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать genericButtons, штатную схему кнопок GPUI и writeControl. Получать простые действия и ограничения из MP-10. Для Ulta не заводить ещё один редактор или копию перечня команд.

Связанные задачи — mouse-protocol::MP-10.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Проверены шесть кнопок, девять прежних и все подтверждённые новые действия. Пользователь различает смену частоты кнопкой и текущую частоту в настройках.
- [ ] #2 Последнюю левую кнопку нельзя убрать через редактор и профиль. Неизвестное назначение не заменяется первым пунктом списка. После повторного открытия показана фактическая раскладка.
- [ ] #3 Добавлены проверки подписей на русском и английском, другой марки и модели с меньшим числом доступных действий.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
