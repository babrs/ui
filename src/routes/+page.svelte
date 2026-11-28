<script>
	import { base } from '$app/paths';
	import { layerEntries, registry } from '$lib/docs/index.js';
	import Playground from './__components/Playground/Playground.svelte';
	import { heroCode } from '$lib/docs/heroExample.js';

	const stats = [
		{ value: layerEntries.ui.length, label: 'компонентов', href: '/components' },
		{ value: layerEntries.attachments.length, label: 'аттача', href: '/attachments' },
		{ value: layerEntries.js.length, label: 'JS-модуля', href: '/js' },
		{ value: layerEntries.css.length, label: 'слоёв стилей', href: '/css' }
	];

	const exampleCount = registry.reduce((sum, entry) => sum + entry.examples.length, 0);



	const principles = [
		{
			title: 'Сначала класс, потом компонент',
			text: 'Простое оформление живёт в CSS-слое: `.button`, `.badge`, `.field`. Компонент создаётся, когда появляется поведение — состояние, слот, контекст.'
		},
		{
			title: 'Ноль магических чисел',
			text: 'Все цвета, отступы и тайминги — токены. Смена темы меняет значения, а не разметку.'
		},
		{
			title: 'Композиция вместо наследования',
			text: 'Group-компоненты не переписывают кнопки — они назначают класс контекста и переопределяют нужное в своих стилях.'
		}
	];
</script>

<svelte:head>
	<title>Babrs UI — атомарный кит интерфейсов на Svelte 5</title>
</svelte:head>

<section class="hero container">
	<div class="hero__inner">
		<p class="hero__badge">Svelte 5 · Runes · чистый CSS</p>
		<h1 class="hero__title">Кит интерфейсов, где стиль&nbsp;— класс, а&nbsp;компонент&nbsp;— поведение</h1>
		<p class="hero__lead">
			Babrs UI — библиотека для проектов организации: атомарные классы, дизайн-токены, аттачи и
			Svelte-компоненты поверх них. На этой странице всё живое: код в примерах компилируется и
			запускается в браузере.
		</p>
		<div class="hero__actions">
			<a class="button button_primary button_lg" href="{base}/components">Открыть компоненты</a>
			<a class="button button_outline button_lg" href="{base}/playground">Песочница</a>
		</div>
		<div class="hero__stats">
			{#each stats as item (item.label)}
				<a class="stat" href="{base}{item.href}">
					<span class="stat__value">{item.value}</span>
					<span class="stat__label">{item.label}</span>
				</a>
			{/each}
			<div class="stat">
				<span class="stat__value">{exampleCount}</span>
				<span class="stat__label">живых примеров</span>
			</div>
		</div>
	</div>
</section>

<section class="container block">
	<div class="block__head">
		<h2>Попробуйте прямо здесь</h2>
		<p>
			Измените код справа — предпросмотр перезапустится сам. Ctrl + Enter запускает вручную,
			«Сбросить» возвращает исходный пример.
		</p>
	</div>
	<Playground code={heroCode} label="Живой пример" minHeight={160} />
</section>

<section class="container block">
	<div class="block__head">
		<h2>Три правила кита</h2>
		<p>Подробно — в разделе «Архитектура».</p>
	</div>
	<div class="principles">
		{#each principles as item (item.title)}
			<article class="principle">
				<h3>{item.title}</h3>
				<p>{item.text}</p>
			</article>
		{/each}
	</div>
	<a class="block__more" href="{base}/architecture">Как это устроено →</a>
</section>

<section class="container block">
	<div class="block__head">
		<h2>Разделы</h2>
	</div>
	<div class="tiles">
		<a class="tile" href="{base}/components">
			<h3>Компоненты</h3>
			<p>Пропсы, живые примеры и исходный код каждого компонента.</p>
		</a>
		<a class="tile" href="{base}/attachments">
			<h3>Аттачи</h3>
			<p>Поведение без обёрток: умный хэдер, липкая панель, свайпы.</p>
		</a>
		<a class="tile" href="{base}/js">
			<h3>JS-модули</h3>
			<p>Чистые функции и модули состояния — без зависимости от разметки.</p>
		</a>
		<a class="tile" href="{base}/css">
			<h3>Стили</h3>
			<p>Слои каскада, токены и атомарные классы, на которых стоит всё остальное.</p>
		</a>
		<a class="tile" href="{base}/showcase">
			<h3>Витрина</h3>
			<p>Собранная страница со всеми блоками кита в одном месте.</p>
		</a>
		<a class="tile" href="{base}/playground">
			<h3>Песочница</h3>
			<p>Свободный редактор: свой код, ссылка на пример в адресе страницы.</p>
		</a>
	</div>
</section>

<style>
	.hero {
		padding: clamp(2rem, 1rem + 5vw, 4.5rem) 0 clamp(1.5rem, 1rem + 2vw, 3rem);
	}

	.hero__inner {
		max-width: 62rem;
	}

	.hero__badge {
		display: inline-block;
		margin: 0 0 1rem;
		padding: 0.2rem 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--color-primary-soft);
		color: var(--color-primary-strong);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.hero__title {
		margin: 0 0 1rem;
		font-size: clamp(2rem, 1.2rem + 3.6vw, 3.4rem);
		line-height: 1.05;
		letter-spacing: var(--tracking-display, -0.02em);
	}

	.hero__lead {
		max-width: 56ch;
		margin: 0 0 1.5rem;
		color: var(--color-text-muted);
		font-size: 1.05rem;
		line-height: 1.65;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		margin-bottom: 2rem;
	}

	.hero__stats {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-lg);
	}

	.stat {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		color: inherit;
	}

	.stat__value {
		font-size: 1.6rem;
		font-weight: var(--font-weight-bold);
		color: var(--color-primary-strong);
		line-height: 1;
	}

	.stat__label {
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.block {
		margin-top: clamp(2rem, 1rem + 3vw, 3.5rem);
	}

	.block__head h2 {
		margin: 0 0 0.4rem;
		font-size: clamp(1.3rem, 1.1rem + 1vw, 1.75rem);
	}

	.block__head p {
		margin: 0 0 1rem;
		max-width: 70ch;
		color: var(--color-text-muted);
		line-height: 1.6;
		font-size: var(--font-size-sm);
	}

	.block__more {
		display: inline-block;
		margin-top: 1rem;
		color: var(--color-primary-strong);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
	}

	.principles,
	.tiles {
		display: grid;
		gap: var(--space-md);
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
	}

	.principle {
		padding: 1rem 1.15rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-card);
	}

	.principle h3,
	.tile h3 {
		margin: 0 0 0.35rem;
		font-size: 1rem;
	}

	.principle p,
	.tile p {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.55;
	}

	.tile {
		display: block;
		padding: 1rem 1.15rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-card);
		text-decoration: none;
		color: inherit;
		transition:
			border-color var(--duration-fast) var(--easing-standard),
			transform var(--duration-fast) var(--easing-standard);
	}

	.tile:hover {
		border-color: var(--color-primary);
		transform: translateY(-2px);
	}
</style>
