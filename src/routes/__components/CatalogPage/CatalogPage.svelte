<script>
	import { base } from '$app/paths';
	import { componentGroups, layerEntries, layerLabel, layerPath, sectionMeta } from '$lib/docs/index.js';
	import Sidebar from '../Sidebar/Sidebar.svelte';

	/**
	 * Каталог слоя: карточки сущностей с описанием и ссылкой на страницу.
	 * @typedef {Object} Props
	 * @property {'ui' | 'attachments' | 'js' | 'css'} layer
	 */

	/** @type {Props} */
	let { layer } = $props();

	const meta = $derived(
		sectionMeta[layer] ?? { title: layerLabel[layer], lead: '' }
	);
	const prefix = $derived(`${base}/${layerPath[layer]}`);
	const entries = $derived(layerEntries[layer] ?? []);

	const menu = $derived(
		layer === 'ui'
			? componentGroups
					.map((group) => ({
						...group,
						items: group.slugs
							.map((slug) => entries.find((entry) => entry.slug === slug))
							.filter(Boolean)
					}))
					.filter((group) => group.items.length)
			: [{ id: 'all', title: meta.title, items: entries }]
	);

	const nameLabel = $derived(
		layer === 'css' ? 'Слой' : layer === 'js' ? 'Модуль' : layerLabel[layer]
	);
</script>

<svelte:head>
	<title>{meta.title} — Babrs UI</title>
	<meta name="description" content={meta.lead} />
</svelte:head>

<div class="container catalog">
	<aside class="catalog__side">
		<Sidebar {layer} />
	</aside>

	<div class="catalog__main">
		<header class="catalog__head">
			<p class="catalog__eyebrow">{nameLabel}</p>
			<h1>{meta.title}</h1>
			{#if meta.lead}<p class="catalog__lead">{meta.lead}</p>{/if}
		</header>

		{#each menu as group (group.id)}
			<section class="catalog__group">
				{#if menu.length > 1}<h2 class="catalog__group-title">{group.title}</h2>{/if}
				<div class="catalog__grid">
					{#each group.items as entry (entry.slug)}
						<a class="card-link" href="{prefix}/{entry.slug}">
							<h3 class="card-link__title">{entry.name}</h3>
							<p class="card-link__text">
								{entry.description || 'Описание появится после заполнения JSON-схемы.'}
							</p>
							<span class="card-link__meta">
								{#if entry.layer === 'ui'}
									{entry.props.length} пропсов · {entry.examples.length} прим.
								{:else if entry.layer === 'attachments'}
									{entry.props.length} парам. · {entry.examples.length} прим.
								{:else if entry.layer === 'js'}
									{entry.kind === 'store' ? 'модуль состояния' : 'чистая функция'} · {entry.examples.length}
									прим.
								{:else}
									{entry.file}
								{/if}
							</span>
						</a>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</div>

<style>
	.catalog {
		display: grid;
		gap: var(--space-xl, 2.5rem);
		padding-top: var(--space-lg);
	}

	@media (min-width: 960px) {
		.catalog {
			grid-template-columns: 220px minmax(0, 1fr);
			align-items: start;
		}
	}

	.catalog__main {
		min-width: 0;
	}

	.catalog__eyebrow {
		margin: 0 0 0.25rem;
		font-size: var(--font-size-2xs);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--color-primary-strong);
		font-weight: var(--font-weight-semibold);
	}

	.catalog__head h1 {
		margin: 0 0 0.5rem;
		font-size: clamp(1.7rem, 1.3rem + 1.6vw, 2.4rem);
		line-height: 1.1;
	}

	.catalog__lead {
		margin: 0;
		max-width: 72ch;
		color: var(--color-text-muted);
		line-height: 1.65;
	}

	.catalog__group {
		margin-top: var(--space-xl, 2.5rem);
	}

	.catalog__group-title {
		margin: 0 0 0.75rem;
		font-size: 0.95rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-text-muted);
	}

	.catalog__grid {
		display: grid;
		gap: var(--space-md);
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
	}

	.card-link {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.9rem 1rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-card);
		text-decoration: none;
		color: inherit;
		transition:
			border-color var(--duration-fast) var(--easing-standard),
			transform var(--duration-fast) var(--easing-standard);
	}

	.card-link:hover {
		border-color: var(--color-primary);
		transform: translateY(-2px);
	}

	.card-link__title {
		margin: 0;
		font-size: 1rem;
	}

	.card-link__text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.55;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.card-link__meta {
		margin-top: auto;
		padding-top: 0.4rem;
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
		letter-spacing: 0.02em;
		overflow-wrap: anywhere;
	}
</style>
