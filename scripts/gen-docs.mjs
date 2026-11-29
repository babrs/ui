/**
 * Генератор реестра документации.
 *
 * Разбирает исходники библиотеки (Svelte-компоненты, аттачи, CSS-файлы) и собирает
 * `src/lib/docs/registry.generated.js`: описание, API из JSDoc/JSON-схем и исходный код.
 *
 * Запуск: `node scripts/gen-docs.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/lib/docs/registry.generated.js');

const kebab = (name) =>
	name
		.replace(/([a-z0-9])([A-Z])/g, '$1-$2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
		.toLowerCase();

/** Делит строку по запятым верхнего уровня (не заходя в {}, [], (), кавычки). */
function splitTopLevel(input, separator = ',') {
	const parts = [];
	let depth = 0;
	let quote = null;
	let current = '';
	let escaped = false;

	for (const char of input) {
		if (escaped) {
			current += char;
			escaped = false;
			continue;
		}
		if (char === '\\') {
			current += char;
			escaped = true;
			continue;
		}
		if (quote) {
			current += char;
			if (char === quote) quote = null;
			continue;
		}
		if (char === '"' || char === "'" || char === '`') {
			quote = char;
			current += char;
			continue;
		}
		if ('{[('.includes(char)) depth++;
		if ('}])'.includes(char)) depth--;
		if (char === separator && depth === 0) {
			parts.push(current);
			current = '';
			continue;
		}
		current += char;
	}
	if (current.trim()) parts.push(current);
	return parts.map((part) => part.trim()).filter(Boolean);
}

/** Достаёт `let { ... } = $props()` и значения по умолчанию. */
function parseProps(source) {
	const match = source.match(/let\s*\{([\s\S]*?)\}\s*=\s*\$props\(\)/);
	if (!match) return [];

	return splitTopLevel(match[1]).map((chunk) => {
		const [head, ...rest] = chunk.split('=');
		const name = head.trim().replace(/^\.\.\./, '');
		const isRest = head.trim().startsWith('...');
		const defaultValue = rest.length ? rest.join('=').trim().replace(/,$/, '') : undefined;
		return { name, isRest, defaultValue };
	});
}

/** Разбирает `@property {Type} [name] - описание` из JSDoc. */
function parseJsDocProps(source) {
	const doc = source.match(/\/\*\*([\s\S]*?)\*\//);
	const map = new Map();
	if (!doc) return map;

	const line = /@property\s+\{([^}]*)\}\s+(\[?[\w$]+\]?)\s*(?:-\s*)?([\s\S]*?)(?=\n\s*\*\s*@|$)/g;
	let match;
	while ((match = line.exec(doc[1]))) {
		const type = match[1].trim().replace(/^import\('svelte'\)\./, '');
		const rawName = match[2].trim();
		const optional = rawName.startsWith('[');
		const name = rawName.replace(/^\[|\]$/g, '').split('=')[0].trim();
		const description = match[3]
			.replace(/\n\s*\*\s?/g, ' ')
			.replace(/\s+/g, ' ')
			.trim();
		map.set(name, { type, optional, description });
	}
	return map;
}

function readSchema(dir, base) {
	const file = path.join(dir, `${base}.schema.json`);
	if (!fs.existsSync(file)) return null;
	try {
		return JSON.parse(fs.readFileSync(file, 'utf8'));
	} catch {
		return null;
	}
}

const entries = [];

/* ── Svelte-компоненты ─────────────────────────────────────────── */
const uiDir = path.join(ROOT, 'src/lib/svelte/ui');
for (const dirName of fs.readdirSync(uiDir).sort()) {
	const dir = path.join(uiDir, dirName);
	if (!fs.statSync(dir).isDirectory()) continue;
	const file = path.join(dir, `${dirName}.svelte`);
	if (!fs.existsSync(file)) continue;

	const source = fs.readFileSync(file, 'utf8');
	const schema = readSchema(dir, dirName);
	const jsdoc = parseJsDocProps(source);
	const parsed = parseProps(source);

	const props = parsed
		.filter((prop) => !prop.isRest)
		.map((prop) => {
			const meta = jsdoc.get(prop.name) ?? {};
			const fromSchema = schema?.props?.find((item) => item.name === prop.name);
			return {
				name: prop.name,
				type: fromSchema?.type ?? meta.type ?? 'unknown',
				required: fromSchema ? Boolean(fromSchema.required) : !meta.optional && prop.defaultValue === undefined,
				defaultValue: fromSchema?.defaultValue ?? prop.defaultValue ?? null,
				description: fromSchema?.description ?? meta.description ?? '',
				fields: fromSchema?.fields ?? null
			};
		})
		.sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name));

	entries.push({
		slug: kebab(dirName),
		name: dirName,
		layer: 'ui',
		kind: 'component',
		description: schema?.description ?? jsdoc.get('__')?.description ?? '',
		importPath: `import { ${dirName} } from 'babrs-ui';`,
		file: path.relative(ROOT, file),
		sourceImport: `$lib/svelte/ui/${dirName}/${dirName}.svelte?raw`,
		props,
		notes: schema?.notes ?? null,
		exports: (fs.readFileSync(path.join(dir, 'index.js'), 'utf8').match(/export\s+(?:default|\{[^}]*\})/g) ?? []).length
	});
}

