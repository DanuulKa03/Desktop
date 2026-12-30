---
id: DESK-15
title: Различать аппаратный переключатель и игровые профили Desktop
status: To Do
assignee: []
created_date: '2026-12-30T08:25:24Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.685Z'
labels:
  - ulta
  - profiles
  - hardware
milestone: m-3
dependencies:
  - DESK-4
  - DESK-6
references:
  - gpui/js/controls.ts
  - gpui/js/native-hid/write.ts
  - gpui/src/profiles.rs
  - gpui/src/app/profile_ui.rs
  - gpui/tests/tabs.rs
  - gpui/src/i18n/ru.rs
  - mouse-protocol::MP-14
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: bug
ordinal: 15000
workflow_history:
  - at: '2026-12-30T08:25:24Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Учесть MP-14 при формировании профилей в controls.ts. Исключить ошибочное предположение о шести профилях Pulsar Pro для Areson. Использовать activeProfile, profileCount, profileNames, имеющийся setProfile и GameProfile по назначению.

Связанные задачи — mouse-protocol::MP-14.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Если подтверждено только чтение, показан текущий аппаратный профиль без кнопок смены. При неизвестном номере не выбирается первый профиль. Реальный Pulsar Pro сохраняет своё поведение.
- [ ] #2 Смена физического положения обновляет данные. Ожидающие действия не попадают в другой профиль. Локальное имя не объявляется записанным в память мыши.
- [ ] #3 Тесты вкладок и игровых профилей покрывают чтение, программную смену при её наличии и модель без поддержки профилей.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
