<script>
	/**
	 * Тонкая обёртка над `<select class="select">`: разворачивает список вариантов
	 * и размечает подсказку. Лейбл не рисует — оберните поле в `<label class="field">`.
	 *
	 * @typedef {Object} Option
	 * @property {string} value - Значение варианта
	 * @property {string} label - Подпись варианта
	 * @property {boolean} [disabled] - Вариант недоступен
	 *
	 * @typedef {Object} Props
	 * @property {string} [value] - Выбранное значение (двусторонняя связь)
	 * @property {Array<Option>} [options] - Варианты списка
	 * @property {string} [placeholder] - Пункт-заглушка с пустым значением
	 * @property {string} [hint] - Подсказка под полем
	 * @property {string} [error] - Текст ошибки; включает `select_error` и `hint_error`
	 * @property {string} [success] - Текст успешной проверки; включает `select_success`
	 * @property {string} [class] - Дополнительные классы контрола
	 */

	const uid = $props.id();

	/** @type {Props} */
	let {
		value = $bindable(''),
		options = [],
		placeholder,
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

<select
	class="select {className}"
	class:select_error={Boolean(error)}
	class:select_success={Boolean(success) && !error}
	bind:value
	aria-invalid={error ? 'true' : undefined}
	aria-describedby={describedBy}
	{...rest}
>
	{#if placeholder}
		<option value="" disabled>{placeholder}</option>
	{/if}
	{#each options as option (option.value)}
		<option value={option.value} disabled={option.disabled}>{option.label}</option>
	{/each}
</select>

{#if error}
	<p class="hint hint_error" id="{uid}-error">{error}</p>
{:else if success}
	<p class="hint hint_success" id="{uid}-success">{success}</p>
{:else if hint}
	<p class="hint" id="{uid}-hint">{hint}</p>
{/if}
