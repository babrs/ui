<script>
	import Icon from '../Icon/index.js';

	/**
	 * Приватный подкомпонент чата: реплика с аватаром и пузырём.
	 *
	 * Собственных стилей у него нет — вид задают атомы `.chat-message`,
	 * `.chat-message_ai` и `.chat-message_user` из CSS-слоя библиотеки.
	 * Поэтому же реплики можно собирать обычной разметкой в `<Chat>`.
	 *
	 * @typedef {Object} Props
	 * @property {'ai' | 'user'} [role] - Чья реплика: ассистента (слева) или пользователя (справа)
	 * @property {string} [name] - Подпись аватара пользователя, по умолчанию «Вы»
	 * @property {import('svelte').Snippet} [children] - Содержимое пузыря
	 */

	/** @type {Props} */
	let { role = 'ai', name = 'Вы', children } = $props();
</script>

<div class="chat-message chat-message_{role}">
	<span class="chat-message__avatar" aria-hidden="true">
		{#if role === 'ai'}
			<Icon name="sparkles" size={16} />
		{:else}
			{name}
		{/if}
	</span>
	<div class="chat-message__bubble">
		{@render children?.()}
	</div>
</div>
