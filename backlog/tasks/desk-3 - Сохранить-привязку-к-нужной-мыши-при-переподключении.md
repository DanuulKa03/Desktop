---
id: DESK-3
title: Сохранить привязку к нужной мыши при переподключении
status: To Do
assignee: []
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T08:37:46Z'
field_updated_at:
  content: '2026-12-30T08:37:46.946Z'
labels:
  - ulta
  - hid
  - reconnect
milestone: m-0
dependencies:
  - DESK-2
references:
  - crates/openmouse-hid/src/lib.rs
  - crates/openmouse-hid/src/hid_descriptor.rs
  - gpui/js/native-hid/scan.ts
  - gpui/src/app/mouse_twins.rs
  - gpui/src/app/reconnect.rs
  - gpui/tests/candidates.rs
  - mouse-protocol::MP-3
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: bug
ordinal: 3000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Проверить hid_list_interfaces, interface_collections, bind_family_keys и сопоставление same_mouse по unit_id. У Ulta нет надёжного уникального серийного номера на каждом пути. Уточнить имеющиеся правила группировки и повторной идентификации с учётом MP-3.

Связанные задачи — mouse-protocol::MP-3.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 При одном приёмнике интерфейсы ввода и управления не дают лишних карточек. Два одинаковых приёмника не сливаются. Поддерживаемые составные устройства Logitech не меняют поведение.
- [ ] #2 После замены устройства, смены пути или повторного подключения без уникального идентификатора старый выбор не разрешает запись до повторной проверки.
- [ ] #3 Тесты покрывают совпадающий VID/PID с другой моделью и отключение во время поиска. В неоднозначном случае пользователь видит причину и может выбрать устройство заново.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
