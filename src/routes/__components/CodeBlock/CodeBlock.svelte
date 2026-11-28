<script>
	/**
	 * Блок кода с подсветкой и копированием.
	 * @typedef {Object} Props
	 * @property {string} code - Исходный код
	 * @property {string} [lang] - Подпись языка в шапке
	 * @property {string} [filename] - Имя файла в шапке
	 * @property {number | null} [maxHeight] - Ограничение высоты, px
	 * @property {boolean} [copyable] - Показывать кнопку копирования
	 */

	/** @type {Props} */
	let { code = '', lang = 'svelte', filename, maxHeight = null, copyable = true } = $props();

	let copied = $state(false);

	function escapeHtml(value) {
		return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	}

	/** Однопроходный токенайзер: подсвечиваем только то, что не ломает разметку. */
	function highlight(source) {
		const pattern =
			/(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|import|from|export|default|class|new|await|async|true|false|null|undefined|each|as|snippet)\b|(<\/?[a-zA-Z][\w.:-]*)|(\.[\w-]+|--[\w-]+)/g;

		let output = '';
		let last = 0;
		let match;

		while ((match = pattern.exec(source))) {
			output += escapeHtml(source.slice(last, match.index));
			const [full, comment, string, keyword, tag, selector] = match;
			const safe = escapeHtml(full);

			if (comment) output += `<span class="tk-comment">${safe}</span>`;
			else if (string) output += `<span class="tk-string">${safe}</span>`;
			else if (keyword) output += `<span class="tk-keyword">${safe}</span>`;
			else if (tag) output += `<span class="tk-tag">${safe}</span>`;
			else if (selector) output += `<span class="tk-selector">${safe}</span>`;

			last = match.index + full.length;
		}

		return output + escapeHtml(source.slice(last));
	}

	const highlighted = $derived(highlight(code));

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			copied = false;
		}
	}
</script>

<div class="code">
	<div class="code__bar">
		<span class="code__label">{filename ?? lang}</span>
		{#if copyable}
			<button class="code__copy" type="button" onclick={copy}>{copied ? 'Скопировано' : 'Копировать'}</button>
		{/if}
	</div>
	<pre
		class="code__pre"
		style:max-height={maxHeight ? `${maxHeight}px` : null}><code>{@html highlighted}</code></pre>
</div>

<style>
	.code {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-bg-alt);
		overflow: hidden;
	}

	.code__bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: 0.375rem 0.75rem;
		border-bottom: 1px solid var(--color-border);
		background: var(--color-card);
	}

	.code__label {
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
	}

	.code__copy {
		border: none;
		background: transparent;
		color: var(--color-primary-strong);
		font: inherit;
		font-size: var(--font-size-2xs);
		cursor: pointer;
	}

	.code__copy:hover {
		text-decoration: underline;
	}

	.code__pre {
		margin: 0;
		padding: 0.875rem 1rem;
		overflow: auto;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.8125rem;
		line-height: 1.6;
		tab-size: 2;
	}

	.code__pre :global(.tk-comment) {
		color: var(--color-text-muted);
		font-style: italic;
	}

	.code__pre :global(.tk-string) {
		color: var(--color-success-strong);
	}

	.code__pre :global(.tk-keyword) {
		color: var(--color-primary-strong);
		font-weight: 600;
	}

	.code__pre :global(.tk-tag) {
		color: var(--color-danger);
	}

	.code__pre :global(.tk-selector) {
		color: var(--color-warning-strong, var(--color-text));
	}
</style>
