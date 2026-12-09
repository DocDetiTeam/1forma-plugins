<!-- Сгенерировано scripts/plugins_sync.py — не править: правки потеряются. Всё в этом репозитории сгенерировано. -->

# Плагины 1Forma для ИИ-клиентов

Плагины подключают MCP-сервер платформы «Первая Форма» (1Forma) `https://mcp-1forma.24flowbot.ru/mcp` с входом по OAuth и добавляют правила работы и готовые сценарии (skills). Версия плагинов: 2.7.3.

| Плагин | Для кого | Что внутри |
| --- | --- | --- |
| `1forma` | сотрудники 1Forma | tools для учётной записи без прав администратора, сценарии и правила |
| `1forma-admin` | администраторы 1Forma | все tools сервера, сценарии обследования и изменения процессов |

Плагин выбирает только состав правил и сценариев; права определяет сервер по вашей учётной записи.

Поддержаны Claude Code, OpenAI Codex, GitHub Copilot CLI и VS Code, Cursor (Grok Build), Antigravity, Gemini CLI, OpenCode и DeepSeek Harness; клиент только с форматом Agent Plugins 1.0 — см. ниже. Команды ниже — для плагина `1forma`; для администратора замените имя на `1forma-admin`.

## Установка

Репозиторий: https://github.com/DocDetiTeam/1forma-plugins. Сервер — `https://mcp-1forma.24flowbot.ru/mcp`, вход по OAuth: пароль вводится на странице сервера в браузере, в
плагине его нет.

### Claude Code

```bash
claude plugin marketplace add DocDetiTeam/1forma-plugins
claude plugin install 1forma@1forma
```

Вход: в сессии `/mcp` → `plugin:1forma:1forma` → Authenticate. Скиллы — `/1forma:<имя>`.

### OpenAI Codex (CLI)

```bash
codex plugin marketplace add DocDetiTeam/1forma-plugins
codex plugin add 1forma@1forma
codex mcp login 1forma
```

Codex берёт плагин из `.codex-plugin/`: видны все tools сервера. Подтверждение записей — настройка пользователя, не
плагина: добавьте в `~/.codex/config.toml`

```toml
[plugins."1forma@1forma".mcp_servers.1forma]
default_tools_approval_mode = "writes"
```

### GitHub Copilot CLI и VS Code

```bash
copilot plugin marketplace add DocDetiTeam/1forma-plugins
copilot plugin install 1forma@1forma
```

VS Code: в настройке `chat.plugins.marketplaces` добавьте `DocDetiTeam/1forma-plugins` и установите плагин командой «Chat: Install Plugin
from Source». Вход — действие Authenticate у сервера `1forma`.

### Cursor (Grok Build)

Для команды: Dashboard → Plugins → «Import from a repository» → https://github.com/DocDetiTeam/1forma-plugins. Локально: скопируйте папку `1forma` в
`~/.cursor/plugins/local/1forma`. Grok Build в терминале читает маркетплейс Claude Code из этого репозитория сам.

### Antigravity (`agy`)

```bash
git clone https://github.com/DocDetiTeam/1forma-plugins.git
agy plugin install ./1forma-plugins/1forma
```

### Gemini CLI

Расширению нужен файл `gemini-extension.json` в корне установленной папки, поэтому ставьте из клона:

```bash
git clone https://github.com/DocDetiTeam/1forma-plugins.git
gemini extensions install ./1forma-plugins/1forma
```

### OpenCode

```bash
opencode plugin add 'github:DocDetiTeam/1forma-plugins::path:1forma/opencode'
```

Или локально: путь к папке `1forma/opencode` клона в массив `plugins` файла `opencode.jsonc`.

### DeepSeek Harness

Папка `1forma/deepseek-harness` — пакет только с настройкой (`cordis.patch.yml`): подключает сервер `1forma` с
входом по OAuth. Установка — через менеджер плагинов DeepSeek Harness по пути к папке.

### Другие клиенты, читающие Agent Plugins 1.0

Корневой `plugin.json` — без `$schema` (иначе Codex прячет большую часть tools сервера), поэтому клиент Agent Plugins
1.0 может не опознать плагин как Agent Plugin. `mcp.json` в формате https://agent-plugins.org остаётся для клиентов,
которые его читают: добавьте маркетплейс или папку плагина способом своего клиента.

## Вход по заголовкам

Плагины подключают сервер только по OAuth и не хранят логин и пароль. Если клиент не умеет OAuth или вход не проходит,
используйте документ набора подключения «Подключение вручную» (`connect-manually.md`): его выдаёт тот, кто выдал
набор, или сервер по просьбе «Настрой проект».

## Лицензия

См. файл LICENSE.
