/**
 * Публичный API слоя документации: объединяет сгенерированный реестр
 * с ручными записями и примерами.
 */
import { registry as generated } from './registry.generated.js';
import { componentGroups, manualEntries, sections, sectionMeta } from './content.js';
import { examples } from './examples.js';

/** Путь раздела сайта по слою библиотеки. */
export const layerPath = {
	ui: 'components',
	attachments: 'attachments',
	js: 'js',
	css: 'css'
};

/** Человеческие названия слоёв. */
export const layerLabel = {
	ui: 'Компонент',
	attachments: 'Аттач',
	js: 'JS-модуль',
	css: 'Стили'
};

export const registry = [...generated, ...manualEntries].map((entry) => ({
	...entry,
	examples: examples[entry.slug] ?? []
}));

/**
 * Записи слоя. Слой ui упорядочен по slug: часть компонентов приходит из генератора, часть —
 * ручными записями (ChatBubble живёт в папке Chat), и без сортировки навигация
 * «предыдущий/следующий» прыгала бы через весь список.
 */
export const byLayer = (layer) => {
	const list = registry.filter((entry) => entry.layer === layer);
	return layer === 'ui' ? [...list].sort((a, b) => a.slug.localeCompare(b.slug)) : list;
};

/** @param {string} layer @param {string} slug */
export const getEntry = (layer, slug) => registry.find((entry) => entry.layer === layer && entry.slug === slug);

/** @param {{ layer: string, slug: string }} entry */
export const entryHref = (entry) => `/${layerPath[entry.layer]}/${entry.slug}`;

export const layerEntries = {
	ui: byLayer('ui'),
	attachments: byLayer('attachments'),
	js: byLayer('js'),
	css: byLayer('css')
};

export { componentGroups, sections, sectionMeta };

/** Список slug-ов для пререндера динамических страниц. */
export const slugsFor = (layer) => byLayer(layer).map((entry) => entry.slug);
