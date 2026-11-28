<script>
	import { base } from '$app/paths';
	import { componentGroups, layerEntries, layerLabel, layerPath } from '$lib/docs/index.js';

	/**
	 * @typedef {Object} Props
	 * @property {string} layer - Слой: ui | attachments | js | css
	 * @property {string} [active] - Активный slug
	 */

	/** @type {Props} */
	let { layer, active = '' } = $props();

	const entries = $derived(layerEntries[layer] ?? []);
	const prefix = $derived(`${base}/${layerPath[layer]}`);

	const rootLabel = { ui: 'Все компоненты', attachments: 'Все аттачи', js: 'Все модули', css: 'Все стили' }[
		layer
	];

	const groups = $derived(
		layer === 'ui'
			? componentGroups
					.map((group) => ({
						...group,
						items: group.slugs
							.map((slug) => entries.find((entry) => entry.slug === slug))
							.filter(Boolean)
					}))
					.filter((group) => group.items.length)
			: [{ id: 'all', title: layerLabel[layer], items: entries }]
	);
</script>

<nav class="side" aria-label="Навигация по разделу">
	<a class="side__root" href="{prefix}/">{rootLabel}</a>
	{#each groups as group (group.id)}
		<div class="side__group">
			<p class="side__title">{group.title}</p>
			<ul class="side__list">
				{#each group.items as item (item.slug)}
					<li>
						<a
							class="side__link"
							class:side__link_active={item.slug === active}
							href="{prefix}/{item.slug}"
							aria-current={item.slug === active ? 'page' : undefined}>{item.name}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>

<style>
	.side {
		position: sticky;
		top: 84px;
		align-self: start;
		max-height: calc(100vh - 100px);
		overflow-y: auto;
		padding-right: var(--space-sm);
	}

	.side__root {
		display: block;
		margin-bottom: var(--space-sm);
		font-size: var(--font-size-2xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.side__root:hover {
		color: var(--color-primary-strong);
	}

	.side__group + .side__group {
		margin-top: var(--space-md);
	}

	.side__title {
		margin: 0 0 0.3rem;
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.side__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1px;
	}

	.side__link {
		display: block;
		padding: 0.28rem 0.5rem;
		border-radius: var(--radius-sm, 6px);
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		text-decoration: none;
		border-left: 2px solid transparent;
	}

	.side__link:hover {
		color: var(--color-text);
		background: var(--color-bg-alt);
	}

	.side__link_active {
		color: var(--color-primary-strong);
		background: var(--color-primary-soft, var(--color-bg-alt));
		border-left-color: var(--color-primary);
		font-weight: var(--font-weight-semibold);
	}
</style>
