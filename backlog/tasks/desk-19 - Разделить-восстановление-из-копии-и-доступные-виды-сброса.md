---
id: DESK-19
title: Разделить восстановление из копии и доступные виды сброса
status: To Do
assignee: []
created_date: '2026-12-30T08:25:24Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.927Z'
labels:
  - ulta
  - safety
  - restore
milestone: m-3
dependencies:
  - DESK-4
  - DESK-13
  - DESK-15
references:
  - gpui/js/extra-controls.ts
  - gpui/js/entry.ts
  - gpui/src/profiles.rs
  - gpui/src/app/profile_ui.rs
  - gpui/src/app/safety.rs
  - gpui/src/write_safety.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-15
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: feature
ordinal: 19000
workflow_history:
  - at: '2026-12-30T08:25:24Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Проверить, какие данные охватывают GameProfile, restores, set_restore и общий механизм сброса. Использовать результаты MP-15. Для неподтверждённого сброса предлагать только доступное восстановление с явным описанием границ.

Связанные задачи — mouse-protocol::MP-15.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 До подтверждения видны модель, профиль, изменяемые поля, неполнота снимка и необратимые последствия. Отмена, несовместимая копия или смена устройства не дают записи.
- [ ] #2 Восстановление из копии, сброс кнопок и заводской сброс подписаны отдельно. Недоказанное действие недоступно. Операция не может убрать последнюю ЛКМ.
- [ ] #3 На имитаторе проверены успех, отказ посередине и переподключение. Сравнение с повторным чтением указывает восстановленные, пропущенные и неизвестные поля.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
