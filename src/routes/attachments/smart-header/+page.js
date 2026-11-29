import { redirect } from '@sveltejs/kit';
import { base } from '$app/paths';

/**
 * Аттачмент smartHeader убран из библиотеки: липкий хедер проще собрать из CSS
 * и аттачмента stickyDock. Старый адрес ведём в каталог аттачей.
 */
export const prerender = true;

export function load() {
	redirect(308, `${base}/attachments`);
}
