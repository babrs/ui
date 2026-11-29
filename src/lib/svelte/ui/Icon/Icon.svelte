<script>
	import { ICONS } from './icons.js';

	/**
	 * Иконка из набора кита. Рисует `<svg class="icon">`: цвет наследуется от текста,
	 * размер — от токенов иконок. Без пропа `size` действует дефолт 24px (`--icon-md`),
	 * поэтому иконка подстраивается под контекст: в `.button_sm`
	 * она станет 16px без правок разметки.
	 *
	 * @typedef {Object} Props
	 * @property {string} name - Имя иконки из набора
	 * @property {number} [size] - Размер в пикселях; по умолчанию 24px из токена `--icon-md`
	 * @property {number} [stroke] - Толщина обводки
	 * @property {string} [label] - Доступное имя; без него иконка декоративная
	 * @property {string} [class] - Дополнительные классы: `icon_sm`, `icon_lg`, `icon_muted`, `icon_primary`
	 */

	/** @type {Props} */
	let { name, size, stroke = 2, label, class: className = '', ...rest } = $props();

	const paths = $derived(ICONS[name] ?? []);
	const style = $derived(size ? `--icon-size: ${size}px` : undefined);
	const fallbackSize = $derived(size ?? 24);
</script>

<svg
	class="icon {className}"
	{style}
	width={fallbackSize}
	height={fallbackSize}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
	stroke-linecap="round"
	stroke-linejoin="round"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	focusable="false"
	{...rest}
>
	{#each paths as d}
		<path {d} />
	{/each}
</svg>
