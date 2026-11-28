<script>
	import { base } from '$app/paths';
	import CodeBlock from '../__components/CodeBlock/CodeBlock.svelte';
	import Playground from '../__components/Playground/Playground.svelte';
	import { folderTree, atomButton, groupConsumer, groupOverride } from '$lib/docs/snippets.js';

	const rules = [
		{
			title: 'Изоляция',
			text: 'Каждый модуль самодостаточен: компонент не знает о страницах, атом не знает о компонентах. Зависимости идут только вниз по слоям.'
		},
		{
			title: 'Атом — класс',
			text: 'Обычная кнопка, поле или бейдж описываются CSS-классом. Svelte-обёртка для них не нужна, поэтому классы работают и в HTML, и в Svelte, и в любом фреймворке.'
		},
		{
			title: 'Компонент — когда есть поведение',
			text: 'Svelte-компонент оправдан, если нужны состояние, контекст, слоты или сложная логика: Modal, Chat, Toast, ButtonGroup (группа назначает кнопкам классы).'
		},
		{
			title: 'Стили — по классам',
			text: 'Дефолты лежат в css/components и подключаются один раз. Компонент назначает своим элементам классы и переопределяет нужное только у себя, без раздувания общих стилей.'
		}
	];

	const layers = [
		{ layer: 'reset', path: 'css/resets', role: 'Нормализация браузерных стилей' },
		{ layer: 'tokens', path: 'css/tokens, css/themes', role: 'Цвета, отступы, радиусы, темы' },
		{ layer: 'base', path: 'css/global, css/typography', role: 'Каркас страницы и типографика' },
		{ layer: 'components', path: 'css/components', role: 'Атомы: .button, .badge, .field' },
		{ layer: 'utilities', path: 'css/utilities', role: 'Однострочные утилиты: gap-2, flex…' },
		{ layer: 'svelte', path: 'svelte/ui, svelte/attachments', role: 'Компоненты и поведение (attach)' },
		{ layer: 'js', path: 'js/', role: 'Чистые функции и модули состояния' }
	];

	const buttonExample = atomButton;
	const groupExample = groupConsumer;
	const overrideExample = groupOverride;
	const treeExample = folderTree;
	const demo = `<div class="flex flex-wrap gap-2">
  <button class="button button_primary">Основная</button>
  <button class="button button_outline">Контурная</button>
  <button class="button button_danger button_sm">Удалить</button>
</div>`;
</script>

<svelte:head>
	<title>Архитектура — Babrs UI</title>
	<meta
		name="description"
		content="Атомная архитектура Babrs UI: слои, правила выбора между классом и компонентом, стили по классам."
	/>
</svelte:head>

<article class="page container">
	<header class="page__head">
		<p class="page__eyebrow">Введение</p>
		<h1 class="page__title">Атомная архитектура</h1>
		<p class="page__lead">
			Babrs UI строится по принципам
			<a href="https://github.com/HeadMad/atomic-architecture" target="_blank" rel="noreferrer">atomic-architecture</a>:
			строгая изоляция, атомарность и декларативное описание интерфейсов. Ниже — что из этого следует на практике.
		</p>
	</header>

	<section class="page__section">
		<h2 class="page__h2">Четыре правила</h2>
		<div class="rules">
			{#each rules as item (item.title)}
				<article class="rule">
					<h3>{item.title}</h3>
					<p>{item.text}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="page__section">
		<h2 class="page__h2">Слои</h2>
		<p class="page__note">Порядок важен: каждый слой опирается на предыдущий и ничего не переопределяет выше себя.</p>
		<div class="table-wrap">
			<table class="table">
				<thead>
					<tr><th>Слой</th><th>Где лежит</th><th>Назначение</th></tr>
				</thead>
				<tbody>
					{#each layers as row (row.layer)}
						<tr>
							<td><code>{row.layer}</code></td>
							<td><code>{row.path}</code></td>
							<td>{row.role}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section class="page__section">
		<h2 class="page__h2">Структура репозитория</h2>
		<CodeBlock code={treeExample} lang="text" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">Кнопка без обёртки</h2>
		<p class="page__note">
			Обычная кнопка — это класс <code>.button</code> и модификатор. Svelte-обёртки у неё нет: в разметке пишем <code>&lt;button class="button button_primary"&gt;</code>, ссылку — <code>&lt;a class="button"&gt;</code>. Состояние (загрузка, блок, иконка) — тоже класс, например <code>class:button_loading</code> по флагу состояния.
			</p>
		<Playground code={buttonExample} mode="html" label="Атомы кнопок" minHeight={120} />
		<CodeBlock code={demo} lang="html" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">Группа: компонент задаёт классы, стили переопределяют</h2>
		<p class="page__note">
			<code>ButtonGroup</code> — молекула, а не обёртка над кнопкой. Группа не передаёт кнопкам контекст: атташмент <code>groupItems</code> сам назначает прямым потомкам класс <code>.button</code> и вариант группы, если у кнопки свой вариант не задан. Склейку границ, скругления и растяжение группа описывает в своих стилях через <code>:global(.button)</code>, поэтому глобальный <code>.button</code> при этом не меняется.
		</p>
		<CodeBlock code={groupExample} lang="svelte" />
		<CodeBlock code={overrideExample} lang="css" filename="ButtonGroup.svelte — стили" />
	</section>

	<section class="page__section">
		<h2 class="page__h2">Как сайт использует архитектуру</h2>
		<ul class="page__list">
			<li>Страницы документации генерируются из схем и JSDoc (<code>scripts/gen-docs.mjs</code>).</li>
			<li>Примеры на страницах компонентов — это живой код: его можно править и сразу смотреть результат.</li>
			<li>Песочница компилирует Svelte прямо в браузере, без сервера и без передачи кода наружу.</li>
		</ul>
		<p class="page__more">
			<a href="{base}/playground">Открыть песочницу →</a>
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
		letter-spacing: 0.08em;
		color: var(--color-primary-strong);
		margin: 0 0 0.25rem;
	}

	.page__title {
		font-size: var(--font-size-3xl, 2.25rem);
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
		font-size: var(--font-size-xl, 1.5rem);
		margin: 0;
	}

	.page__note {
		margin: 0;
		color: var(--color-text-muted);
	}

	.page__list {
		margin: 0;
		padding-left: 1.25rem;
		display: grid;
		gap: 0.5rem;
	}

	.page__more a {
		color: var(--color-primary-strong);
		font-weight: var(--font-weight-semibold);
	}

	.rules {
		display: grid;
		gap: var(--space-md);
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
	}

	.rule {
		padding: var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-card);
	}

	.rule h3 {
		margin: 0 0 0.375rem;
		font-size: var(--font-size-base);
	}

	.rule p {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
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
