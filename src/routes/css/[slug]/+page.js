import { slugsFor } from '$lib/docs/index.js';

/** Все страницы слоя пререндерятся на этапе сборки. */
export const entries = () => slugsFor('css').map((slug) => ({ slug }));