/* ── Аттачи ────────────────────────────────────────────────────── */
const attDir = path.join(ROOT, 'src/lib/svelte/attachments');
for (const dirName of fs.readdirSync(attDir).sort()) {
	const dir = path.join(attDir, dirName);
	if (!fs.statSync(dir).isDirectory()) continue;
	const file = path.join(dir, `${dirName}.js`);
	if (!fs.existsSync(file)) continue;

	const source = fs.readFileSync(file, 'utf8');
	const schema = readSchema(dir, dirName);

	const params =
		schema?.parameters?.map((item) => ({
			name: item.name,
			type: item.type,
			required: !item.optional,
			defaultValue: item.default ?? null,
			description: item.description ?? '',
			fields: item.fields ?? null
		})) ??
		[
			{
				name: 'options',
				type: 'object',
				required: false,
				defaultValue: '{}',
				description: 'Параметры attachment'
			}
		];

	entries.push({
		slug: kebab(dirName),
		name: dirName,
		layer: 'attachments',
		kind: 'attachment',
		description: schema?.description ?? '',
		importPath: `import { ${dirName} } from 'babrs-ui';`,
		file: path.relative(ROOT, file),
		sourceImport: `$lib/svelte/attachments/${dirName}/${dirName}.js?raw`,
		props: params,
		notes: schema?.notes ?? null,
		returns: schema?.returns ?? null
	});
}


/**
 * Точка подключения для CSS-файла: у слоёв и тем есть собственные подпути в package.json,
 * поэтому в документации показываем реальный импорт, а не общий `babrs-ui/styles`.
 *
 * @param {string} file - путь от `src/lib/css`
 */
function cssImportPath(file) {
	const [first, second] = file.split('/');
	const top = first.endsWith('.css') ? first.replace('.css', '') : first === 'layers' ? second : null;
	const map = {
		index: "@import 'babrs-ui/styles';",
		'reset.css': "@import 'babrs-ui/styles/layers/reset';",
		'tokens.css': "@import 'babrs-ui/styles/layers/tokens';",
		'base.css': "@import 'babrs-ui/styles/layers/base';",
		'components.css': "@import 'babrs-ui/styles/layers/components';",
		'utilities.css': "@import 'babrs-ui/styles/layers/utilities';"
	};
	if (file === 'index.css') return map.index;
	if (file === 'layers/reset.css') return map['reset.css'];
	if (file === 'layers/tokens.css') return map['tokens.css'];
	if (file === 'layers/base.css') return map['base.css'];
	if (file === 'layers/components.css') return map['components.css'];
	if (file === 'layers/utilities.css') return map['utilities.css'];
	if (file === 'themes/lightTheme/lightTheme.css') return "@import 'babrs-ui/styles/themes/lightTheme';";
	if (file === 'themes/darkTheme/darkTheme.css') return "@import 'babrs-ui/styles/themes/darkTheme';";
	return `/* ${file} — подключается вместе с 'babrs-ui/styles' */`;
}

