---
name: survey-category
description: "Обследовать категорию. Только чтение: поля и форма, маршрут, автоматизация, права и связи категории; итог — сводка и вопросы. Нужны права администратора 1Forma."
disable-model-invocation: true
---

<!-- Сгенерировано scripts/plugins_sync.py из src/oneforma_mcp/prompts/survey_category.md — не править: правки потеряются. -->

# Обследовать категорию

Сценарий сервера 1Forma (prompt `survey_category`). Его запускает пользователь своей просьбой (в Claude Code — командой `/1forma-admin:survey-category`): сам не начинай. Tools — сервера MCP `1forma`.

Аргументы: спроси у пользователя то, чего он не назвал, и подставь значения вместо `{имя}` в тексте ниже.

- `subcat_id` (обязательный) — ID категории (подкатегории), число, не ID раздела.
- `focus` (необязательный; по умолчанию all; значения: all, form, route, automation, access, links) — Что обследовать: all — всё (по умолчанию), form — поля и форма, route — маршрут, automation — Smart и подписи, access — права групп, links — связи с другими категориями.

---

Обследуй категорию {subcat_id} «Первой Формы». Фокус: {focus}. Только чтение: ничего не создавай, не меняй и не выполняй.

Ресурсы-справка (главное — в тексте ниже): `oneforma://guide/platform` (термины), `oneforma://instance/facts` (задержки и кэши).

Порядок (если фокус не `all`, шаги вне фокуса пропусти):
1. `admin_subcategories_admin_tree()` — найди категорию {subcat_id} и её раздел. Раздел (`category_id`) и категория (`subcat_id`) — разные сущности: если {subcat_id} оказался разделом или не найден, остановись и спроси.
2. `admin_subcategory_settings_get(subcat_id={subcat_id})` — основные настройки.
3. Форма (`form`): `admin_extparams_in_subcat_list(subcat_id={subcat_id})`, затем `admin_extparam_block_layout_summary(subcat_id={subcat_id})` — поля, блоки, видимость.
4. Маршрут (`route`): `subcategory_states(subcat_id={subcat_id})` и `admin_subcategory_steps_admin_list(subcat_id={subcat_id})` — состояния и переходы с ID; для каждого перехода — `admin_route_subtask(action="list", step_id)` (подзадачи, которые создаёт переход).
5. Автоматизация (`automation`): для каждого перехода — `admin_step_automation_summary(subcat_id={subcat_id}, step_id)` (Smart, подписи, обязательные поля, ограничения); Smart на событиях категории — `admin_smart_packs_on_events_list(subcat_id={subcat_id})`.
6. Связи (`links`): `admin_extparam_lookup_subcats_for_subcategory(subcat_id={subcat_id})` — какие категории ссылаются на эту через Lookup; подзадачи шага 4 — исходящие связи.
7. Доступ (`access`): `admin_entity_permissions_get(entity_type="Subcategory", entity_id={subcat_id})` — права групп на категорию.

Большой ответ (форма большой категории) клиент может сохранить в файл — разбирай файл, повторно не вызывай.

Нельзя: вызывать tools, которые создают, меняют, применяют или выполняют код (в том числе SQL); угадывать ID; делать выводы по одному названию — названия категорий и полей не уникальны.

Выдай пользователю:
- сводку: поля и форма, маршрут (состояния и переходы с ID), автоматизация, доступ;
- входящие и исходящие связи с другими категориями;
- что прочитать не удалось и почему (ошибка и её `hint`);
- вопросы, без ответа на которые нельзя проектировать изменение.
