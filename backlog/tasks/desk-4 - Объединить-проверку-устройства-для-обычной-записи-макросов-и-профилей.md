---
id: DESK-4
title: Объединить проверку устройства для обычной записи, макросов и профилей
status: To Do
assignee: []
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.007Z'
labels:
  - ulta
  - safety
  - writes
milestone: m-0
dependencies:
  - DESK-2
  - DESK-3
references:
  - gpui/js/native-hid/write.ts
  - gpui/js/generic-write.ts
  - gpui/js/native-hid/hid-open-lock.ts
  - gpui/js/entry.ts
  - gpui/src/app/safety.rs
  - gpui/src/write_safety.rs
  - gpui/src/app/host_reapply.rs
  - mouse-protocol::MP-3
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: bug
ordinal: 4000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
В withClientLocked и callClientMethod есть сходный выбор клиента. Использовать одну проверку выбранного подключения, драйвера и ожидаемой модели с контрактом MP-3. Сохранить withHidOpenLockRetrying, очередь safety.rs и подтверждения write_safety.rs. Включить applyProfile и фоновое применение профилей.

Связанные задачи — mouse-protocol::MP-3.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для выбранной Ulta неверная модель, истёкшая сессия, отказ и тайм-аут дают ноль записей во всех путях. Для частично выполненного набора показан фактический результат и остановлены оставшиеся операции.
- [ ] #2 Тесты обычного поля, writeExtra, macroOp и применения профиля проходят с MP-3. Недостоверное подтверждение не вызывает повторной отправки. При смене устройства устаревшие элементы очереди отбрасываются.
- [ ] #3 Сохранены штатные блокировка, освобождение клиента, обработка очереди и предупреждения для других брендов. Второго менеджера соединений нет.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