/* ── CSS ─────────────────────────────────────────────────────────── */
const cssDir = path.join(ROOT, 'src/lib/css');
const cssFiles = [
	{
		file: 'index.css',
		slug: 'layers',
		name: 'Слои стилей',
		description:
			'Точка входа: собирает @layer в фиксированном порядке reset → tokens → base → components → utilities. Подключается один раз в корневом layout.'
	},
	{
		file: 'resets/normalizer/normalizer.css',
		slug: 'normalizer',
		name: 'Normalizer',
		description: 'Системный сброс стилей браузера: типографика, списки, медиа и элементы форм.'
	},
	{
		file: 'tokens/coreTokens/coreTokens.css',
		slug: 'tokens',
		name: 'Core-токены',
		description:
			'Палитра, отступы, радиусы, тени, тайминги и размеры шрифтов. Единственный источник числовых значений — в компонентах не должно быть магических констант.'
	},
	{
		file: 'themes/darkTheme/darkTheme.css',
		slug: 'dark-theme',
		name: 'Тёмная тема',
		description:
			'Переопределение семантических токенов для [data-theme="dark"]. Ключи те же, меняются только значения.'
	},
	{
		file: 'themes/lightTheme/lightTheme.css',
		slug: 'light-theme',
		name: 'Светлая тема',
		description:
			'Отдельный файл токенов цвета. Скопируйте его, поменяйте значения и подключите вместо штатного — структура токенов останется в ядре, поэтому своя палитра не ломает геометрию. Готовый файл собирается в редакторе темы.'
	},
	{
		file: 'global/appLayout/appLayout.css',
		slug: 'app-layout',
		name: 'Каркас приложения',
		description: 'Базовые правила html, body и корневой обёртки приложения с учётом высоты вьюпорта.'
	},
	{
		file: 'typography/typography.css',
		slug: 'typography',
		name: 'Типографика',
		description: 'Заголовки, абзацы, ссылки и списки — через токены, без классов-обёрток.'
	},
	{
		file: 'components/buttons.css',
		slug: 'buttons',
		name: 'Кнопки (атом)',
		description:
			'Глобальный атом .button и модификаторы варианта, размера и состояния. Работает на обычном <button> без Svelte.'
	},
	{
		file: 'components/icons.css',
		slug: 'icons',
		name: 'Иконки (атом)',
		description:
			'Атом .icon для <svg>: 24px по умолчанию, цвет от currentColor, модификаторы .icon_sm, .icon_lg, .icon_muted, .icon_primary. Компонент Icon рисует такой же svg и нужен только ради набора готовых путей.'
	},
	{
		file: 'components/badges.css',
		slug: 'badges',
		name: 'Бейджи (атом)',
		description: 'Атом .badge с тонами и размерами — общий стиль для любых меток статуса.'
	},
	{
		file: 'components/fields.css',
		slug: 'fields',
		name: 'Поля формы',
		description:
			'Атомы полей: .input, .textarea, .select, .hint с состояниями _error и _success, а также .check и .switch на нативных input. Лейбл ставится на уровне родителя.'
	},
	{
		file: 'components/chat.css',
		slug: 'chat',
		name: 'Сообщения чата (атом)',
		description:
			'Атом .chat-message с аватаром и пузырём для левой и правой стороны. Позволяет собрать ленту сообщений обычной разметкой внутри <Chat>.'
	},
	{
		file: 'layers/reset.css',
		slug: 'layer-reset',
		name: 'Слой reset',
		description:
			'Послойная точка входа: только сброс браузерных стилей. Подключайте, когда нужна нормализация кита без компонентов.'
	},
	{
		file: 'layers/tokens.css',
		slug: 'layer-tokens',
		name: 'Слой tokens',
		description:
			'Послойная точка входа: структурные токены и обе темы. Нужна своя палитра — подключите файл темы напрямую и не тяните этот.'
	},
	{
		file: 'layers/base.css',
		slug: 'layer-base',
		name: 'Слой base',
		description:
			'Послойная точка входа: каркас html/body, контейнер и типографика без компонентов.'
	},
	{
		file: 'layers/components.css',
		slug: 'layer-components',
		name: 'Слой components',
		description:
			'Послойная точка входа: только атомарные классы. Разметка своя, вид — из кита.'
	},
	{
		file: 'layers/utilities.css',
		slug: 'layer-utilities',
		name: 'Слой utilities',
		description: 'Послойная точка входа: сетки, стек, контейнер и отступы.'
	},
	{
		file: 'utilities/utilities.css',
		slug: 'utilities',
		name: 'Утилиты раскладки',
		description: 'Контейнер, сетки, стек, отступы и служебные классы-помощники.'
	}
];

for (const item of cssFiles) {
	const full = path.join(cssDir, item.file);
	entries.push({
		slug: item.slug,
		name: item.name,
		layer: 'css',
		kind: 'styles',
		description: item.description,
		importPath: cssImportPath(item.file),
		file: path.relative(ROOT, full),
		sourceImport: `$lib/css/${item.file}?raw`,
		props: [],
		cssKey: item.slug
	});
}

/* ── Выгрузка ──────────────────────────────────────────────────── */
const lines = [];
lines.push('/**');
lines.push(' * ВНИМАНИЕ: файл сгенерирован. Правьте исходники и запускайте `node scripts/gen-docs.mjs`.');
lines.push(' */');
lines.push('');
entries.forEach((entry, index) => {
	lines.push(`import src_${index} from '${entry.sourceImport}';`);
});
lines.push('');
lines.push('export const registry = [');
entries.forEach((entry, index) => {
	const { sourceImport, ...rest } = entry;
	lines.push('\t{');
	lines.push(`\t\t...${JSON.stringify(rest)},`);
	lines.push(`\t\tsource: src_${index}`);
	lines.push('\t},');
});
lines.push('];');
lines.push('');
lines.push('export const byLayer = (layer) => registry.filter((entry) => entry.layer === layer);');
lines.push('export const bySlug = (slug) => registry.find((entry) => entry.slug === slug);');
lines.push('');

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join('\n'));

console.log(`registry: ${entries.length} записей`);
for (const layer of ['ui', 'attachments', 'css']) {
	console.log(` ${layer}: ${entries.filter((entry) => entry.layer === layer).length}`);
}
