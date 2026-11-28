/**
 * Рантайм песочницы: компилирует Svelte-код в браузере и монтирует результат.
 *
 * Модуль подключается динамически и только на клиенте — компилятор Svelte
 * (~226 КБ gzip) приезжает отдельным чанком по требованию.
 */
import * as SVELTE_CLIENT from 'svelte/internal/client';
import * as SVELTE from 'svelte';
import * as KIT from '$lib/index.js';

globalThis.__SVELTE_CLIENT__ = SVELTE_CLIENT;
globalThis.__SVELTE__ = SVELTE;
globalThis.__KIT__ = KIT;

/** @type {Promise<any> | null} */
let compilerPromise = null;

function getCompiler() {
	compilerPromise ??= import('svelte/compiler');
	return compilerPromise;
}

function toDestructuring(names, globalName) {
	if (names.includes('*')) {
		return `const ${names.replace(/\*\s+as\s+/, '').trim()} = ${globalName};`;
	}
	const pairs = names
		.replace(/[{}]/g, '')
		.split(',')
		.map((entry) => entry.trim())
		.filter(Boolean)
		.map((entry) => {
			const [original, alias] = entry.split(/\s+as\s+/);
			return alias ? `${original.trim()}: ${alias.trim()}` : original.trim();
		});
	return `const { ${pairs.join(', ')} } = ${globalName};`;
}

/**
 * Переписывает импорты собранного кода на глобальные ссылки:
 * компилятор остаётся в основном бандле, а песочница получает доступ к тому же рантайму.
 */
function rewriteImports(code) {
	return code
		.replace(
			/import\s+(\*\s+as\s+[\w$]+|\{[^}]*\})\s+from\s+['"]svelte\/internal\/client['"];?/g,
			(_, names) => toDestructuring(names, '__SVELTE_CLIENT__')
		)
		.replace(/import\s+['"]svelte\/internal\/disclose-version['"];?/g, '')
		// флаги режима (legacy) глобальны для всего сайта: песочница работает только в runes-режиме
		.replace(/import\s+['"]svelte\/internal\/flags\/[\w-]+['"];?/g, '')
		.replace(
			/import\s+(\*\s+as\s+[\w$]+|\{[^}]*\})\s+from\s+['"]svelte['"];?/g,
			(_, names) => toDestructuring(names, '__SVELTE__')
		)
		.replace(
			/import\s+(\*\s+as\s+[\w$]+|\{[^}]*\})\s+from\s+['"](?:\$lib(?:\/index\.js)?|babrs-ui)['"];?/g,
			(_, names) => toDestructuring(names, '__KIT__')
		);
}

/** Человекочитаемая ошибка компиляции с позицией. */
function formatCompileError(error) {
	const position = error.position ?? error.start;
	const where = position ? `строка ${position.line}, колонка ${position.column}` : '';
	const frame = error.frame ?? '';
	return [error.message ?? String(error), where, frame].filter(Boolean).join('\n');
}

/**
 * Компилирует и монтирует компонент в целевом узле.
 * @param {string} source исходник Svelte
 * @param {{ target: HTMLElement, props?: Record<string, unknown> }} options
 * @returns {Promise<{ destroy: () => void }>}
 */
export async function mountSource(source, { target, props = {} }) {
	const { compile } = await getCompiler();

	let compiled;
	try {
		compiled = compile(source, { generate: 'client', dev: false, filename: 'Sandbox.svelte', runes: true });
	} catch (error) {
		throw new Error(formatCompileError(error));
	}

	const code = rewriteImports(compiled.js.code);
	const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));

	/** @type {any} */
	let module;
	try {
		module = await import(/* @vite-ignore */ url);
	} catch (error) {
		URL.revokeObjectURL(url);
		throw new Error(`Ошибка исполнения: ${error.message}`);
	}

	let instance;
	try {
		instance = SVELTE.mount(module.default, { target, props });
		SVELTE.flushSync();
	} catch (error) {
		URL.revokeObjectURL(url);
		throw new Error(`Ошибка монтирования: ${error.message}`);
	}

	return {
		destroy() {
			try {
				SVELTE.unmount(instance);
			} catch {
				/* узел уже удалён */
			}
			URL.revokeObjectURL(url);
		}
	};
}

/** Готова ли песочница: есть ли в окружении браузерный DOM. */
export const isSupported = typeof window !== 'undefined';
