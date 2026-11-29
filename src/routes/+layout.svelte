<script>
	import '$lib/css/index.css';
	import { base } from '$app/paths';
	import { ConfirmModal, GalleryModal, Toast } from '$lib/index.js';
	import SiteHeader from './__components/SiteHeader/SiteHeader.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>Babrs UI — атомарный кит интерфейсов</title>
	<meta
		name="description"
		content="Babrs UI: атомарные Svelte 5 компоненты, дизайн-токены, аттачи и песочница с живым предпросмотром кода."
	/>
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
</svelte:head>

<div class="app-shell">
	<SiteHeader />

	<main class="app-main">
		{@render children()}
	</main>

	<footer class="app-footer">
	<div class="container app-footer__inner">
		<span>Babrs UI · атомарная архитектура на Svelte 5</span>
		<nav class="app-footer__links">
			<a href="{base}/components">Компоненты</a>
			<a href="{base}/attachments">Аттачи</a>
			<a href="{base}/css">Стили</a>
			<a href="https://github.com/Babrs/ui" target="_blank" rel="noreferrer">GitHub</a>
		</nav>
		</div>
	</footer>
</div>

<Toast />
<ConfirmModal />
<GalleryModal />

<style>
	/* Оболочка страницы: прижимает футер к низу, даже когда контента мало. */
	.app-shell {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}

	.app-main {
		display: block;
		flex: 1 0 auto;
		padding-bottom: var(--space-2xl, 4rem);
	}

	.app-footer {
		border-top: 1px solid var(--color-border);
		background: var(--color-bg-alt);
	}

	.app-footer__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		padding: var(--space-lg) 0;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.app-footer__links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
	}

	.app-footer__links a {
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.app-footer__links a:hover {
		color: var(--color-primary-strong);
	}
</style>
