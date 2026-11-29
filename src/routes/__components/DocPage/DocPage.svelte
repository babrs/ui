<script>
	import { base } from '$app/paths';
	import { layerLabel, layerPath, layerEntries } from '$lib/docs/index.js';
	import Playground from '../Playground/Playground.svelte';
	import PropTable from '../PropTable/PropTable.svelte';
	import CodeBlock from '../CodeBlock/CodeBlock.svelte';
	import CopyChip from '../CopyChip/CopyChip.svelte';

	/**
	 * @typedef {Object} Props
	 * @property {any} entry - Запись реестра
	 */

	/** @type {Props} */
	let { entry } = $props();

	let exampleIndex = $state(0);
	let sourceOpen = $state(false);

	const example = $derived(entry.examples[exampleIndex] ?? null);
	const prefix = $derived(`${base}/${layerPath[entry.layer]}`);

	const neighbours = $derived.by(() => {
		const list = layerEntries[entry.layer] ?? [];
		const index = list.findIndex((item) => item.slug === entry.slug);
		return {
			prev: index > 0 ? list[index - 1] : null,
			next: index >= 0 && index < list.length - 1 ? list[index + 1] : null
		};
	});

	const apiTitle = $derived(
		entry.layer === 'js' ? 'API' : entry.layer === 'attachments' ? 'Параметры' : 'Пропсы'
	);

	const rows = $derived(
		entry.layer === 'js'
			? entry.props
			: entry.props?.length
				? entry.props
				: []
	);
</script>

<svelte:head>
	<title>{entry.name} — Babrs UI</title>
	<meta name="description" content={entry.description} />
</svelte:head>

