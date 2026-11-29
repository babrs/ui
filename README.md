# Babrs UI

Библиотека атомарных компонентов Svelte 5, дизайн-токенов и CSS для проектов экосистемы Babrs. Витрина публикуется на GitHub Pages: https://babrs.github.io/ui/

## Подключение

```sh
npm install github:Babrs/ui
```

```js
// src/routes/+layout.svelte — один раз в корне приложения
import 'babrs-ui/styles';
```

```svelte
<script>
	import { Modal, GalleryModal, Icon, toast, stickyDock } from 'babrs-ui';
</script>
```

Кнопки, поля, бейджи, иконки и сообщения чата — это CSS-классы, Svelte-обёртка им не нужна:

```html
<button class="button button_primary">Сохранить</button>
<button class="button button_outline button_icon" aria-label="Настройки">
	<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
</button>
```

Иконки — компонент `Icon` (24px по умолчанию, размер через `size`), внутри кнопки подстраивается сам:

```svelte
<script>
	import { Icon } from 'babrs-ui';
</script>

<Icon name="settings" />
<button class="button button_primary"><Icon name="plus" /> Создать</button>
<button class="button button_outline button_icon" aria-label="Поиск"><Icon name="search" /></button>
```

Полный список подключения, стилей и примеров: https://babrs.github.io/ui/install

Шрифты кита — DM Sans (текст) и Unbounded (заголовки). Без них всё работает, но типографика уходит на системный стек.

### Без сборки

```html
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/index.css" />
```

Работают токены, атомарные классы и темы (`data-theme="dark"` на `<html>`). Svelte-компоненты в этом режиме недоступны.

Подробная инструкция с шагами: https://babrs.github.io/ui/install

## Слои стилей

`reset` → `tokens` → `base` → `components` → `utilities`. Свой CSS пишется без `@layer` и поэтому всегда выше кита — переопределение без `!important`.

## Структура

| Путь | Содержимое |
| :--- | :--- |
| `src/lib/svelte/ui/<Имя>/` | компонент, `index.js`, `<Имя>.schema.json` |
| `src/lib/svelte/attachments/<имя>/` | DOM-attachments: `outsideClick`, `pullDirection`, `stickyDock` |
| `src/lib/js/<имя>/` | чистые утилиты и состояние: `shuffle`, `theme` |
| `src/lib/css/<категория>/<имя>/` | токены, темы, сброс, каркас, атомы |
| `src/routes/` | витрина и документация |

Правила структуры и схем: см. `.ai/architecture/06-atomic-standard.md` и `07-schema-specs.md`.

## Команды

```sh
npm install        # установка и сборка dist (prepare)
npm run dev        # витрина в режиме разработки
npm run build      # статическая витрина в build/ + CSS в build/styles
npm run package    # библиотека в dist/
npm run docs       # пересобрать реестр документации
```

## Публикация

Workflow `.github/workflows/gh-pages.yml` собирает витрину и публикует `build/` на GitHub Pages. CSS кита попадает в `styles/` шагом `postbuild` (`scripts/copy-styles.mjs`), откуда его можно подключить ссылкой.
