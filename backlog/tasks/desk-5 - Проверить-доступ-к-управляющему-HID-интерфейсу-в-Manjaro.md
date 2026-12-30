---
id: DESK-5
title: Проверить доступ к управляющему HID-интерфейсу в Manjaro
status: Done
assignee:
  - '@orchestrator'
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T09:13:21Z'
field_updated_at:
  status: '2026-12-30T09:13:21.577Z'
  assignee: '2026-12-30T09:02:36.583Z'
  content: '2026-12-30T09:13:21.577Z'
labels:
  - ulta
  - linux
  - udev
milestone: m-0
dependencies:
  - DESK-1
references:
  - gpui/src/hid_access.rs
  - install-linux.sh
  - crates/openmouse-hid/src/lib.rs
  - crates/openmouse-hid/src/hid_descriptor.rs
documentation:
  - .::doc-1
  - .::doc-2
  - .::doc-4
decisions:
  - .::decision-1
  - .::decision-2
modified_files:
  - gpui/src/hid_access.rs
priority: high
type: task
ordinal: 5000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
  - at: '2026-12-30T09:02:36Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T09:13:21Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3], dod: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Сверить диагностику blocked_devices, генератор rule_for, проверку дескриптора и install-linux.sh. Для приёмника 25a7:fa7c исследовать интерфейс 01 с Feature 8 и Input 9. Изменять штатное правило только при воспроизведённой проблеме.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Обычный пользователь активного сеанса может открыть нужный канал или получает точную диагностику. Проверены отсутствие прав и восстановление после переподключения.
- [x] #2 Для базовой настройки Ulta не требуется запускать Desktop от root, предоставлять всем доступ к hidraw, открывать клавиатурный ввод или включать uinput. Документированы фактические права и ограничения.
- [x] #3 Если изменились правила, установщик и приложение остаются согласованы. Пройдены the_installer_writes_the_same_rule_and_helpers и связанные проверки uaccess. Описан откат.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [x] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. @orchestrator сверяет пассивные данные sysfs, режимы, ACL, uaccess и механизм диагностики Desktop. Реальные узлы не открывать, правила не устанавливать.
2. После ревью @architect и @performance проверить имеющиеся Rust-код и helper на подставной структуре sysfs с двумя интерфейсами. Воспроизвести EACCES, исчезновение и восстановление доступа. Определить границы доступа к клавиатуре и uinput. Штатные правила менять только при воспроизведённой проблеме.
3. @qa и @reviewer сверят проверки штатного установщика и прав сеанса, ограничения и описание отката. Разделить наблюдения на хосте и имитацию переподключения.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Приёмка @orchestrator. Manjaro Linux 6.18.68, Wayland, активный пользователь seat0. Desktop a1bfca4809f3 и mouse-protocol 76b1b2629728 с локальными изменениями. До кода @architect сверил blocked_devices, доступ через hidraw, объединение коллекций и правило обеих точек установки. @performance проверил классификацию составного USB-устройства за один проход без постоянного кэша и опроса HID.
1. Реальный приёмник 25a7:fa7c совпал с docs/fixtures/25a7-fa7c.json через python3 tools/usb_snapshot.py. Статус udev, stat, getfacl и проверка прав на хосте — IF00 hidraw0 и IF01 hidraw1, владелец root, режим 0600, нет ACL пользователя. У IF01 нет uaccess, файлы OpenMouse отсутствуют. Для IF01 отказ ожидаем. @developer выделил из blocked_devices вызов blocked_hidraw с подменяемым каталогом и проверкой прав, сохранив штатный accessible. Тест a_receiver_can_have_a_blocked_control_node_beside_an_accessible_pointer видит закрытый IF01 при доступном указателе, исчезновение, новый номер и снятие отказа. Восстановление проверено на макете sysfs.
2. parse_report_descriptor применён к обоим сохранённым дескрипторам. Только IF01 содержит Feature 8 и Input 9, по 16 байт. На том же узле физически есть Keyboard 1. Уровень ACL охватывает узел целиком. Для настройки нет зависимости от evdev, системных макросов, uinput, запуска Desktop от root или режима 0666. Штатный комплект правил шире этого минимума.
3. Команды диагностики, ограничения и откат в doc-4. До изменения 9 тестов hid_access, после 10 из 10, включая the_installer_writes_the_same_rule_and_helpers и the_rule_grants_the_seat_with_logind_and_the_owner_without. Отдельно 4 из 4 hid_descriptor. Для cargo --locked --offline использованы временные копии lock по doc-3 и DESK-23. @qa проверил штатные скрипты на обеих коллекциях, отсутствие подходящих коллекций и позднее появление IF00. @reviewer принял, расхождений установщика и приложения нет.
Граница проверки — пассивная диагностика радиоадаптера и имитатор. Не открывали физические HID, не проверяли реальное переподключение с выдачей ACL. Правила udev, группы и систему не меняли. Саму мышь по радио и USB-C, X11, работу окна и установку не проверяли. Доступ к мыши предстоит подтвердить в DESK-6.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Установлена причина недоступности IF01 в Manjaro. На хосте нет прав на управляющий узел. Тест штатной диагностики проходит при перенумерации и восстановлении доступа в имитации. В doc-4 записаны реальные права, ограничения и откат. Установщик и правила не менялись.
<!-- SECTION:FINAL_SUMMARY:END -->
