---
id: DESK-23
title: Согласовать версию openmouse-gpui в Cargo.lock с Cargo.toml
status: To Do
assignee: []
created_date: '2026-12-30T08:44:36Z'
updated_date: '2026-12-30T09:10:51Z'
field_updated_at:
  content: '2026-12-30T09:10:51.445Z'
labels:
  - ulta
  - build
  - cargo
milestone: m-0
dependencies: []
references:
  - gpui/Cargo.toml
  - gpui/Cargo.lock
  - DESK-1
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: bug
ordinal: 23000
workflow_history:
  - at: '2026-12-30T08:44:36Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
В ходе DESK-1 в Desktop a1bfca48 обнаружен рассинхрон. В gpui/Cargo.toml версия openmouse-gpui равна 1.10.1, в gpui/Cargo.lock осталась 1.9.1. Из Desktop на Linux с Cargo 1.99.1 запустить cargo fetch --manifest-path gpui/Cargo.toml --locked --target x86_64-unknown-linux-gnu. Ожидается разрешение зависимостей без изменений. Получен отказ cannot update the lock file. Для DESK-1 использована временная копия с одной изменённой строкой. Штатные файлы форка не менялись.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 На чистой копии fetch с --locked проходит без переменной CARGO_RESOLVER_LOCKFILE_PATH. Версия openmouse-gpui согласована в обоих файлах.
- [ ] #2 Проверка с cargo test --manifest-path gpui/Cargo.toml --locked --test bundle проходит после npm ci и не изменяет отслеживаемые файлы.
- [ ] #3 Изменение не обновляет сторонние зависимости. Указаны команды и результат до и после исправления.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Использованы штатные механизмы Cargo без копий сборочной логики.
- [ ] #2 Результат и границы проверки отражены по doc-2.
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Наблюдение DESK-5 по сходной причине, без изменения объёма задачи. Для автономных тестов crates/openmouse-hid через cargo test --manifest-path crates/openmouse-hid/Cargo.toml --locked --offline --lib hid_descriptor:: тоже требуется согласованный lock. Собственная версия крейта в Cargo.lock равна 0.0.29, в Cargo.toml равна 0.0.1. Временная копия с изменением одной версии позволила выполнить 4 теста. Отслеживаемые файлы оставлены без изменений.
<!-- SECTION:NOTES:END -->
