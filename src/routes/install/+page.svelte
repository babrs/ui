<script>
	import { base } from '$app/paths';
	import CodeBlock from '../__components/CodeBlock/CodeBlock.svelte';
	import Playground from '../__components/Playground/Playground.svelte';

	const installCode = `npm install github:Babrs/ui`;

	const stylesCode = `// src/routes/+layout.svelte
<script>
	import 'babrs-ui/styles';
	// дальше — свои глобальные стили, они окажутся выше слоёв кита
<\/script>`;

	const fontsCode = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
	href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Unbounded:wght@400;500;600;700;800&display=swap"
	rel="stylesheet"
/>`;

	const themeCode = `import { theme } from 'babrs-ui';

// клиент: читает localStorage и пишет data-theme на <html>
onMount(() => theme.init());

// переключение — из любого места UI
theme.set('dark'); // 'light' | 'dark' | 'system'`;

	const componentsCode = `import { Modal, Dropdown, Chat, Icon, toast, outsideClick } from 'babrs-ui';

<Modal open={open} title="Настройки" onclose={close}>...</Modal>

<div class="menu" {@attach outsideClick({ onoutside: () => (open = false) })}>...</div>`;

	const iconsCode = `<script>
	import { Icon } from 'babrs-ui';
<\/script>

<Icon name="settings" />                 <!-- 24px по умолчанию -->
<Icon name="search" size={16} />         <!-- явный размер -->

<button class="button button_primary">
	<Icon name="plus" />
	Создать
</button>

<button class="button button_outline button_icon" aria-label="Поиск">
	<Icon name="search" />
</button>`;

	const atomsCode = `<button class="button button_primary">Сохранить</button>
<button class="button button_outline button_icon" aria-label="Удалить">
	<svg class="icon" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>
</button>
<input class="input" placeholder="you@example.com" />`;

	const cdnCode = `<link rel="stylesheet" href="https://babrs.github.io/ui/styles/index.css" />`;

	const categoriesCode = `// по категориям — каждая точка отдельно
import { Modal, Chat, Icon } from 'babrs-ui/ui';
import { outsideClick } from 'babrs-ui/attachments';
import shuffle from 'babrs-ui/js/shuffle';

// или всё сразу из одной точки
import { Modal, outsideClick } from 'babrs-ui/svelte';`;

	const layersCode = `<!-- вся библиотека сразу -->
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/index.css" />

<!-- по слоям: порядок (reset → tokens → base → components → utilities) задан в каждом файле -->
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/layers/reset.css" />
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/layers/tokens.css" />
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/layers/base.css" />
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/layers/components.css" />
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/layers/utilities.css" />

<!-- тема отдельно: стандартная или своя -->
<link rel="stylesheet" href="https://babrs.github.io/ui/styles/themes/lightTheme/lightTheme.css" />
<link rel="stylesheet" href="./my-theme.css" />`;

	const entries = [
		['Пакет', '<code>babrs-ui</code>, ставится прямо из репозитория: своего npm-реестра у кита нет.'],
		['Стили', 'Один импорт <code>babrs-ui/styles</code> в корневом layout.'],
		['Слои', '<code>reset</code> → <code>tokens</code> → <code>base</code> → <code>components</code> → <code>utilities</code>.'],
		['Тема', 'Атрибут <code>data-theme="dark"</code> на <code>&lt;html&gt;</code>, управляется модулем <code>theme</code>.'],
		['Шрифты', 'DM Sans и Unbounded — двумя <code>&lt;link&gt;</code> или через <code>@font-face</code> локально.']
	];

	const requirementRows = [
		['Svelte', '5.0+ — компоненты написаны на рунах; peerDependency, а не вендоринг'],
		['Node', '18+ для установки: пакет собирается при установке (script <code>prepare</code>)'],
		['Сборщик', 'Vite, SvelteKit или любой, кто отдаёт CSS с поддержкой <code>@layer</code>'],
		['Браузеры', 'Все актуальные: <code>@layer</code>, <code>color-mix()</code>, <code>:is()</code>']
	];
