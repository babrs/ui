<script>
	/**
	 * Тонкая обёртка над `<input class="input">`: связывает значение и размечает
	 * подсказку под полем. Лейбл не рисует — оберните поле в `<label class="field">`
	 * на уровне родителя.
	 *
	 * @typedef {Object} Props
	 * @property {string} [value] - Значение (двусторонняя связь)
	 * @property {string} [type] - Тип поля
	 * @property {string} [hint] - Подсказка под полем
	 * @property {string} [error] - Текст ошибки; включает `input_error` и `hint_error`
	 * @property {string} [success] - Текст успешной проверки; включает `input_success`
	 * @property {string} [class] - Дополнительные классы контрола
	 */

	const uid = $props.id();

	/** @type {Props} */
	let {
		value = $bindable(''),
		type = 'text',
		hint,
		error,
		success,
		class: className = '',
		...rest
	} = $props();

	const describedBy = $derived(
		error ? `${uid}-error` : success ? `${uid}-success` : hint ? `${uid}-hint` : undefined
	);
</script>

<input
	class="input {className}"
	class:input_error={Boolean(error)}
	class:input_success={Boolean(success) && !error}
	{type}
	bind:value
	aria-invalid={error ? 'true' : undefined}
	aria-describedby={describedBy}
	{...rest}
/>

{#if error}
	<p class="hint hint_error" id="{uid}-error">{error}</p>
{:else if success}
	<p class="hint hint_success" id="{uid}-success">{success}</p>
{:else if hint}
	<p class="hint" id="{uid}-hint">{hint}</p>
{/if}
