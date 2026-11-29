<script>
	import { Icon } from '$lib/index.js';

	/**
	 * Строка кода, которую можно скопировать одним кликом.
	 * Клик по тексту или по иконке копирует строку; на две секунды иконка становится галочкой.
	 *
	 * @typedef {Object} Props
	 * @property {string} text - Что попадёт в буфер обмена
	 */

	/** @type {Props} */
	let { text } = $props();

	let copied = $state(false);
	let failed = $state(false);
	let timer = 0;

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			failed = false;
		} catch {
			failed = true;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2000);
	}

	$effect(() => () => clearTimeout(timer));
</script>

<button class="copy-chip" type="button" onclick={copy} title="Скопировать в буфер обмена">
	<code class="copy-chip__code">{text}</code>
	<span class="copy-chip__icon" class:copy-chip__icon_done={copied} aria-hidden="true">
		<Icon name={copied ? 'check' : 'copy'} size={16} />
	</span>
	<span class="copy-chip__status" role="status" aria-live="polite">
		{#if copied}{failed ? 'Не удалось скопировать' : 'Скопировано'}{/if}
	</span>
</button>

<style>
	.copy-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		max-width: 100%;
		padding: 0.3rem 0.5rem 0.3rem 0.6rem;
		position: relative;
		border: 1px solid var(--color-border);
		border-radius: 8px;
		background: var(--color-bg-alt);
		color: var(--color-text);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition:
			border-color 0.15s ease,
			background-color 0.15s ease;
	}

	.copy-chip:hover {
		border-color: var(--color-primary);
	}

	.copy-chip:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 2px;
	}

	.copy-chip__code {
		min-width: 0;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.72rem;
		overflow-wrap: anywhere;
		background: none;
		border: 0;
		padding: 0;
	}

	.copy-chip__icon {
		display: inline-flex;
		flex-shrink: 0;
		color: var(--color-text-muted);
		transition: color 0.15s ease;
	}

	.copy-chip:hover .copy-chip__icon {
		color: var(--color-primary);
	}

	.copy-chip .copy-chip__icon.copy-chip__icon_done {
		color: var(--color-success);
	}

	/* Статус читают ассистивные технологии; глазами не видно */
	.copy-chip__status {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
	}
</style>
