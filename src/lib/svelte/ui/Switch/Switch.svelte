<script>
	/**
	 * Переключатель. Нативного `<input type="switch">` в HTML нет, поэтому компонент склеивает
	 * нативный чекбокс с ролью `switch` и визуальный трек — иначе состояние пришлось бы
	 * синхронизировать руками в каждом проекте.
	 *
	 * Вид задаёт CSS-атом `.switch` из `components/fields.css`. Компонент нужен только ради
	 * двусторонней связи, `role="switch"` и связки подписи с контролом.
	 *
	 * @typedef {Object} Props
	 * @property {boolean} [checked] - Состояние переключателя, двусторонняя связь через `bind:checked`
	 * @property {string} [label] - Видимая подпись справа от трека
	 * @property {string} [description] - Пояснение мелким шрифтом под подписью
	 * @property {boolean} [disabled] - Недоступен
	 * @property {string} [name] - Имя поля для отправки формы
	 * @property {string} [value] - Значение поля для отправки формы
	 * @property {string} [id] - Идентификатор контрола
	 * @property {string} [ariaLabel] - Доступное имя, если видимой подписи нет
	 * @property {(checked: boolean) => void} [onchange] - Вызывается после переключения
	 */

	const uid = $props.id();

	/** @type {Props} */
	let {
		checked = $bindable(false),
		label,
		description,
		disabled = false,
		name,
		value,
		id = uid,
		ariaLabel,
		onchange,
		...rest
	} = $props();

	/** @param {Event} event */
	function handleChange(event) {
		checked = /** @type {HTMLInputElement} */ (event.currentTarget).checked;
		onchange?.(checked);
	}
</script>

<label class="switch" for={id}>
	<input
		{id}
		type="checkbox"
		role="switch"
		{name}
		{value}
		{disabled}
		bind:checked
		onchange={handleChange}
		aria-label={label ? undefined : ariaLabel}
		{...rest}
	/>
	<span class="switch__track" aria-hidden="true"></span>
	{#if label || description}
		<span class="switch__text">
			{#if label}<span class="switch__label">{label}</span>{/if}
			{#if description}<span class="switch__description">{description}</span>{/if}
		</span>
	{/if}
</label>

<style>
	/* Раскладку текста держим рядом с компонентом; сам трек — атом .switch в fields.css. */
	.switch__text {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
		min-width: 0;
	}

	.switch__description {
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
		line-height: 1.35;
	}
</style>
