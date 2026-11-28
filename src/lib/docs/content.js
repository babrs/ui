/**
 * Курируемая часть документации: то, что нельзя вывести из исходников автоматически.
 * Реестр (список сущностей, пропсы, исходный код) собирает `scripts/gen-docs.mjs`.
 */

import shuffleSource from '../js/shuffle/shuffle.js?raw';
import themeSource from '../js/theme/theme.svelte.js?raw';
import chatBubbleSource from '../svelte/ui/Chat/ChatBubble.svelte?raw';

/** Разделы сайта: порядок в шапке и в боковой навигации. */
export const sections = [
	{ id: 'overview', href: '/', label: 'Обзор' },
	{ id: 'architecture', href: '/architecture', label: 'Архитектура' },
	{ id: 'components', href: '/components', label: 'Компоненты' },
	{ id: 'attachments', href: '/attachments', label: 'Аттачи' },
	{ id: 'js', href: '/js', label: 'JS-модули' },
	{ id: 'css', href: '/css', label: 'Стили' },
	{ id: 'showcase', href: '/showcase', label: 'Витрина' },
	{ id: 'playground', href: '/playground', label: 'Песочница' }
];

/** Пояснения к разделам-каталогам. */
export const sectionMeta = {
	components: {
		title: 'Компоненты',
		lead: 'Svelte-компоненты библиотеки. Каждый — тонкая обёртка над атомарными классами: берём компонент, когда нужен слот, состояние или контекст, и класс, когда нужен только вид.'
	},
	attachments: {
		title: 'Аттачи',
		lead: 'Svelte-аттачи (`{@attach ...}`) — поведение без разметки и без обёрток: скролл, свайпы, липкие панели. Один файл, одна функция, чистая отписка.'
	},
	js: {
		title: 'JS-модули',
		lead: 'Чистые функции и модули состояния, не связанные с разметкой. Работают одинаково в Svelte, в обычном скрипте и в Node.'
	},
	css: {
		title: 'Стили',
		lead: 'Слои каскада, дизайн-токены и атомарные классы. Это фундамент: компоненты не описывают внешний вид заново, а собирают его из этих слоёв.'
	}
};

/** Группировка компонентов в каталоге. */
export const componentGroups = [
	{
		id: 'actions',
		title: 'Действия и навигация',
		slugs: ['button-group', 'dropdown', 'tabs', 'tab-switcher', 'theme-toggle']
	},
	{
		id: 'forms',
		title: 'Формы и ввод',
		slugs: ['input', 'textarea', 'select', 'checkbox', 'radio', 'switch', 'stepper']
	},
	{
		id: 'display',
		title: 'Отображение данных',
		slugs: ['card', 'product-card', 'profile-card', 'avatar', 'badge', 'icon', 'accordion', 'alert', 'tooltip']
	},
	{
		id: 'overlays',
		title: 'Оверлеи и обратная связь',
		slugs: ['modal', 'confirm-modal', 'gallery-modal', 'toast']
	},
	{ id: 'chat', title: 'Чат', slugs: ['chat', 'chat-bubble'] }
];

/** Ручные записи слоя js: генератор не разбирает произвольные модули. */
export const manualEntries = [
	{
		slug: 'chat-bubble',
		name: 'ChatBubble',
		layer: 'ui',
		kind: 'component',
		description:
			'Пузырь сообщения чата: реплика ассистента слева с иконкой, реплика пользователя справа с подписью. Живёт и отдельно, и внутри Chat — генератор документирует по одному компоненту на папку, поэтому запись заведена вручную.',
		importPath: "import { ChatBubble } from 'babrs-ui';",
		file: 'src/lib/svelte/ui/Chat/ChatBubble.svelte',
		source: chatBubbleSource,
		props: [
			{
				name: 'role',
				type: "'ai' | 'user'",
				required: false,
				defaultValue: "'ai'",
				description: 'Чья реплика: ассистента (слева) или пользователя (справа)'
			},
			{
				name: 'name',
				type: 'string',
				required: false,
				defaultValue: "'Вы'",
				description: 'Подпись аватара пользователя'
			},
			{
				name: 'children',
				type: 'Snippet',
				required: false,
				defaultValue: null,
				description: 'Текст сообщения'
			}
		],
		returns: null
	},
	{
		slug: 'shuffle',
		name: 'shuffle',
		layer: 'js',
		kind: 'function',
		description:
			'Перемешивание массива алгоритмом Фишера — Йетса. Возвращает новый массив, исходный не мутирует; генератор случайных чисел можно подменить для детерминированных тестов.',
		importPath: "import shuffle from 'babrs-ui/js/shuffle';",
		file: 'src/lib/js/shuffle/shuffle.js',
		source: shuffleSource,
		props: [
			{
				name: 'items',
				type: 'T[]',
				required: true,
				defaultValue: null,
				description: 'Исходный массив; не изменяется'
			},
			{
				name: 'random',
				type: '() => number',
				required: false,
				defaultValue: 'Math.random',
				description: 'Источник чисел в диапазоне [0, 1) — удобно подменять в тестах'
			}
		],
		returns: { type: 'T[]', description: 'Новый перемешанный массив' }
	},
	{
		slug: 'theme',
		name: 'theme',
		layer: 'js',
		kind: 'store',
		description:
			'Модуль темы: хранит режим (light / dark / system), пишет data-theme на <html> и запоминает выбор в localStorage. Рантайм-класс на рунах, один экземпляр на приложение.',
		importPath: "import { theme } from 'babrs-ui';",
		file: 'src/lib/js/theme/theme.svelte.js',
		source: themeSource,
		props: [
			{
				name: 'mode',
				type: "'light' | 'dark' | 'system'",
				required: false,
				defaultValue: 'system',
				description: 'Выбранный пользователем режим'
			},
			{
				name: 'resolved',
				type: "'light' | 'dark'",
				required: false,
				defaultValue: 'light',
				description: 'Фактическая тема после разрешения system'
			},
			{
				name: 'init()',
				type: '() => void',
				required: false,
				defaultValue: null,
				description: 'Поднимает сохранённое значение из localStorage — вызывать в onMount'
			},
			{
				name: 'set(mode)',
				type: '(mode: ThemeMode) => void',
				required: false,
				defaultValue: null,
				description: 'Переключает режим, сохраняет выбор и применяет тему'
			},
			{
				name: 'toggle()',
				type: '() => void',
				required: false,
				defaultValue: null,
				description: 'Переключает между светлой и тёмной темой'
			}
		],
		returns: null
	}
];