<article class="doc">
	<header class="doc__head">
		<p class="doc__eyebrow">{layerLabel[entry.layer]}</p>
		<h1 class="doc__title">{entry.name}</h1>
		{#if entry.description}
			<p class="doc__lead">{entry.description}</p>
		{/if}

		<div class="doc__meta">
			<CopyChip text={entry.importPath} />
			{#if entry.file}
				<code class="doc__chip doc__chip_muted">{entry.file}</code>
			{/if}
		</div>
	</header>

	{#if entry.examples?.length}
		<section class="doc__section">
			<h2 class="doc__h2">Песочница</h2>
			<p class="doc__note">
				Код компилируется и запускается прямо в браузере: правьте и смотрите результат. Ничего не
				собирается на сервере.
			</p>

			{#if entry.examples.length > 1}
				<div class="doc__tabs" role="tablist" aria-label="Примеры">
					{#each entry.examples as item, index (item.id)}
						<button
							class="doc__tab"
							class:doc__tab_active={index === exampleIndex}
							type="button"
							role="tab"
							aria-selected={index === exampleIndex}
							onclick={() => (exampleIndex = index)}>{item.title}</button
						>
					{/each}
				</div>
			{/if}

			{#if example}
				{#if example.description}
					<p class="doc__note">{example.description}</p>
				{/if}
				{#key `${entry.slug}-${example.id}`}
					<Playground
						code={example.code}
						mode={example.mode ?? 'svelte'}
						label={example.title}
						minHeight={entry.layer === 'css' ? 160 : 220}
					/>
				{/key}
			{/if}
		</section>
	{:else}
		<section class="doc__section">
			<h2 class="doc__h2">Образец кода</h2>
			<CodeBlock code={entry.source} filename={entry.file} maxHeight={420} />
		</section>
	{/if}

	<section class="doc__section">
		<h2 class="doc__h2">{apiTitle}</h2>
		{#if rows.length}
			<PropTable
				{rows}
				nameLabel={entry.layer === 'js' ? 'Имя' : entry.layer === 'attachments' ? 'Аргумент' : 'Проп'}
			/>
		{:else}
			<p class="doc__note">Публичных пропсов нет: сущность работает через параметры вызова.</p>
		{/if}

		{#if entry.notes?.length}
			<ul class="doc__notes">
				{#each entry.notes as note (note)}
					<li>{note}</li>
				{/each}
			</ul>
		{/if}

		{#if entry.returns}
			<p class="doc__note">
				<strong>Возвращает:</strong>
				<code class="doc__chip">{entry.returns.type}</code>
				{entry.returns.description ?? ''}
			</p>
		{/if}
	</section>

	<section class="doc__section">
		<h2 class="doc__h2">
			Исходный код
			<button class="doc__toggle" type="button" onclick={() => (sourceOpen = !sourceOpen)}>
				{sourceOpen ? 'Свернуть' : 'Показать'}
			</button>
		</h2>
		{#if sourceOpen}
			<CodeBlock code={entry.source} filename={entry.file} maxHeight={520} />
		{:else}
			<p class="doc__note">
				Файл <code class="doc__chip doc__chip_muted">{entry.file}</code> — открывается кнопкой выше.
			</p>
		{/if}
	</section>

	<nav class="doc__pager" aria-label="Соседние страницы">
		{#if neighbours.prev}
			<a class="doc__pager-link" href="{prefix}/{neighbours.prev.slug}">
				<span>← {neighbours.prev.name}</span>
			</a>
		{:else}
			<span></span>
		{/if}
		{#if neighbours.next}
			<a class="doc__pager-link doc__pager-link_next" href="{prefix}/{neighbours.next.slug}">
				<span>{neighbours.next.name} →</span>
			</a>
		{/if}
	</nav>
</article>

<style>
	.doc {
		max-width: 100%;
		min-width: 0;
	}

	.doc__head {
		padding-bottom: var(--space-md);
		border-bottom: 1px solid var(--color-border);
	}

	.doc__eyebrow {
		margin: 0 0 0.25rem;
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--color-primary-strong);
	}

	.doc__title {
		margin: 0 0 0.35rem;
		font-size: clamp(1.6rem, 1.2rem + 1.6vw, 2.3rem);
		line-height: 1.1;
		letter-spacing: var(--tracking-display, -0.01em);
	}

	.doc__lead {
		margin: 0 0 0.75rem;
		max-width: 70ch;
		color: var(--color-text-muted);
		line-height: 1.6;
	}

	.doc__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.doc__chip {
		display: inline-block;
		padding: 0.15rem 0.45rem;
		border-radius: 6px;
		background: var(--color-bg-alt);
		border: 1px solid var(--color-border);
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.72rem;
		color: var(--color-text);
		overflow-wrap: anywhere;
	}

	.doc__chip_muted {
		color: var(--color-text-muted);
	}

	.doc__section {
		margin-top: var(--space-xl, 2rem);
	}

	.doc__h2 {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		margin: 0 0 0.5rem;
		font-size: 1.05rem;
		letter-spacing: 0.01em;
	}

	.doc__notes {
		margin: 0.75rem 0 0;
		padding: 0 0 0 1.1rem;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
		max-width: 80ch;
	}

	.doc__notes li + li {
		margin-top: 0.35rem;
	}

	.doc__note {
		margin: 0 0 0.75rem;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
		max-width: 80ch;
	}

	.doc__tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin-bottom: 0.75rem;
	}

	.doc__tab {
		border: 1px solid var(--color-border);
		background: var(--color-card);
		color: var(--color-text-muted);
		border-radius: var(--radius-pill, 999px);
		padding: 0.2rem 0.7rem;
		font: inherit;
		font-size: var(--font-size-sm);
		cursor: pointer;
	}

	.doc__tab_active {
		border-color: var(--color-primary);
		color: var(--color-primary-strong);
		background: var(--color-primary-soft, var(--color-bg-alt));
		font-weight: var(--font-weight-semibold);
	}

	.doc__toggle {
		border: 1px solid var(--color-border);
		background: var(--color-card);
		color: var(--color-text-muted);
		border-radius: var(--radius-sm, 6px);
		padding: 0.1rem 0.5rem;
		font: inherit;
		font-size: var(--font-size-2xs);
		cursor: pointer;
	}

	.doc__pager {
		display: flex;
		justify-content: space-between;
		gap: var(--space-md);
		margin-top: var(--space-xl, 2.5rem);
		padding-top: var(--space-md);
		border-top: 1px solid var(--color-border);
	}

	.doc__pager-link {
		color: var(--color-primary-strong);
		text-decoration: none;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.doc__pager-link:hover {
		text-decoration: underline;
	}

	.doc__pager-link_next {
		margin-left: auto;
	}
</style>
