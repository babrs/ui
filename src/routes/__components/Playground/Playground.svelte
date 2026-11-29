<script>
	import { tick, untrack } from 'svelte';
	import appCss from '$lib/css/index.css?inline';

	/**
	 * Живая песочница: редактор + предпросмотр.
	 *
	 * mode: 'svelte' — компиляция Svelte в браузере и монтирование в контейнер;
	 *       'html'   — изолированный iframe со стилями кита (атомарные классы без Svelte);
	 *       'js'     — исполнение скрипта с перехватом консоли.
	 *
	 * @typedef {Object} Props
	 * @property {string} code - Исходный код примера
	 * @property {'svelte' | 'html' | 'js'} [mode] - Тип примера
	 * @property {number} [minHeight] - Минимальная высота предпросмотра
	 * @property {string} [label] - Подпись в шапке
	 * @property {(code: string) => void} [onchange] - Уведомление об изменении кода
	 */

	/** @type {Props} */
	let { code = '', mode = 'svelte', minHeight = 200, label = 'Пример', onchange } = $props();

	let draft = $state(code);
	let error = $state(/** @type {string | null} */ (null));
	let output = $state(/** @type {string[]} */ ([]));
	let running = $state(false);
	let ready = $state(false);

	/** @type {HTMLElement | undefined} */
	let surface = $state();
	/** @type {HTMLIFrameElement | undefined} */
	let frame = $state();
	/** @type {{ destroy: () => void } | null} */
	let instance = null;
	let timer = 0;
	let runId = 0;
	let lastRun = '';

	function teardown() {
		if (instance) {
			instance.destroy();
			instance = null;
		}
		if (surface) surface.innerHTML = '';
	}

	async function runSvelte() {
		if (!surface) return;
		const current = ++runId;
		teardown();
		const { mountSource } = await import('$lib/docs/sandbox/runtime.js');
		if (current !== runId) return;
		try {
			instance = await mountSource(draft, { target: surface });
		} catch (issue) {
			error = issue.message;
		}
	}

	/*
	 * Стили кита вшиваются в iframe целиком (?inline на этапе сборки), а не
	 * собираются из <link> страницы: при переходе между страницами эти теги
	 * появляются позже песочницы, и iframe оставался без стилей до перезагрузки.
	 */
	const fontLinks = [...(typeof document !== 'undefined' ? document.querySelectorAll('link[href*="fonts.googleapis"]') : [])]
		.map((link) => `<link rel="stylesheet" href="${link.getAttribute('href')}">`)
		.join('');

	async function renderFrame() {
		await tick();
		if (!frame) return;
		const theme = document.documentElement.dataset.theme ?? 'light';
		const doc = frame.contentDocument;
		if (!doc) return;

		doc.open();
		doc.write(
			`<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8">` +
				`<base target="_blank">${fontLinks}<style>${appCss}</style>` +
				`<style>body{margin:0;padding:16px;background:var(--color-bg);color:var(--color-text);font-family:var(--font-primary,system-ui,sans-serif)}</style>` +
				`</head><body>${draft}</body></html>`
		);
		doc.close();
	}

	const MODULES = {
		'babrs-ui': '__KIT__',
		'babrs-ui/js/shuffle': '__KIT__.shuffle',
		'$lib/index.js': '__KIT__',
		$lib: '__KIT__'
	};

	function rewriteModuleImports(source) {
		return source.replace(
			/import\s+(\{[^}]*\}|[\w$]+|\*\s+as\s+[\w$]+)\s+from\s+['"]([^'"]+)['"];?/g,
			(_, names, specifier) => {
				const target = MODULES[specifier];
				if (!target) throw new Error(`Песочница не знает модуль «${specifier}»`);
				if (names.startsWith('*')) {
					return `const ${names.replace(/\*\s+as\s+/, '').trim()} = ${target};`;
				}
				if (names.startsWith('{')) {
					const pairs = names
						.replace(/[{}]/g, '')
						.split(',')
						.map((entry) => entry.trim())
						.filter(Boolean)
						.map((entry) => {
							const [original, alias] = entry.split(/\s+as\s+/);
							return alias ? `${original.trim()}: ${alias.trim()}` : original.trim();
						});
					return `const { ${pairs.join(', ')} } = ${target};`;
				}
				return `const ${names} = ${target};`;
			}
		);
	}

	async function runJs() {
		output = [];
		const lines = [];
		const push = (level) => (...args) =>
			lines.push(
				`${level ? `${level} ` : ''}${args
					.map((value) => {
						if (typeof value === 'string') return value;
						try {
							return JSON.stringify(value);
						} catch {
							return String(value);
						}
					})
					.join(' ')}`
			);

		globalThis.__CONSOLE__ = { log: push(''), info: push('info'), warn: push('warn'), error: push('error') };

		try {
			const { KIT } = await import('$lib/docs/sandbox/globals.js');
			globalThis.__KIT__ = KIT;
			const body = `const console = __CONSOLE__;\n${rewriteModuleImports(draft)}`;
			const url = URL.createObjectURL(new Blob([body], { type: 'text/javascript' }));
			try {
				await import(/* @vite-ignore */ url);
			} finally {
				URL.revokeObjectURL(url);
			}
			await new Promise((done) => setTimeout(done, 120));
		} catch (issue) {
			error = issue.message;
		}

		output = lines.length ? lines : ['— пусто: добавьте console.log(...)'];
	}

	async function run() {
		error = null;
		running = true;
		lastRun = draft;
		try {
			if (mode === 'svelte') await runSvelte();
			else if (mode === 'html') await renderFrame();
			else await runJs();
		} finally {
			running = false;
		}
	}

	function schedule() {
		clearTimeout(timer);
		timer = setTimeout(() => {
			if (ready && draft !== lastRun) run();
		}, 500);
	}

	function reset() {
		draft = code;
		if (ready) run();
	}

	function onKeydown(event) {
		if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
			event.preventDefault();
			run();
		}
		if (event.key === 'Tab') {
			event.preventDefault();
			const start = event.currentTarget.selectionStart;
			const end = event.currentTarget.selectionEnd;
			draft = `${draft.slice(0, start)}\t${draft.slice(end)}`;
			event.currentTarget.selectionStart = event.currentTarget.selectionEnd = start + 1;
		}
	}

	$effect(() => {
		// Перезапуск при смене примера или режима.
		untrack(() => {
			draft = code;
		});
		ready = true;
		untrack(() => run());
	});

	$effect(() => {
		// Автозапуск после остановки ввода + уведомление родителя.
		draft;
		untrack(() => {
			schedule();
			onchange?.(draft);
		});
		return () => clearTimeout(timer);
	});

	$effect(() => () => clearTimeout(timer));
