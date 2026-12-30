---
id: DESK-1
title: Собрать Desktop с локальным пакетом mouse-protocol
status: Done
assignee:
  - '@orchestrator'
created_date: '2026-12-30T08:24:12Z'
updated_date: '2026-12-30T08:51:41Z'
field_updated_at:
  status: '2026-12-30T08:51:41.149Z'
  assignee: '2026-12-30T08:41:47.603Z'
  content: '2026-12-30T08:51:41.149Z'
labels:
  - ulta
  - build
  - integration
milestone: m-0
dependencies: []
references:
  - package.json
  - gpui/build.rs
  - gpui/tests/bundle.rs
  - mouse-protocol::MP-1
  - DESK-23
documentation:
  - .::doc-1
  - .::doc-2
  - .::doc-3
decisions:
  - .::decision-1
  - .::decision-2
priority: high
type: chore
ordinal: 1000
workflow_history:
  - at: '2026-12-30T08:24:12Z'
    status: To Do
  - at: '2026-12-30T08:41:47Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T08:51:41Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3], dod: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать порядок из mouse-protocol/CONTRIBUTING.md и сборку QuickJS в gpui/build.rs. Сохранить зависимость проекта от @openmouse/protocol. Для проверки взять две соседние рабочие копии и записать исходные результаты до изменения кода.

Связанные задачи — mouse-protocol::MP-1.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 В mouse-protocol выполнены npm ci и npm run check. В Desktop после npm ci локальная сборка подключена через npm install --no-save --package-lock=false ../mouse-protocol. Проверены разрешённый путь пакета и ревизии обоих репозиториев.
- [x] #2 Зафиксированы результаты npm run typecheck и cargo test --manifest-path gpui/Cargo.toml --test bundle --test candidates --test tabs --test stages. Проверена пересборка после изменения dist.
- [x] #3 Описан возврат к штатной версии через npm ci. Манифесты и файлы блокировки не меняются ради локального подключения, исходники драйвера не копируются.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [x] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. @orchestrator ведёт DESK-1 как разработчик. Параллельно с MP-1 подготовить зависимости обоих форков. @architect проследил путь от node_modules через gpui/build.rs и esbuild до QuickJS. @performance отметил, что prepare и check обновляют dist, а одинаковый bundle.js не перезаписывается.
2. После базового прогона подключить собранный соседний пакет без изменения манифестов и lock-файлов. Проверить реальный путь импорта, typecheck и четыре тестовые цели Cargo с подменой устройств.
3. Сравнить тёплый запуск Cargo с повторным после обновления dist и проверить журнал сборки. Описать команды, ограничения и возврат к npm ci. @qa проверяет независимо, @reviewer перепроверяет результат.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
В исходной ревизии gpui/Cargo.lock указывает версию самого openmouse-gpui 1.9.1 вместо 1.10.1 в Cargo.toml. Временная копия для Cargo 1.99.1 позволяет воспроизвести сборку, не меняя отслеживаемый файл. В diff копии только версия корневого пакета.

Приёмка DESK-1, 30.12.2026. Manjaro x86_64, Node 22.23.5, npm 12.2.3, rustc и Cargo 1.99.1. Ревизии Desktop a1bfca4809f3cb703c6b8e07ee997610773d150e и mouse-protocol 76b1b2629728c3ba5368e35231133aa1ac1b6153. После MP-1 изменены только тестовые файлы библиотеки. Порядок повтора сохранён в общем doc-3.

1. В обоих проектах прошёл npm ci. Исходный npm run check библиотеки прошёл 4880/4880 и npm pack --dry-run. Подключение через npm install --no-save --package-lock=false ../mouse-protocol --ignore-scripts --no-audit --no-fund. Реальный путь node_modules/@openmouse/protocol совпал с соседним mouse-protocol (0.1.0). import.meta.resolve для драйвера Areson вернул именно его dist/drivers/pulsar/pulsar-areson-hid.js.
2. npm run typecheck и cargo test --manifest-path gpui/Cargo.toml --test bundle --test candidates --test tabs --test stages --locked --offline прошли на обеих версиях. В каждом прогоне 1 + 6 + 9 + 1 = 17 тестов. После повторного подключения и пересборки библиотеки финальный прогон также дал 17/17. В холодном прогоне со штатным пакетом сборка и тесты заняли около 147 с. На прогретой сборке с локальным пакетом первый прогон занял 20,6 с. Эти времена при разной нагрузке не сравниваем как скорость пакетов.
3. Контрольный cargo test --test bundle -vv в gpui показал Fresh openmouse-gpui. После touch -c существующего dist/drivers/pulsar/pulsar-areson-hid.js появился Dirty по ../node_modules/@openmouse/protocol/dist, повторно запущен build-script-build. Тест QuickJS прошёл. SHA-256 локального bundle.js до и после совпал (5ba9708d3b0c5dc2df711e3d78edea69de5e49d252fa0c406344f490d93cfd29). Меняли время файла, содержимое не меняли.
4. npm ci вернул штатную 0.95.0. Затем снова подключена локальная сборка. npm при установке ссылки понадобились метаданные реестра. SHA-256 обоих package.json, обоих package-lock.json, gpui/Cargo.toml и gpui/Cargo.lock совпадают с исходными. Повторно использованы штатные механизм подключения пакета, build.rs и js/build.mjs. Исходники драйвера не копировались.

@orchestrator выполнил сборки. @qa независимо сверил разрешение модуля и журналы Cargo. @reviewer сверил результаты и указал на ограничение проверки через touch после возврата к реестру. В doc-3 правка проверена повторно. Для DESK-23 использовали временную копию через CARGO_RESOLVER_LOCKFILE_PATH с единственной разницей в версии openmouse-gpui. Сохранились предупреждения Rust о неиспользуемом коде и ограничение записи статистики кэша в песочнице. Запускались тесты с подменой хоста, без GUI, радио, USB-C и команд реальному устройству.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Подтверждены локальный импорт, встроенный пакет GPUI, пересборка и возврат к 0.95.0. TypeScript и 17 тестов Rust прошли. Desktop оставлен на локальном пакете. Инструкция в doc-3, расхождение штатного Cargo.lock отдельно в DESK-23. Аппаратные проверки не проводились.
<!-- SECTION:FINAL_SUMMARY:END -->
