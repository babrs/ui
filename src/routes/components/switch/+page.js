import { redirect } from '@sveltejs/kit';
import { base } from '$app/paths';

/**
 * Переключатель — атомарный класс без Svelte-обёртки: документация живёт в разделе стилей.
 * Старый адрес /components/switch перенаправляем туда.
 */
export const prerender = true;

export function load() {
	redirect(308, `${base}/css/fields`);
}
