<script>
	/**
	 * Тонкая обёртка над `<textarea class="textarea">`: связывает значение
	 * и размечает подсказку. Лейбл не рисует — оберните поле в `<label class="field">`.
	 *
	 * @typedef {Object} Props
	 * @property {string} [value] - Значение (двусторонняя связь)
	 * @property {number} [rows] - Число строк
	 * @property {string} [hint] - Подсказка под полем
	 * @property {string} [error] - Текст ошибки; включает `textarea_error` и `hint_error`
	 * @property {string} [success] - Текст успешной проверки; включает `textarea_success`
	 * @property {string} [class] - Дополнительные классы контрола
	 */

	const uid = $props.id();

	/** @type {Props} */
	let {
		value = $bindable(''),
		rows = 3,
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

<textarea
	class="textarea {className}"
	class:textarea_error={Boolean(error)}
	class:textarea_success={Boolean(success) && !error}
	{rows}
	bind:value
	aria-invalid={error ? 'true' : undefined}
	aria-describedby={describedBy}
	{...rest}
></textarea>

{#if error}
	<p class="hint hint_error" id="{uid}-error">{error}</p>
{:else if success}
	<p class="hint hint_success" id="{uid}-success">{success}</p>
{:else if hint}
	<p class="hint" id="{uid}-hint">{hint}</p>
{/if}
