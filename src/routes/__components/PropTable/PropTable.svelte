<script>
	/**
	 * Таблица API: пропсы, параметры или методы.
	 * @typedef {Object} Row
	 * @property {string} name
	 * @property {string} [type]
	 * @property {boolean} [required]
	 * @property {string | null} [defaultValue]
	 * @property {string} [description]
	 *
	 * @typedef {Object} Props
	 * @property {Array<Row>} rows - Строки таблицы
	 * @property {string} [nameLabel] - Заголовок колонки имени
	 */

	/** @type {Props} */
	let { rows = [], nameLabel = 'Проп' } = $props();
</script>

{#if rows.length}
	<div class="api">
		<table class="api__table">
			<thead>
				<tr>
					<th>{nameLabel}</th>
					<th>Тип</th>
					<th>По умолчанию</th>
					<th>Описание</th>
				</tr>
			</thead>
			<tbody>
				{#each rows as row (row.name)}
					<tr>
						<td>
							<code class="api__name">{row.name}</code>
							{#if row.required}<span class="api__required" title="Обязательный">*</span>{/if}
						</td>
						<td><code class="api__type">{row.type ?? '—'}</code></td>
						<td><code class="api__default">{row.defaultValue ?? '—'}</code></td>
						<td class="api__description">{row.description || '—'}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{:else}
	<p class="api__empty">Публичных пропсов нет — утилита работает через параметры вызова.</p>
{/if}

<style>
	.api {
		overflow-x: auto;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.api__table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-sm);
		min-width: 620px;
	}

	.api__table th {
		text-align: left;
		padding: 0.5rem 0.75rem;
		background: var(--color-bg-alt);
		color: var(--color-text-muted);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		text-transform: uppercase;
		letter-spacing: 0.04em;
		border-bottom: 1px solid var(--color-border);
		white-space: nowrap;
	}

	.api__table td {
		padding: 0.55rem 0.75rem;
		border-bottom: 1px solid var(--color-border);
		vertical-align: top;
	}

	.api__table tr:last-child td {
		border-bottom: none;
	}

	.api__name,
	.api__type,
	.api__default {
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.78rem;
		background: var(--color-bg-alt);
		padding: 0.05rem 0.3rem;
		border-radius: 4px;
		white-space: nowrap;
	}

	.api__name {
		color: var(--color-primary-strong);
		font-weight: 600;
	}

	.api__default {
		color: var(--color-text-muted);
	}

	.api__required {
		color: var(--color-danger);
		margin-left: 2px;
	}

	.api__description {
		color: var(--color-text-muted);
		line-height: 1.5;
	}

	.api__empty {
		color: var(--color-text-muted);
	}
</style>
