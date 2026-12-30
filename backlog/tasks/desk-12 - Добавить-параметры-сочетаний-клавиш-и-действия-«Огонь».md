---
id: DESK-12
title: Добавить параметры сочетаний клавиш и действия «Огонь»
status: To Do
assignee: []
created_date: '2026-12-30T08:24:47Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.499Z'
labels:
  - ulta
  - buttons
  - shortcuts
milestone: m-2
dependencies:
  - DESK-11
references:
  - gpui/js/keys.ts
  - gpui/src/app/text_controls.rs
  - gpui/js/extra-controls.ts
  - gpui/js/controls.ts
  - gpui/js/entry.ts
  - gpui/js/native-hid/write.ts
  - gpui/js/razer-buttons.test.ts
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-11
  - mouse-protocol::MP-12
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: feature
ordinal: 12000
workflow_history:
  - at: '2026-12-30T08:24:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать render_shortcut_control, parseShortcut и hidUsage. Для параметров посмотреть существующие контролы ASUS и Razer. Согласовать формат MP-11 и MP-12 с записью и сравнением значений в applyProfile и recordConfirmed.

Связанные задачи — mouse-protocol::MP-11, mouse-protocol::MP-12.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Сочетание с модификаторами проходит из редактора в драйвер и обратно. Ошибочные клавиши отклоняются. Прежние строковые назначения и сочетания Razer продолжают работать.
- [ ] #2 Для «Огня» доступны только подтверждённые повторы, интервал и единицы. Каждое из двух действий можно скрыть независимо по возможностям модели.
- [ ] #3 Сохранённый профиль воспроизводит параметры без превращения объекта в строку и без повторной записи неизменённых значений. Неверное сочетание не затирает старую привязку.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
