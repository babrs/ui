/**
 * Attachment: вызывает обработчик, когда нажатие приходит вне узла.
 *
 * Ничего не рендерит и не создаёт обёрток — вешает один слушатель на документ
 * и снимает его при разрушении узла. Годится для поповеров, меню, комбобоксов
 * и любых «закрыть по клику мимо».
 *
 * @param {Object} [options] - Настройки
 * @param {(node: HTMLElement, event: Event) => void} [options.onoutside] - Срабатывает при нажатии вне узла
 * @param {string} [options.ignore] - Селектор исключений: клик по этим элементам считается «внутренним»
 * @param {boolean} [options.capture] - Слушать в фазе перехвата (по умолчанию `true`: срабатывает раньше обработчиков внутри)
 * @param {'click' | 'pointerdown' | 'mousedown'} [options.event] - Тип события
 * @returns {(node: HTMLElement) => () => void} Функция-attachment для `{@attach outsideClick(...)}`
 */
export default function outsideClick({
	onoutside,
	ignore,
	capture = true,
	event = 'click'
} = {}) {
	return (node) => {
		/** @param {Event} ev */
		const handle = (ev) => {
			const target = ev.target;
			if (target instanceof Node && node.contains(target)) return;
			if (ignore && target instanceof Element && target.closest(ignore)) return;
			onoutside?.(node, ev);
		};

		document.addEventListener(event, handle, capture);

		return () => document.removeEventListener(event, handle, capture);
	};
}
