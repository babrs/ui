<script>
	/**
	 * @typedef {Object} Props
	 * @property {'neutral' | 'primary' | 'success' | 'warning' | 'info' | 'danger'} [tone] - Цветовой тон
	 * @property {'sm' | 'md'} [size] - Размер
	 * @property {boolean} [dot] - Точка-индикатор перед текстом
	 * @property {import('svelte').Snippet} [children] - Текст бейджа
	 * @property {string} [label] - Текст, если не используется снippet
	 */

	/** @type {Props} */
	let { tone = 'neutral', size = 'md', dot = false, children, label } = $props();
</script>

<span class="badge badge_{tone} badge_{size}">
	{#if dot}<span class="badge__dot" aria-hidden="true"></span>{/if}
	{#if children}{@render children()}{:else}{label}{/if}
</span>

