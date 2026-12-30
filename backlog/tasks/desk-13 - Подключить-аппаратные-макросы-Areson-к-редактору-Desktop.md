---
id: DESK-13
title: Подключить аппаратные макросы Areson к редактору Desktop
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.563Z'
labels:
  - ulta
  - macros
  - areson
milestone: m-2
dependencies:
  - DESK-4
  - DESK-11
references:
  - gpui/js/macros.ts
  - gpui/src/app/macro_panel.rs
  - gpui/js/macros.test.ts
  - gpui/js/generic-write.ts
  - gpui/js/controls.ts
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-13
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: feature
ordinal: 13000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Добавить поддержку status.ui.aresonMacros в существующие Brand, macroPanel и macroOp. Использовать getMacros, setMacro и clearMacro из MP-13. Через macro_panel.rs передать также имя, режим и число повторов. Проверить имеющиеся преобразования шагов и пауз.

Связанные задачи — mouse-protocol::MP-13.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для Ulta открывается штатная панель. Для устройства без признака поддержка не появляется. Аппаратная запись явно отличается от запуска средствами компьютера.
- [ ] #2 Проверено чтение, сохранение, повторное открытие, правка и очистка с восстановлением кнопки. Имя, слот, задержки, события и все подтверждённые повторы сохраняются.
- [ ] #3 Превышение лимита, потеря ЛКМ и обрыв связи не приводят к ложному успеху. Пройдены macros.test.ts и сценарий другой марки с тем же редактором.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
