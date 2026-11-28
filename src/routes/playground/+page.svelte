<script>
	import Playground from '../__components/Playground/Playground.svelte';
	import { playgroundDemo, htmlDemo } from '$lib/docs/snippets.js';
	import { heroCode } from '$lib/docs/heroExample.js';
</script>

<svelte:head>
	<title>Песочница — Babrs UI</title>
	<meta name="description" content="Живая песочница Babrs UI: правьте Svelte и HTML-код и смотрите результат." />
</svelte:head>

<div class="pg container">
	<header class="pg__head">
		<p class="pg__eyebrow">Инструменты</p>
		<h1 class="pg__title">Песочница</h1>
		<p class="pg__lead">
			Код компилируется прямо в браузере: слева результат, справа редактор. Ctrl + Enter запускает код, «Сбросить»
			возвращает исходный пример. Импорты из <code>$lib/index.js</code> работают как в проекте.
		</p>
	</header>

	<section class="pg__section">
		<h2 class="pg__h2">Svelte-компонент</h2>
		<Playground code={playgroundDemo} mode="svelte" label="Счётчик и тост" minHeight={220} />
	</section>

	<section class="pg__section">
		<h2 class="pg__h2">Атомы без Svelte</h2>
		<p class="pg__note">Классы из css-слоя работают в обычном HTML. Редактируйте разметку и стили.</p>
		<Playground code={htmlDemo} mode="html" label="HTML + классы" minHeight={160} />
	</section>

	<section class="pg__section">
		<h2 class="pg__h2">Стартовый пример с главной</h2>
		<Playground code={heroCode} mode="svelte" label="Кнопка и бейдж" minHeight={160} />
	</section>
</div>

<style>
	.pg {
		padding-top: var(--space-xl, 2rem);
		display: grid;
		gap: var(--space-2xl, 2.5rem);
		max-width: 60rem;
	}

	.pg__eyebrow {
		margin: 0 0 0.25rem;
		font-size: var(--font-size-xs);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--color-primary-strong);
	}

	.pg__title {
		margin: 0 0 0.75rem;
		font-size: var(--font-size-3xl, 2.25rem);
	}

	.pg__lead {
		margin: 0;
		color: var(--color-text-muted);
	}

	.pg__section {
		display: grid;
		gap: var(--space-sm);
	}

	.pg__h2 {
		margin: 0;
		font-size: var(--font-size-xl, 1.5rem);
	}

	.pg__note {
		margin: 0;
		color: var(--color-text-muted);
	}
</style>
