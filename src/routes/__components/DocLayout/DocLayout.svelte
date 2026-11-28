<script>
	import { base } from '$app/paths';
	import { getEntry, layerPath } from '$lib/docs/index.js';
	import Sidebar from '../Sidebar/Sidebar.svelte';
	import DocPage from '../DocPage/DocPage.svelte';

	/**
	 * @typedef {Object} Props
	 * @property {'ui' | 'attachments' | 'js' | 'css'} layer
	 * @property {string} slug
	 */

	/** @type {Props} */
	let { layer, slug } = $props();

	const entry = $derived(getEntry(layer, slug));
	const prefix = $derived(`${base}/${layerPath[layer]}`);
</script>

<div class="shell container">
	<aside class="shell__side">
		<Sidebar {layer} active={slug} />
	</aside>
	<div class="shell__main">
		<nav class="crumbs" aria-label="Хлебные крошки">
			<a href="{base}/">Babrs UI</a>
			<span>/</span>
			<a href={prefix}>{layer === 'ui' ? 'Компоненты' : layer === 'css' ? 'Стили' : layer === 'js' ? 'JS-модули' : 'Аттачи'}</a>
			<span>/</span>
			<span class="crumbs__current">{entry?.name ?? slug}</span>
		</nav>

		{#if entry}
			<DocPage {entry} />
		{:else}
			<p>Страница не найдена.</p>
		{/if}
	</div>
</div>

<style>
	.shell {
		display: grid;
		gap: var(--space-xl, 2.5rem);
		padding-top: var(--space-md);
	}

	@media (min-width: 960px) {
		.shell {
			grid-template-columns: 220px minmax(0, 1fr);
			align-items: start;
		}
	}

	.shell__main {
		min-width: 0;
	}

	.crumbs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-bottom: var(--space-sm);
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
	}

	.crumbs a {
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.crumbs a:hover {
		color: var(--color-primary-strong);
	}

	.crumbs__current {
		color: var(--color-text);
	}
</style>