</script>

<svelte:head>
	<title>Подключение — Babrs UI</title>
	<meta
		name="description"
		content="Как установить Babrs UI: пакет из репозитория, импорт стилей, шрифты, тема и подключение без сборки."
	/>
</svelte:head>

<article class="page container">
	<header>
		<p class="page__eyebrow">Документация</p>
		<h1 class="page__title">Подключение</h1>
		<p class="page__lead">
			Библиотека ставится как обычная зависимость, а стили подключаются одним импортом в корневом макете.
			После этого работают оба уровня: атомарные классы в обычной разметке и Svelte-компоненты поверх них.
		</p>
	</header>

	<section class="page__section">
		<h2 class="page__h2">Требования</h2>
		<div class="table-wrap">
			<table class="table">
				<thead>
					<tr><th>Что</th><th>Требование</th></tr>
				</thead>
				<tbody>
					{#each requirementRows as row (row[0])}
						<tr>
							<td>{row[0]}</td>
							<td>{@html row[1]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section class="page__section">
		<h2 class="page__h2">1. Установка</h2>
		<p class="page__note">
			Кит живёт в приватном репозитории, поэтому ставится git-адресом. При установке срабатывает
			<code>prepare</code> и собирает <code>dist</code> — отдельная команда сборки не нужна.
		</p>
		<CodeBlock code={installCode} lang="bash" filename="terminal" />
		<p class="page__note">
			Ветку можно зафиксировать: <code>npm install github:Babrs/ui#main</code> — полезно, когда нужно
			воспроизвести конкретное состояние. После обновления пакета не забудьте пересобрать проект.
		</p>
	</section>

	<section class="page__section">
		<h2 class="page__h2">2. Стили</h2>
		<p class="page__note">
			Стили подключаются один раз — в корневом layout, до своих глобальных правил. Импорт сам собирает
			слои в правильном порядке, поэтому <code>.button</code>, <code>.input</code> и <code>.badge</code> доступны сразу.
		</p>
		<CodeBlock code={stylesCode} lang="svelte" filename="src/routes/+layout.svelte" />
		<p class="page__note">
			Ваши стили пишутся <strong>без</strong> <code>@layer</code> — такой CSS всегда выше слоистого кита
			и переопределяет его без <code>!important</code> и без роста специфичности.
		</p>
	</section>

	<section class="page__section">
		<h2 class="page__h2">Подключение по частям</h2>
		<p class="page__note">
			Не обязательно брать всё через одну точку. Компоненты, атачи и утилиты — <code>babrs-ui/ui</code>,
			<code>babrs-ui/attachments</code>, <code>babrs-ui/js</code>; общая точка <code>babrs-ui/svelte</code> отдаёт сразу всё.
		</p>
		<CodeBlock code={categoriesCode} lang="js" filename="импорт по категориям" />

		<p class="page__note">
			Стили тоже делятся: каждый слой и каждая тема — отдельный файл. Свою тему подключайте вместо
			стандартной: <code>tokens</code> содержит только структуру, цвета живут в файле темы.
		</p>
		<CodeBlock code={layersCode} lang="html" filename="подключение стилей" />
		<p class="page__note">
			Готовый файл темы собирается в <a href="{base}/theme-editor">редакторе темы</a>: меняете цвета, скачиваете файл
			и подключаете его вместо <code>lightTheme.css</code>.
		</p>
	</section>

	<section class="page__section">
		<h2 class="page__h2">3. Шрифты</h2>
		<p class="page__note">
			Дизайн-код собран на DM Sans (текст) и Unbounded (заголовки). Без них всё останется рабочим, но
			типографика уедет на системный стек. Подключите шрифты в <code>app.html</code> или локально через
			<code>@font-face</code>.
		</p>
		<CodeBlock code={fontsCode} lang="html" filename="src/app.html" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">4. Тема</h2>
		<p class="page__note">
			Тёмная тема — это переопределение тех же токенов под <code>[data-theme="dark"]</code>. Переключать
			можно руками через атрибут или модулем <code>theme</code>, который помнит выбор в
			<code>localStorage</code>.
		</p>
		<CodeBlock code={themeCode} lang="js" filename="theme.js" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">5. Компоненты и классы</h2>
		<p class="page__note">
			Компоненты импортируются из корня пакета — но их меньше, чем кажется: кнопки, поля, бейджи и
			иконки-классы Svelte-обёртки не требуют. Компонент берут, когда нужно поведение: состояние,
			слоты, контекст, отписка от событий.
		</p>
		<CodeBlock code={componentsCode} lang="svelte" filename="Svelte" />
		<CodeBlock code={atomsCode} lang="html" filename="Чистый HTML" />
		<Playground
			code={`<script>
	import { Icon } from '$lib/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
	<button class="button button_primary">Сохранить</button>
	<button class="button button_outline">Отмена</button>
	<button class="button button_ghost button_icon" aria-label="Настройки">
		<Icon name="settings" />
	</button>
	<button class="button button_outline button_icon button_sm" aria-label="Поиск">
		<Icon name="search" />
	</button>
</div>`}
			label="Кит подключён — вот как это выглядит"
			minHeight={120}
		/>
	</section>

	<section class="page__section">
		<h2 class="page__h2">6. Иконки</h2>
		<p class="page__note">
			Иконка — компонент <code>Icon</code> из набора <code>ICONS</code> или готовый <code>&lt;svg class="icon"&gt;</code> в чистой разметке.
			По умолчанию 24px (токен <code>--icon-md</code>). Другой размер задаётся пропом <code>size</code> в пикселях или классом <code>icon_sm</code> / <code>icon_lg</code>.
			Внутри кнопки иконка подстраивается сама: 24px в обычной и 16px в <code>button_sm</code>. Кнопка-квадрат — <code>button_icon</code>, ей нужен <code>aria-label</code>.
		</p>
		<CodeBlock code={iconsCode} lang="svelte" filename="Иконки" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">7. Без сборки</h2>
		<p class="page__note">
			Для статичной страницы достаточно одного <code>&lt;link&gt;</code> на собранный CSS: работают все
			токены и атомарные классы. Svelte-компоненты в этом режиме недоступны — это только слой стилей.
		</p>
		<CodeBlock code={cdnCode} lang="html" filename="index.html" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">Коротко</h2>
		<div class="table-wrap">
			<table class="table">
				<tbody>
					{#each entries as row (row[0])}
						<tr>
							<th>{row[0]}</th>
							<td>{@html row[1]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="page__more">
			<a href="{base}/architecture">Как устроена архитектура →</a>
		</p>
	</section>
</article>

<style>
	.page {
		padding-top: var(--space-xl, 2rem);
		display: grid;
		gap: var(--space-2xl, 2.5rem);
		max-width: 60rem;
	}

	.page__eyebrow {
		font-size: var(--font-size-xs);
		text-transform: uppercase;
		letter-spacing: var(--tracking-caps, 0.08em);
		color: var(--color-primary-strong);
		margin: 0 0 0.25rem;
	}

	.page__title {
		margin: 0 0 0.75rem;
	}

	.page__lead {
		font-size: var(--font-size-lg, 1.125rem);
		color: var(--color-text-muted);
		margin: 0;
	}

	.page__section {
		display: grid;
		gap: var(--space-md);
	}

	.page__h2 {
		margin: 0;
	}

	.page__note {
		margin: 0;
		color: var(--color-text-muted);
	}

	.page__more a {
		color: var(--color-primary-strong);
		font-weight: var(--font-weight-semibold);
	}

	.table-wrap {
		overflow-x: auto;
	}

	.table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-sm);
	}

	.table th,
	.table td {
		text-align: left;
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid var(--color-border);
		vertical-align: top;
	}

	.table th {
		color: var(--color-text-muted);
		font-weight: var(--font-weight-semibold);
	}
</style>
