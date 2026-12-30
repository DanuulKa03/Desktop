---
id: DESK-8
title: Подключить выключение света при движении и проверить редактор RGB
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.250Z'
labels:
  - ulta
  - rgb
  - lighting
milestone: m-1
dependencies:
  - DESK-4
references:
  - gpui/js/extra-controls.ts
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/lighting-sections.test.ts
  - gpui/js/lighting-zones.test.ts
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-5
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: feature
ordinal: 8000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать имеющийся Spec в extra-controls.ts, путь writeExtra и метод setLightsOffWhileMoving. После MP-5 проверить штатный редактор RGB. Признак поддержки взять из lighting.lightsOffWhileMoving, наличие метода на общем клиенте недостаточно.

Связанные задачи — mouse-protocol::MP-5.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 При булевом значении флага виден один переключатель, включая состояние false. При отсутствии поддержки элемент скрыт. Подписи и ошибки проверены на русском и английском.
- [ ] #2 Включение и отключение проверены чтением после нового открытия. Цвет, эффект и параметры ступеней сохранены. При ошибке пользователь видит фактическое состояние.
- [ ] #3 Тесты освещения покрывают повторное открытие, доступные режимы Ulta, модель без флага и отсутствие двойного вызова при применении профиля.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
