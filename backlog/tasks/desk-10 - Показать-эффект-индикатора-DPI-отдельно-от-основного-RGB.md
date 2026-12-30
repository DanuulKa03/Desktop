---
id: DESK-10
title: Показать эффект индикатора DPI отдельно от основного RGB
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.374Z'
labels:
  - ulta
  - dpi
  - lighting
milestone: m-1
dependencies:
  - DESK-4
references:
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/dpi-stages.ts
  - gpui/tests/stages.rs
  - gpui/js/lighting-sections.test.ts
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-9
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: feature
ordinal: 10000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Подключить результат MP-9 через существующие ui.dpiLighting и setDpiLighting. Оставить цвет отдельной ступени в редакторе dpi-stages. Использовать элементы и переводы общих вкладок.

Связанные задачи — mouse-protocol::MP-9.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Проверены случаи с отдельным индикатором, только с цветом ступеней и без подсветки. Неподтверждённая функция не предлагает запись.
- [ ] #2 Изменение режима индикатора не меняет основной RGB или цвета ступеней. Доступны только подтверждённые яркость, скорость и режимы.
- [ ] #3 После повторного чтения отображается реальное значение. Тесты вкладок и ступеней исключают два элемента управления одним параметром.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