</script>

<div class="play">
	<div class="play__stage">
		<div class="play__bar">
			<span class="play__label">{label}</span>
			<div class="play__actions">
				{#if mode === 'html'}
					<span class="play__hint">изолированный iframe</span>
				{:else}
					<span class="play__hint">Ctrl + Enter</span>
				{/if}
				<button class="play__btn" type="button" onclick={reset}>Сбросить</button>
				<button class="play__btn play__btn_primary" type="button" onclick={run} disabled={running}>
					{running ? 'Сборка…' : 'Запустить'}
				</button>
			</div>
		</div>

		{#if mode === 'html'}
			<iframe
				class="play__frame"
				bind:this={frame}
				style:height={`${minHeight + 40}px`}
				title="Предпросмотр примера"
			></iframe>
		{:else if mode === 'svelte'}
			<div class="play__surface" bind:this={surface} style:min-height={`${minHeight}px`}></div>
		{:else}
			<pre class="play__console" style:min-height={`${minHeight}px`}>{output.join('\n')}</pre>
		{/if}

		{#if error}
			<pre class="play__error">{error}</pre>
		{/if}
	</div>

	<div class="play__editor">
		<textarea
			class="play__textarea"
			bind:value={draft}
			onkeydown={onKeydown}
			spellcheck="false"
			autocapitalize="off"
			autocomplete="off"
			aria-label="Код примера"
		></textarea>
	</div>
</div>

<style>
	.play {
		display: grid;
		gap: 0;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
		background: var(--color-card);
	}

	@media (min-width: 900px) {
		.play {
			grid-template-columns: 1fr 1fr;
		}
	}

	.play__stage {
		display: flex;
		flex-direction: column;
		min-width: 0;
		border-bottom: 1px solid var(--color-border);
	}

	@media (min-width: 900px) {
		.play__stage {
			border-bottom: none;
			border-right: 1px solid var(--color-border);
		}
	}

	.play__bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: 0.375rem 0.5rem 0.375rem 0.75rem;
		border-bottom: 1px solid var(--color-border);
		background: var(--color-bg-alt);
		flex-wrap: wrap;
	}

	.play__label {
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.play__actions {
		display: flex;
		align-items: center;
		gap: var(--space-xs, 4px);
	}

	.play__hint {
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
		margin-right: 4px;
	}

	.play__btn {
		border: 1px solid var(--color-border);
		background: var(--color-card);
		color: var(--color-text);
		border-radius: var(--radius-sm, 6px);
		padding: 0.15rem 0.5rem;
		font: inherit;
		font-size: var(--font-size-2xs);
		cursor: pointer;
	}

	.play__btn_primary {
		border-color: var(--color-primary);
		background: var(--color-primary);
		color: var(--color-on-primary);
		font-weight: 600;
	}

	.play__btn:disabled {
		opacity: 0.6;
		cursor: progress;
	}

	.play__surface {
		padding: 1rem;
		background: var(--color-card);
		overflow: auto;
	}

	.play__frame {
		width: 100%;
		border: none;
		background: var(--color-card);
	}

	.play__console {
		margin: 0;
		padding: 1rem;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.8125rem;
		line-height: 1.6;
		white-space: pre-wrap;
		background: var(--color-card);
		color: var(--color-text);
	}

	.play__error {
		margin: 0;
		padding: 0.75rem 1rem;
		border-top: 1px solid var(--color-danger);
		background: var(--color-danger-soft);
		color: var(--color-danger-strong, var(--color-danger));
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.75rem;
		white-space: pre-wrap;
		max-height: 220px;
		overflow: auto;
	}

	.play__editor {
		display: flex;
		min-width: 0;
		background: var(--color-bg-alt);
	}

	.play__textarea {
		flex: 1;
		width: 100%;
		min-height: 240px;
		padding: 0.875rem 1rem;
		border: none;
		background: transparent;
		color: var(--color-text);
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 0.8125rem;
		line-height: 1.6;
		tab-size: 2;
		resize: vertical;
		outline: none;
	}

	.play__textarea:focus-visible {
		box-shadow: inset 0 0 0 2px var(--color-primary-glow);
	}
</style>
