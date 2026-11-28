import { redirect } from '@sveltejs/kit';
import { base } from '$app/paths';

/**
 * Кнопка — атом без Svelte-обёртки: её документация живёт на странице CSS-атомов.
 * Старый адрес /components/button перенаправляем туда.
 */
export const prerender = true;

export function load() {
	redirect(308, `${base}/css/buttons`);
}
