<script>
	import lightThemeSource from '$lib/css/themes/lightTheme/lightTheme.css?raw';
	import { base } from '$app/paths';

	/**
	 * Редактор темы: читает переменные из lightTheme.css, показывает их полями,
	 * живой предпросмотр и выгрузку готового файла темы.
	 * Файл темы — самостоятельный CSS: его можно подключить вместо стандартного.
	 */

	/** @typedef {{ name: string, value: string, original: string, group: string }} Variable */

	const VARIABLE_PATTERN = /^\s*(--[\w-]+)\s*:\s*([^;]+);/gm;

	/** @param {string} name */
	function groupOf(name) {
		const rest = name.replace(/^--/, '');
		if (rest.startsWith('color-')) return 'Цвета';
		return 'Прочее';
	}

	/** @returns {Variable[]} */
	function parseVariables(source) {
		const seen = new Set();
		/** @type {Variable[]} */
		const list = [];
		for (const match of source.matchAll(VARIABLE_PATTERN)) {
			const name = match[1];
			if (seen.has(name)) continue;
			seen.add(name);
			const value = match[2].trim();
			list.push({ name, value, original: value, group: groupOf(name) });
		}
		return list;
	}

	const initial = parseVariables(lightThemeSource);

	let themeName = $state('Моя тема');
	let variables = $state(initial);
	let filter = $state('');
	let copied = $state(false);

	const HEX = /^#([0-9a-f]{6})$/i;

	const changed = $derived(variables.filter((item) => item.value !== item.original));

	const visible = $derived(
		variables.filter(
			(item) => !filter || item.name.toLowerCase().includes(filter.trim().toLowerCase())
		)
	);

	const previewStyle = $derived(
		variables.map((item) => `${item.name}: ${item.value}`).join('; ')
	);

	const fileName = $derived(
		`${themeName.trim().toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '') || 'theme'}.css`
	);

	const importSnippet = $derived(
		`<link rel="stylesheet" href="https://babrs.github.io${base}/styles/layers/reset.css">\n` +
			`<link rel="stylesheet" href="https://babrs.github.io${base}/styles/layers/tokens.css">\n` +
			`<link rel="stylesheet" href="./${fileName}">\n` +
			`<link rel="stylesheet" href="https://babrs.github.io${base}/styles/layers/base.css">\n` +
			`<link rel="stylesheet" href="https://babrs.github.io${base}/styles/layers/components.css">\n` +
			`<link rel="stylesheet" href="https://babrs.github.io${base}/styles/layers/utilities.css">`
	);

	/** Файл темы: исходный текст с подставленными значениями. */
	const themeFile = $derived.by(() => {
		let text = lightThemeSource.replace(
			/^\/\*\*[\s\S]*?\*\/\n/,
			`/**\n * ${themeName} — тема на основе Babrs UI.\n * Подключите этот файл вместо lightTheme.css.\n */\n`
		);
		for (const item of changed) {
			const pattern = new RegExp(`(${item.name}\\s*:\\s*)[^;]+;`);
			text = text.replace(pattern, `$1${item.value};`);
		}
		return text;
	});

	/** @param {Variable} item @param {string} value */
	function update(item, value) {
		item.value = value;
		variables = [...variables];
	}

	function reset() {
		variables = variables.map((item) => ({ ...item, value: item.original }));
	}

	function download() {
		const blob = new Blob([themeFile], { type: 'text/css;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = fileName;
		link.click();
		URL.revokeObjectURL(url);
	}

	async function copySnippet() {
		await navigator.clipboard.writeText(importSnippet);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	<title>Редактор темы — Babrs UI</title>
	<meta name="description" content="Редактор темы Babrs UI: меняйте цвета, смотрите предпросмотр и скачайте свой файл темы." />
</svelte:head>

<div class="te container">
	<header class="te__head">
		<p class="te__eyebrow">Стили</p>
		<h1 class="te__title">Редактор темы</h1>
		<p class="te__lead">
			Меняйте цвета, смотрите результат справа и скачайте файл темы. Он заменяет
			<code>themes/lightTheme/lightTheme.css</code>: структура токенов остаётся прежней.
		</p>
	</header>

	<div class="te__layout">
		<section class="te__panel" aria-label="Переменные темы">
			<div class="te__toolbar">
				<label class="te__field">
					<span class="te__label">Название</span>
					<input class="te__input" type="text" bind:value={themeName} />
				</label>
				<label class="te__field">
					<span class="te__label">Поиск</span>
					<input class="te__input" type="search" placeholder="--color-primary" bind:value={filter} />
				</label>
			</div>

			<p class="te__count">Изменено: {changed.length} из {variables.length}</p>

			<ul class="te__list">
				{#each visible as item (item.name)}
					<li class="te__row" class:te__row_changed={item.value !== item.original}>
						{#if HEX.test(item.value)}
							<input
								class="te__swatch"
								type="color"
								value={item.value}
								aria-label={item.name}
								oninput={(event) => update(item, event.currentTarget.value)}
							/>
						{:else}
							<span class="te__swatch te__swatch_fallback" style:background={`var(${item.name})`} aria-hidden="true"></span>
						{/if}
						<code class="te__name">{item.name}</code>
						<input
							class="te__input te__input_value"
							type="text"
							value={item.value}
							aria-label={`Значение ${item.name}`}
							oninput={(event) => update(item, event.currentTarget.value)}
						/>
					</li>
				{/each}
			</ul>

			<div class="te__actions">
				<button class="te__btn te__btn_ghost" type="button" onclick={reset} disabled={!changed.length}>Сбросить</button>
				<button class="te__btn" type="button" onclick={download}>Скачать {fileName}</button>
			</div>

			<div class="te__usage">
				<p class="te__label">Подключение</p>
				<pre class="te__code"><code>{importSnippet}</code></pre>
				<button class="te__btn te__btn_ghost" type="button" onclick={copySnippet}>
					{copied ? 'Скопировано ✓' : 'Скопировать'}
				</button>
			</div>
		</section>

		<section class="te__preview" aria-label="Предпросмотр" style={previewStyle}>
			<p class="te__label">Предпросмотр</p>
			<div class="te__sample">
				<div class="te__row-buttons">
					<button class="button button_primary button_md" type="button">Основная</button>
					<button class="button button_secondary button_md" type="button">Вторичная</button>
					<button class="button button_outline button_md" type="button">Контур</button>
				</div>
				<div class="te__row-buttons">
					<span class="badge badge_success">Успех</span>
					<span class="badge badge_warning">Внимание</span>
					<span class="badge badge_danger">Ошибка</span>
					<span class="badge badge_info">Инфо</span>
				</div>
				<label class="field">
					<span class="field__label">Email</span>
					<input class="input" type="email" placeholder="you@example.com" />
				</label>
				<div class="te__card">
					<strong class="te__card-title">Карточка</strong>
					<p class="te__card-text">Текст на поверхности и приглушённый вторичный текст.</p>
				</div>
			</div>
		</section>
	</div>
</div>

<style>
	.te {
		padding-top: var(--space-xl, 2rem);
		display: flex;
		flex-direction: column;
		gap: var(--space-lg, 1.5rem);
	}

	.te__eyebrow {
		margin: 0;
		color: var(--color-primary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	.te__title {
		margin: 0.25rem 0 0.5rem;
		font-family: var(--font-display, inherit);
		font-size: var(--font-size-2xl, 2rem);
	}

	.te__lead {
		margin: 0;
		max-width: 60ch;
		color: var(--color-text-muted);
	}

	.te__layout {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: var(--space-lg, 1.5rem);
		align-items: start;
	}

	.te__panel,
	.te__preview {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 1.25rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg, 12px);
		background: var(--color-surface);
	}

	.te__toolbar {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.te__field {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.te__label {
		margin: 0;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-muted);
	}

	.te__input {
		width: 100%;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md, 8px);
		background: var(--color-bg);
		color: var(--color-text);
		font: inherit;
		font-size: var(--font-size-sm);
	}

	.te__count {
		margin: 0;
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
	}

	.te__list {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		max-height: 420px;
		overflow: auto;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.te__row {
		display: grid;
		grid-template-columns: 36px minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: 0.5rem;
		padding: 0.25rem 0.375rem;
		border-radius: var(--radius-md, 8px);
	}

	.te__row_changed {
		background: var(--color-primary-soft);
	}

	.te__name {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: var(--font-size-xs);
	}

	.te__swatch {
		width: 32px;
		height: 32px;
		padding: 0;
		border: 1px solid var(--color-border);
		border-radius: 50%;
		background: none;
		cursor: pointer;
	}

	.te__swatch_fallback {
		display: inline-block;
		cursor: default;
	}

	.te__input_value {
		padding: 0.3rem 0.5rem;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: var(--font-size-xs);
	}

	.te__actions {
		display: flex;
		gap: 0.5rem;
		justify-content: flex-end;
		flex-wrap: wrap;
	}

	.te__usage {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--color-border);
	}

	.te__code {
		margin: 0;
		padding: 0.75rem;
		overflow: auto;
		border-radius: var(--radius-md, 8px);
		background: var(--color-bg-alt);
		font-size: var(--font-size-xs);
	}

	.te__btn {
		padding: 0.5rem 1rem;
		border: 1px solid var(--color-primary);
		border-radius: var(--radius-md, 8px);
		background: var(--color-primary);
		color: var(--color-on-primary);
		font: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		cursor: pointer;
	}

	.te__btn_ghost {
		background: transparent;
		color: var(--color-text);
		border-color: var(--color-border);
	}

	.te__btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.te__preview {
		background: var(--color-bg);
		color: var(--color-text);
	}

	.te__sample {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.te__row-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.te__card {
		padding: 1rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg, 12px);
		background: var(--color-surface);
	}

	.te__card-title {
		display: block;
		margin-bottom: 0.25rem;
	}

	.te__card-text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	@media (max-width: 860px) {
		.te__layout {
			grid-template-columns: 1fr;
		}
	}
</style>
