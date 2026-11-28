/**
 * Атташмент группы кнопок: назначает дочерним кнопкам атомарные классы.
 *
 * Группа не оборачивает кнопки в компоненты и не передаёт им контекст:
 * она просто проставляет `.button` (и вариант `.button_*`) прямым потомкам,
 * а склейку границ и скругления задаёт в своих стилях — переопределением
 * `.button` внутри `.button-group`.
 *
 * Следит за DOM через MutationObserver, поэтому кнопки, добавленные позже
 * (через {#each} или if), тоже получают классы. Проверки `contains` не дают
 * наблюдателю зациклиться: повторный `classList.add` не делаем.
 *
 */
const VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger', 'success'];

/**
 * @param {string | undefined} variant Вариант, который группа задаёт кнопкам без своего.
 * @returns {(node: HTMLElement) => () => void}
 */
export function groupItems(variant) {
	return (node) => {
		const sync = () => {
			for (const el of node.children) {
				if (!(el instanceof HTMLButtonElement || el instanceof HTMLAnchorElement)) continue;

				if (!el.classList.contains('button')) el.classList.add('button');

				// Снимаем вариант, который группа выставила раньше и который больше не актуален.
				const owned = el.dataset.groupVariant;
				if (owned && owned !== variant) {
					el.classList.remove(`button_${owned}`);
					delete el.dataset.groupVariant;
				}

				// Вариант группы ставим только тем кнопкам, у которых свой вариант не задан.
				const explicit = VARIANTS.some((name) => el.classList.contains(`button_${name}`));
				if (variant && !explicit) {
					el.classList.add(`button_${variant}`);
					el.dataset.groupVariant = variant;
				}
			}
		};

		sync();

		const observer = new MutationObserver(sync);
		observer.observe(node, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

		return () => observer.disconnect();
	};
}
