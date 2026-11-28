/**
 * Фрагменты кода для страниц архитектуры и песочницы.
 * Вынесены в JS-модуль: внутри <script> Svelte-файла нельзя писать закрывающий тег скрипта,
 * а здесь строки безопасны и их удобно переиспользовать.
 */

/** Структура репозитория по атомной архитектуре. */
export const folderTree = `src/
├── lib/
│   ├── css/                 ← слой стилей: reset → tokens → base → components → utilities
│   │   ├── tokens/coreTokens/coreTokens.css
│   │   └── components/buttons.css      ← атомы: .button, .button_primary, ...
│   ├── js/                  ← чистые модули без разметки (shuffle, theme)
│   ├── svelte/
│   │   ├── attachments/     ← {@attach ...}: поведение без обёртки
│   │   └── ui/ButtonGroup/  ← молекула: компонент + groupItems.js + schema
│   └── docs/                ← данные документации и песочница
└── routes/                  ← страницы сайта; сюда не попадает библиотека`;

/** Атом: кнопка без Svelte-обёртки. Так стоит писать по умолчанию. */
export const atomButton = `<div class="flex flex-wrap gap-2">
  <button class="button button_primary">Сохранить</button>
  <button class="button button_outline">Отмена</button>
  <a class="button button_ghost button_sm" href="#">Ссылка-кнопка</a>
</div>`;

/** Компонент группы: сам задаёт класс кнопкам, а своими стилями переопределяет нужное. */
export const groupConsumer = `<script>
  import ButtonGroup from '$lib/svelte/ui/ButtonGroup/ButtonGroup.svelte';
</script>

<ButtonGroup variant="outline" label="Период">
  <button>День</button>
  <button>Неделя</button>
  <button>Месяц</button>
</ButtonGroup>`;

/** Пример переопределения: стили группы не трогают глобальный .button. */
export const groupOverride = `.button-group {
  display: inline-flex;
}

/* переопределяем только внутри группы: склеиваем границы */
.button-group > .button {
  border-radius: 0;
  margin-inline-start: -2px;
}

.button-group > .button:first-child {
  border-radius: var(--radius-md) 0 0 var(--radius-md);
  margin-inline-start: 0;
}`;

/** Пример для песочницы на странице «Песочница». */
export const playgroundDemo = `<script>
  import { Badge, toast } from '$lib/index.js';
  let count = $state(0);
</script>

<div class="stack">
  <p>Счётчик: <Badge tone="primary" dot>{count}</Badge></p>
  <button class="button button_primary" onclick={() => count++}>+1</button>
  <button class="button button_outline" onclick={() => toast.success('Готово', 'Из песочницы')}>
    Тост
  </button>
</div>

<style>
  .stack {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }
</style>`;

/** Пример без Svelte: просто HTML с классами. */
export const htmlDemo = `<div class="stack">
  <button class="button button_primary">Основная</button>
  <button class="button button_secondary">Вторичная</button>
  <button class="button button_danger button_sm">Удалить</button>
</div>

<style>
  .stack { display: flex; flex-wrap: wrap; gap: 12px; padding: 16px; }
</style>`;
