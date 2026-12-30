---
id: DESK-21
title: Проверить локальную сборку, установку и удаление в Linux
status: To Do
assignee: []
created_date: '2026-12-30T08:25:30Z'
updated_date: '2026-12-30T08:37:48Z'
field_updated_at:
  content: '2026-12-30T08:37:48.056Z'
labels:
  - ulta
  - linux
  - packaging
milestone: m-4
dependencies:
  - DESK-1
  - DESK-20
references:
  - .github/workflows/release.yml
  - install-linux.sh
  - gpui/build.rs
  - package.json
  - gpui/src/hid_access.rs
  - gpui/tests/bundle.rs
  - mouse-protocol::MP-16
documentation:
  - .::doc-1
  - .::doc-2
decisions:
  - .::decision-1
  - .::decision-2
priority: medium
type: task
ordinal: 21000
workflow_history:
  - at: '2026-12-30T08:25:30Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Использовать существующую сборку из release.yml, gpui/build.rs и install-linux.sh. Локально проверить итоговый пакет на паре ревизий из MP-16 и DESK-20. Не публиковать релиз и не вводить отдельный установщик Ulta.

Связанные задачи — mouse-protocol::MP-16.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Чистая сборка воспроизводится по записанным шагам и использует проверенный пакет протокола без случайной зависимости от локальной ссылки. Указаны ревизии, версии и контрольная сумма артефакта.
- [ ] #2 В изолированной среде Manjaro проверены запуск без root, доступ к мыши, повторное подключение и сценарии Wayland и X11. Для недоступных сеансов указано, что осталось проверить.
- [ ] #3 Проверены обновление и удаление, сохранность пользовательских данных и судьба правил доступа. Инструкция описывает откат и известные ограничения.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Указаны переиспользованные функции, классы или тесты. Новые элементы обоснованы, параллельных реализаций одной операции нет.
- [ ] #2 Зафиксированы проверки и ограничения по doc-2. Для крупного изменения приложены выводы ревью до кода, независимой проверки и приёмки по критериям.
<!-- DOD:END -->
