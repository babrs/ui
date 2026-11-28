<script>
	import { groupItems } from './groupItems.js';

	/**
	 * @typedef {Object} Props
	 * @property {string} [label] - Доступное имя группы
	 * @property {boolean} [attached] - Склеить кнопки в один блок (по умолчанию)
	 * @property {'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'} [variant] - Вариант, который группа задаёт кнопкам без своего
	 * @property {boolean} [grow] - Растянуть группу на всю ширину, кнопки делят место поровну
	 * @property {import('svelte').Snippet} children - Кнопки группы (классы `.button` назначает сама группа)
	 */

	/** @type {Props} */
	let { label, attached = true, grow = false, variant, children } = $props();
</script>

<div
	class="button-group"
	class:button-group_attached={attached}
	class:button-group_grow={grow}
	role="group"
	aria-label={label}
	{@attach groupItems(variant)}
>
	{@render children?.()}
</div>

<style>
	/* Группа владеет только раскладкой. Вид кнопок — в классах .button, здесь переопределяем нужное. */
	.button-group {
		display: inline-flex;
		max-width: 100%;
	}

	.button-group_grow {
		display: flex;
		width: 100%;
	}

	.button-group_grow :global(.button) {
		flex: 1;
		min-width: 0;
	}

	/* Склейка: общие границы, скругления только по краям блока */
	.button-group_attached :global(.button) {
		position: relative;
		border-radius: 0;
	}

	.button-group_attached :global(.button:first-child) {
		border-radius: var(--radius-md) 0 0 var(--radius-md);
	}

	.button-group_attached :global(.button:last-child) {
		border-radius: 0 var(--radius-md) var(--radius-md) 0;
	}

	.button-group_attached :global(.button + .button) {
		margin-left: -2px;
	}

	.button-group_attached :global(.button:hover),
	.button-group_attached :global(.button:focus-visible) {
		z-index: 1;
	}

	/* Залитые соседние кнопки: граница сливается, разделитель — светлая полоска */
	.button-group_attached :global(.button_primary + .button_primary),
	.button-group_attached :global(.button_success + .button_success),
	.button-group_attached :global(.button_danger + .button_danger) {
		border-left-color: color-mix(in srgb, #fff 22%, transparent);
	}
</style>
