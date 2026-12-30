---
id: DESK-6
title: Проверить реальную Ulta в Manjaro в режиме чтения
status: To Do
assignee: []
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T08:37:47Z'
field_updated_at:
  content: '2026-12-30T08:37:47.128Z'
labels:
  - ulta
  - manjaro
  - read-only
milestone: m-0
dependencies:
  - DESK-3
  - DESK-4
  - DESK-5
references:
  - gpui/js/native-hid/scan.ts
  - gpui/src/app/device_io.rs
  - gpui/src/app/battery.rs
  - gpui/src/app/device_state.rs
  - gpui/src/app/reconnect.rs
  - gpui/src/app/host_reapply.rs
  - mouse-protocol::MP-2
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: task
ordinal: 6000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
После MP-2 и проверки путей записи на имитаторе провести отдельную сессию чтения с согласия владельца. Отключить автоматическое применение настроек. Использовать существующие поиск, readStatus и отображение батареи. Радиоприёмник и USB-C проверять независимо.

Связанные задачи — mouse-protocol::MP-2.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Для каждого доступного подключения записаны фактические VID/PID, интерфейс, версия, CID/MID и источник. 25a7:fa7b по кабелю и 08:07 считаются ожиданиями до проверки.
- [ ] #2 Сняты доступные значения заряда, профиля, DPI, частоты и света. Для трёх положений переключателя отмечены наблюдения или причина пропуска. Сон, пробуждение и отключение не подменяются фиктивными значениями.
- [ ] #3 В журнале нет команд записи 0x07 и содержимого пользовательского ввода. При несовпадении модели зафиксирована остановка. DESK-7 разрешена только для подтверждённого подключения.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
