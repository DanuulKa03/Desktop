---
id: DESK-2
title: Воспроизвести путь от поиска Ulta до записи на новом клиенте
status: Done
assignee:
  - '@orchestrator'
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T09:19:52Z'
field_updated_at:
  status: '2026-12-30T09:19:52.096Z'
  assignee: '2026-12-30T09:02:36.522Z'
  content: '2026-12-30T09:19:52.096Z'
labels:
  - ulta
  - hid
  - tests
milestone: m-0
dependencies:
  - DESK-1
references:
  - gpui/js/attackshark-dpi.test.ts
  - gpui/tests/candidates.rs
  - gpui/tests/tabs.rs
  - gpui/js/native-hid/brands.ts
  - gpui/js/native-hid/scan.ts
  - gpui/js/native-hid/tauri-hid-device.ts
  - mouse-protocol::MP-1
  - mouse-protocol::MP-2
documentation:
  - .::doc-1
  - .::doc-2
  - .::doc-4
decisions:
  - .::decision-1
  - .::decision-2
modified_files:
  - gpui/js/areson-ulta.test.ts
priority: high
type: task
ordinal: 2000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
  - at: '2026-12-30T09:02:36Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T09:19:52Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3], dod: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Переиспользовать подмену __host из attackshark-dpi.test.ts, поиск кандидатов, настоящий клиент Areson и тесты GPUI. Сопоставить данные MP-1 и MP-2 с пассивным снимком docs/fixtures/25a7-fa7c.json в корне. Не подменять сам выбор драйвера.

Связанные задачи — mouse-protocol::MP-1, mouse-protocol::MP-2.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Проверен путь поиск → чтение → закрытие → новое открытие → вызов записи на имитаторе без системного HID. Синтетический ответ 08:07 отделён от реального дескриптора.
- [x] #2 Тест показывает исходные результаты для 1600 и 26 000 DPI, RGB и 500 Гц, считает команды 0x07. Включены чужой ответ, тайм-аут и совпадающий дескриптор Edge.
- [x] #3 Записана отдельная команда выполнения теста TypeScript и результат тестов candidates и tabs. Одного запуска typecheck недостаточно.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [x] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. @architect и @performance сверили цепочку listCandidateInterfaces → connectToInterface → открытие клиента для операции через native-hid/write. Подменять только __host, отслеживать открытие, закрытие и команды. Сверить дескриптор с пассивным снимком.
2. @developer Desktop воспроизводит на имитаторе 1600 и 26 000 DPI, RGB и 500 Гц, смену ответа и молчание. Зафиксировать исходное поведение отдельно от целевой защиты MP-3 и DESK-4. Не дублировать драйвер.
3. @qa и @reviewer проверят фактический выбор кандидата и счётчики. Повторить с локальной библиотекой, npm run typecheck, candidates и tabs. Системный HID не использовать.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Независимое наблюдение по дополнительной проверке очереди, вне изменений Ulta. В двух запусках cargo test --manifest-path gpui/Cargo.toml --locked --lib -- app::safety:: write_safety:: app::device_io:: app::reconnect:: app::profile_ui:: один прогон 67/67, другой 66/67. Проверка failures_are_described_plainly в src/write_safety.rs:202 ожидала английское сообщение и получила немецкое. Рядом restoring_the_fn_keys_does_not_sound_like_a_full_reset временно выбирает German через language_test_guard. Для изоляции повторить последовательно. В коде Ulta язык не менялся.

Приёмка @orchestrator. Desktop a1bfca4809f3 и mouse-protocol 76b1b2629728 с локальными изменениями. Ссылка node_modules/@openmouse/protocol ведёт в ../mouse-protocol. До кода @architect проверил владение выбором драйвера, @performance проследил два открытия и задержку при молчащем приёмнике. @developer переиспользовал подход attackshark-dpi.test.ts, listCandidateInterfaces, connectToInterface, setDpi, setLighting, setPollingRate и isHidOpenLocked, штатные кодеки и константы Pulsar и Fallen. В новом тесте только подмена __host, память и журнал вызовов, второго клиента и второго поиска нет.
1. Подстановка двух управляющих коллекций IF01 из снимка 25a7:fa7c даёт одного кандидата Pulsar. Синтетический 08:07 из Cfg.ini даёт Ulta. Вариант 7d:3e подтверждает, что общий дескриптор Edge и Ulta не определяет модель. Настоящий код Edge неизвестен. На стенде 30 команд чтения статуса, 0 записей, исходно 800 DPI и 1000 Гц. Проверены закрытие, повторное открытие, удаление слушателей и освобождение блокировки.
2. Воспроизведено до и после MP-2. На втором клиенте 1600 DPI → 03 08 07 08 03 без идентификации, одна 07. 26 000 DPI и RGB отклонены без команд. 500 Гц с ответом Ulta и с ответом Lamzu → 01 03 07 08 03, при молчании → 01 01 03 07 08 03. Тест указывает на известные дефекты MP-3, MP-4, MP-5 и DESK-4. Задача фиксирует исходное поведение. Пока защита от другой модели не реализована.
3. Команда отдельного теста в Desktop и сценарии для следующей сессии в doc-4. `set -o pipefail; ./node_modules/.bin/esbuild gpui/js/areson-ulta.test.ts --bundle --platform=node --format=cjs --keep-names --alias:@tauri-apps/api/core=./gpui/js/shims/tauri-core.ts --alias:@tauri-apps/api/event=./gpui/js/shims/tauri-event.ts | node`. Пройдены 7 из 7 и npm run typecheck. Тесты исключены из tsconfig, поэтому дополнительно проверены компилятором вместе с новым файлом и типами Node соседней библиотеки. 0 диагностик. Cargo по doc-3, временный lock, bundle 1/1, candidates 6/6, tabs 9/9, stages 1/1. Отдельный запуск Rust для очереди, переподключения, профилей и сообщений — 67/67 с --test-threads=1. Указанный выше конфликт языка в параллельном прогоне не исправлялся.
@reviewer принял сценарии и проверил типы. @qa проверил сборку GPUI через __api.write и __api.applyProfile, включая паузу 40 мс до открытия, замену A на B, три синтетических банка настроек и старые ответы. Ошибки выбора, границы имитации и шаги повтора приведены в doc-4. Реальное окно, аппаратный переключатель, радио и USB-C не проверялись. В систему команды HID не поступали.
Замеры @qa на собранном bundle.js d097cb1c и pulsar-hid.js cc207b9a. При подмене подключения с задержкой 40 мс настройка 1600 ушла на B за 50,47 мс вручную и 55,90 мс через профиль. В паре ручной и фоновой операций второе открытие на 301,83 мс, итог 1200 за 310,62 мс. После явного выбора B c третьим банком одиночная запись с чтением результата заняла 12,30 и 17,04 мс соответственно. При разрыве связи после 07 на трёх банках в двух режимах 6/6 отказов с исходной причиной за 1207–1213 мс, без повтора. Следующее чтение вернуло 1600 только на изменённом банке. Все цифры получены на имитаторе. Ошибки выбора воспроизведены на JS API с памятью двух устройств, переносить вывод о подмене ответов на физический транспорт пока нельзя.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Добавлены семь тестов GPUI от выбора кандидата до записи через новый клиент. Сохранены исходные журналы и команды повторной проверки в doc-4. На имитаторе подтверждены риски записи в заменённое устройство и другой профиль. Приёмка DESK-2 означает воспроизведение проблемы. До работы с мышью нужны MP-3, DESK-3 и DESK-4.
<!-- SECTION:FINAL_SUMMARY:END -->
