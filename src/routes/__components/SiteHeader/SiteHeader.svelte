<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { smartHeader } from '$lib/index.js';
	import { sections } from '$lib/docs/index.js';
	import ThemeToggle from '$lib/svelte/ui/ThemeToggle/index.js';

	let menuOpen = $state(false);

	const path = $derived(page.url.pathname.replace(base, '') || '/');

	function isActive(href) {
		if (href === '/') return path === '/';
		return path === href || path.startsWith(`${href}/`);
	}
</script>

<header class="topbar" {@attach smartHeader({})}>
	<div class="topbar__inner container">
		<a class="brand" href="{base}/">
			<span class="brand__mark" aria-hidden="true">◈</span>
			<span class="brand__text">
				Babrs UI
				<small>атомарный кит</small>
			</span>
		</a>

		<button
			class="topbar__burger"
			type="button"
			aria-label="Меню"
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			{menuOpen ? '✕' : '☰'}
		</button>

		<nav class="topbar__nav" class:topbar__nav_open={menuOpen} aria-label="Разделы документации">
			{#each sections as section (section.id)}
				<a
					class="topbar__link"
					class:topbar__link_active={isActive(section.href)}
					href="{base}{section.href}"
					aria-current={isActive(section.href) ? 'page' : undefined}
					onclick={() => (menuOpen = false)}>{section.label}</a
				>
			{/each}
		</nav>

		<div class="topbar__actions">
			<a class="topbar__ghost" href="https://github.com/Babrs/ui" target="_blank" rel="noreferrer"
				>GitHub</a
			>
			<ThemeToggle />
		</div>
	</div>
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: var(--z-header, 50);
		border-bottom: 1px solid var(--color-border);
		background: color-mix(in srgb, var(--color-bg) 92%, transparent);
		backdrop-filter: blur(12px);
		transform: translateY(var(--smart-header-shift, 0));
		transition: transform 0.2s var(--easing-standard, ease);
	}

	:global(.topbar[data-solid]) {
		box-shadow: var(--shadow-sm, 0 1px 2px rgb(0 0 0 / 8%));
	}

	.topbar__inner {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
		height: 64px;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--color-text);
		text-decoration: none;
		flex-shrink: 0;
	}

	.brand__mark {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: var(--radius-md);
		background: var(--color-primary);
		color: var(--color-on-primary);
		font-size: 1.05rem;
	}

	.brand__text {
		display: flex;
		flex-direction: column;
		font-family: var(--font-display, var(--font-primary));
		font-weight: var(--font-weight-bold);
		line-height: 1.05;
		font-size: 1.05rem;
		letter-spacing: var(--tracking-display, 0);
	}

	.brand__text small {
		font-family: var(--font-primary);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-regular);
		color: var(--color-text-muted);
		letter-spacing: 0;
	}

	.topbar__nav {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		margin-left: auto;
		flex-wrap: wrap;
	}

	.topbar__link {
		padding: 0.3rem 0.6rem;
		border-radius: var(--radius-sm, 6px);
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		transition:
			color var(--duration-fast) var(--easing-standard),
			background-color var(--duration-fast) var(--easing-standard);
	}

	.topbar__link:hover {
		color: var(--color-text);
		background: var(--color-bg-alt);
	}

	.topbar__link_active {
		color: var(--color-primary-strong);
		background: var(--color-primary-soft, var(--color-bg-alt));
		font-weight: var(--font-weight-semibold);
	}

	.topbar__actions {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		flex-shrink: 0;
	}

	.topbar__ghost {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		text-decoration: none;
	}

	.topbar__ghost:hover {
		color: var(--color-primary-strong);
	}

	.topbar__burger {
		display: none;
		margin-left: auto;
		border: 1px solid var(--color-border);
		background: var(--color-card);
		border-radius: var(--radius-sm, 6px);
		padding: 0.25rem 0.5rem;
		font-size: 1rem;
		cursor: pointer;
		color: var(--color-text);
	}

	@media (max-width: 900px) {
		.topbar__burger {
			display: block;
		}

		.topbar__nav {
			display: none;
			width: 100%;
			flex-direction: column;
			align-items: stretch;
			margin: 0 0 var(--space-sm);
			padding-bottom: var(--space-sm);
			border-bottom: 1px solid var(--color-border);
		}

		.topbar__nav_open {
			display: flex;
		}

		.topbar__inner {
			flex-wrap: wrap;
			height: auto;
			padding: 0.6rem 0;
			gap: var(--space-sm);
		}

		.topbar__actions {
			margin-left: auto;
		}
	}
</style>
